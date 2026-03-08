        const settingsOverlay = document.getElementById('settings-overlay');
        if (settingsOverlay) {
          settingsOverlay.classList.add('hidden');
        }
      });
    }

    // 显示自定义弹窗（存档/读档提示）
    function showArchiveNotification(message, type = 'info') {
      // 简化消息：只显示"存档成功"或"存档失败"
      let displayMessage = message;
      if (type === 'success' && message.includes('存档成功')) {
        displayMessage = '存档成功';
      } else if (type === 'error' && message.includes('存档失败')) {
        displayMessage = '存档失败';
      } else if (type === 'success' && message.includes('读档成功')) {
        displayMessage = '读档成功';
      } else if (type === 'error' && message.includes('读档失败')) {
        displayMessage = '读档失败';
      }

      const overlay = createDialogOverlay('archive-notification-overlay', 20000);
      const notification = createDialog();
      const textBg = createTextBackground();
      const textContent = createTextContent(displayMessage);
      const closeBtn = createCommonButton('确定', null, { marginTop: '30px' });
      const closeNotification = createCloseDialogFunction(overlay, notification);

      closeBtn.addEventListener('click', closeNotification);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeNotification();
        }
      });

      notification.appendChild(textBg);
      notification.appendChild(textContent);
      notification.appendChild(closeBtn);
      overlay.appendChild(notification);
      document.body.appendChild(overlay);
    }

    // 从snapshots中提取存档名称信息
    function extractArchiveNameFromSnapshots() {
      // 获取最新的snapshots（从最后一次对话记录中）
      let latestSnapshots = '';
      // 从对话层中查找最新的非空snapshots（使用最后对话层）
      const lastLayer = getLastDialogueLayer();
      if (lastLayer && lastLayer.snapshots) {
        latestSnapshots = lastLayer.snapshots.trim();
      }

      // 默认值
      let dayNum = '1';
      let weekDay = '';
      let timePeriod = '';
      let summary = '';

      if (latestSnapshots) {
        // 尝试使用逗号分隔格式解析（格式：天数,星期,时间段,时间,描述）
        const parts = latestSnapshots.split(',');
        if (parts.length >= 3) {
          // 使用逗号分隔格式
          dayNum = parts[0].trim();

          // 提取星期（可能包含"星期"或"周"）
          const weekText = parts[1].trim();
          if (weekText.includes('星期') || weekText.includes('周')) {
            weekDay = weekText.replace('星期', '周');
          } else {
            weekDay = weekText;
          }

          // 提取时间段（第3部分）
          if (parts.length >= 3) {
            timePeriod = parts[2].trim();
            // 如果时间段包含时间（如"早,08:00"），分离它们
            const timeMatch = timePeriod.match(/^(.+?)(?:\s+(\d{2}:\d{2}))?$/);
            if (timeMatch) {
              timePeriod = timeMatch[1].trim();
            }
          }

          // 提取描述（第5部分或之后的所有部分）
          if (parts.length >= 5) {
            summary = parts.slice(4).join(',').trim();
          } else if (parts.length >= 4) {
            // 如果只有4部分，第4部分可能是时间或描述
            const part4 = parts[3].trim();
            if (/\d{2}:\d{2}/.test(part4)) {
              // 第4部分是时间，没有描述
              summary = '';
            } else {
              // 第4部分是描述
              summary = part4;
            }
          }
        } else {
          // 兼容旧格式：使用正则表达式解析
          // 提取天数（第N天）
          const dayMatch = latestSnapshots.match(/第([一二三四五六七八九十\d]+)天/);
          if (dayMatch) {
            const dayText = dayMatch[1];
            // 转换中文数字
            const chineseToNumber = {
              '一': 1, '二': 2, '三': 3, '四': 4, '五': 5,
              '六': 6, '七': 7, '八': 8, '九': 9, '十': 10,
              '十一': 11, '十二': 12, '十三': 13, '十四': 14, '十五': 15,
              '十六': 16, '十七': 17, '十八': 18, '十九': 19, '二十': 20
            };
            if (chineseToNumber[dayText]) {
              dayNum = chineseToNumber[dayText].toString();
            } else if (/^\d+$/.test(dayText)) {
              dayNum = dayText;
            }
          }

          // 提取周几（周一、周二...周日）
          const weekMatch = latestSnapshots.match(/周([一二三四五六日天])/);
          if (weekMatch) {
            weekDay = `周${weekMatch[1]}`;
          }

          // 提取时间段（早、中、晚、上午、下午、晚上等）
          // 支持带时间的格式，如 "早,08:00" 或 "早"（兼容旧格式）
          const timePatterns = [
            { pattern: /(清晨|早上|早晨|早)(?:\s+\d{2}:\d{2})?/, value: '早' },
            { pattern: /(中午|正午|中)(?:\s+\d{2}:\d{2})?/, value: '中' },
            { pattern: /(下午)(?:\s+\d{2}:\d{2})?/, value: '下午' },
            { pattern: /(傍晚|黄昏)(?:\s+\d{2}:\d{2})?/, value: '傍晚' },
            { pattern: /(晚上|夜晚|晚)(?:\s+\d{2}:\d{2})?/, value: '晚' },
            { pattern: /(深夜|午夜)(?:\s+\d{2}:\d{2})?/, value: '深夜' }
          ];

          for (const timePattern of timePatterns) {
            if (timePattern.pattern.test(latestSnapshots)) {
              timePeriod = timePattern.value;
              break;
            }
          }

          // 提取简介（取snapshots的文本内容，去除已提取的信息）
          const summaryText = latestSnapshots
            .replace(/<[^>]+>/g, '') // 移除HTML标签
            .replace(/第[一二三四五六七八九十\d]+天/g, '') // 移除天数
            .replace(/周[一二三四五六日天]/g, '') // 移除周几
            .replace(/(清晨|早上|早晨|早|中午|正午|中|下午|傍晚|黄昏|晚上|夜晚|晚|深夜|午夜)(?:\s+\d{2}:\d{2})?/g, '') // 移除时间段和时间
            .replace(/\d{2}:\d{2}/g, '') // 移除单独的时间格式
            .replace(/\n+/g, ' ') // 换行符替换为空格
            .replace(/\s+/g, ' ') // 多个空格合并为一个
            .trim();

          // 取前30个字符作为简介
          if (summaryText) {
            summary = summaryText.substring(0, 30);
            if (summaryText.length > 30) {
              summary += '...';
            }
          }
        }

        // 清理summary中的多余逗号
        if (summary) {
          summary = summary.replace(/^,+|,+$/g, '').trim();
        }
      }

      // 生成存档名称：第N天 周X 早/中/晚 简介
      let archiveName = `第${dayNum}天`;

      if (weekDay) {
        archiveName += ` ${weekDay}`;
      }

      if (timePeriod) {
        archiveName += ` ${timePeriod}`;
      }

      if (summary) {
        archiveName += ` ${summary}`;
      }

      return archiveName;
    }

    // 自动存档功能（保存最后一个对话）
    async function autoSaveCurrentDialogue() {
      if (dialogueLayers.length === 0) {
        return; // 没有对话记录时不自动存档
      }

      const AUTO_SAVE_NAME = '自动存档';

      try {
        // 整理对话层数据（每个对话层已包含MVU数据）
        const archiveData = {
          dialogueLayers: dialogueLayers.map(layer => ({
            id: layer.id,
            layer: layer.layer,
            timestamp: layer.timestamp,
            maintext: layer.maintext,
            branches: layer.branches,
            snapshots: layer.snapshots,
            variables: layer.variables,
            varsSnapshot: layer.varsSnapshot || layer.mvuData, // 兼容旧数据
            type: layer.type,
            playerInput: layer.playerInput
          })),
          currentDialogueLayer: currentDialogueLayer,
          totalLayers: dialogueLayers.length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isAutoSave: true, // 标记为自动存档
          routeTitle: isLoveRouteStart ? '纯爱路线' : '游戏路线' // 隐藏标题：标注是否是纯爱开局
        };

        // 保存到IndexedDB
        await storageUtils.archivesDB.saveArchive(AUTO_SAVE_NAME, archiveData);
        logWithTag('AUTOSAVE', '自动存档成功');
      } catch (error) {
        errorWithTag('AUTOSAVE', '自动存档失败', error);
      }
    }

    // 存档功能
    async function saveCurrentDialogue() {
      if (dialogueLayers.length === 0) {
        showArchiveNotification('当前没有对话记录，无法存档', 'error');
        return;
      }

      // 使用数字序号生成存档名称（从1开始）
      let archiveName = '';
      try {
        // 获取所有现有存档
        const allArchives = await storageUtils.archivesDB.getAllArchives();

        // 找出所有"存档X"格式的存档，提取数字序号
        const archiveNumbers = [];
        allArchives.forEach(archive => {
          const name = archive.name || '';
          // 匹配"存档"后跟数字的格式（如"存档1"、"存档123"）
          const match = name.match(/^存档(\d+)$/);
          if (match) {
            const num = parseInt(match[1], 10);
            if (!isNaN(num)) {
              archiveNumbers.push(num);
            }
          }
        });

        // 找到下一个可用的序号
        let nextNumber = 1;
        if (archiveNumbers.length > 0) {
          const maxNumber = Math.max(...archiveNumbers);
          nextNumber = maxNumber + 1;
        }

        archiveName = `存档${nextNumber}`;
      } catch (error) {
        // 如果获取存档列表失败，使用序号1
        errorWithTag('SAVE', '获取存档列表失败，使用默认序号', error);
        archiveName = '存档1';
      }

      try {
        // 整理对话层数据（每个对话层已包含MVU数据）
        const archiveData = {
          dialogueLayers: dialogueLayers.map(layer => ({
            id: layer.id,
            layer: layer.layer,
            timestamp: layer.timestamp,
            maintext: layer.maintext,
            branches: layer.branches,
            snapshots: layer.snapshots,
            variables: layer.variables,
            varsSnapshot: layer.varsSnapshot || layer.mvuData, // 兼容旧数据
            type: layer.type,
            playerInput: layer.playerInput
          })),
          currentDialogueLayer: currentDialogueLayer,
          totalLayers: dialogueLayers.length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          routeTitle: isLoveRouteStart ? '纯爱路线' : '游戏路线' // 隐藏标题：标注是否是纯爱开局
        };

        // 保存到IndexedDB
        await storageUtils.archivesDB.saveArchive(archiveName, archiveData);
        logWithTag('SAVE', '存档成功:', archiveName);
        const lastLayerInfo = getLastDialogueLayer();
        showArchiveNotification(`存档成功！\n存档名: ${archiveName}\n对话层: ${lastLayerInfo ? lastLayerInfo.layer : 0}`, 'success');

        // 刷新存档列表
        await renderSaveArchiveList();
      } catch (error) {
        errorWithTag('SAVE', '存档失败', error);
        showArchiveNotification('存档失败，请查看控制台错误信息。', 'error');
      }
    }

    // 渲染存档列表
    async function renderSaveArchiveList() {
      const archiveList = document.getElementById('save-archive-list');
      if (!archiveList) {
        errorWithTag('SAVE', '存档列表容器不存在');
        return;
      }

      try {
        console.log('开始加载存档列表...');
        const archives = await storageUtils.archivesDB.getAllArchives();
        console.log(`找到 ${archives.length} 个存档`);

        archiveList.innerHTML = '';

        // 分离自动存档和普通存档
        const AUTO_SAVE_NAME = '自动存档';
        const autoSaveArchive = archives.find(a => a.name === AUTO_SAVE_NAME);
        const normalArchives = archives.filter(a => a.name !== AUTO_SAVE_NAME);

        // 先渲染自动存档（如果有）
        if (autoSaveArchive) {
          const item = createArchiveItem(autoSaveArchive, true);
          archiveList.appendChild(item);
        }

        if (normalArchives.length === 0 && !autoSaveArchive) {
          const emptyMsg = document.createElement('div');
          emptyMsg.className = 'save-archive-empty';
          emptyMsg.textContent = '暂无存档';
          archiveList.appendChild(emptyMsg);
          console.log('存档列表为空');
          return;
        }

        // 按时间倒序排列普通存档（最新的在前）
        normalArchives.sort((a, b) => {
          const timeA = new Date(a.timestamp || a.data?.createdAt || 0);
          const timeB = new Date(b.timestamp || b.data?.createdAt || 0);
          return timeB - timeA;
        });

        console.log('开始渲染存档列表，共', normalArchives.length, '个普通存档');

        normalArchives.forEach((archive, index) => {
          const item = createArchiveItem(archive, false);
          archiveList.appendChild(item);
          logWithTag('SAVE', `已添加存档项 ${index + 1}/${normalArchives.length}: ${archive.name}`);
        });

        logWithTag('SAVE', '存档列表渲染完成，共显示', (autoSaveArchive ? 1 : 0) + normalArchives.length, '个存档');
      } catch (error) {
        errorWithTag('SAVE', '加载存档列表失败', error);
        archiveList.innerHTML = '<div class="save-archive-empty">加载存档列表失败: ' + error.message + '</div>';
      }
    }

    // 创建存档项元素
    function createArchiveItem(archive, isAutoSave) {
      const item = document.createElement('div');
      item.className = 'save-archive-item';
      if (isAutoSave) {
        item.classList.add('autosave');
      }
      if (archive.name === currentArchiveName) {
        item.classList.add('active');
      }
      item.dataset.archiveName = archive.name;
      item.dataset.isAutoSave = isAutoSave ? 'true' : 'false';

      const archiveData = archive.data || {};
      // 获取对话层数（优先使用 currentDialogueLayer，回退到 totalLayers，最后回退到 0）
      const dialogueLayerNum = archiveData.currentDialogueLayer || archiveData.totalLayers || 0;
      const createdAt = archive.timestamp || archiveData.createdAt || '';
      const dateStr = createdAt ? new Date(createdAt).toLocaleString('zh-CN') : '未知时间';

      // 创建勾选框
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'archive-checkbox';
      checkbox.checked = archive.name === currentArchiveName;
      checkbox.dataset.archiveName = archive.name;
      // 自动存档允许选择（用于读档），但不允许删除

      // 创建内容容器
      const contentDiv = document.createElement('div');
      contentDiv.className = 'save-archive-item-content';
      contentDiv.innerHTML = `
        <div class="archive-name ${archive.name === currentArchiveName ? 'active' : ''}">${archive.name}</div>
        <div class="archive-info">${dialogueLayerNum} 层对话 · ${dateStr}</div>
      `;

      item.appendChild(checkbox);
      item.appendChild(contentDiv);

      // 勾选框点击事件（阻止事件冒泡）
      checkbox.addEventListener('click', (e) => {
        e.stopPropagation();

        // 如果当前勾选框被选中，取消其他所有勾选框
        if (checkbox.checked) {
          document.querySelectorAll('.archive-checkbox').forEach(cb => {
            if (cb !== checkbox) {
              cb.checked = false;
            }
          });
          // 更新选中状态样式
          document.querySelectorAll('.save-archive-item').forEach(el => el.classList.remove('active'));
          item.classList.add('active');
          currentArchiveName = archive.name;
        } else {
          // 如果取消勾选，清除选中状态
          item.classList.remove('active');
          if (currentArchiveName === archive.name) {
            currentArchiveName = null;
          }
        }
      });

      // 点击存档项可以读档
      item.addEventListener('click', (e) => {
        // 如果点击的是勾选框，不处理（勾选框有自己的事件处理）
        if (e.target === checkbox) {
          return;
        }

        // 切换勾选框状态
        checkbox.checked = !checkbox.checked;

        // 如果勾选，取消其他所有勾选框
        if (checkbox.checked) {
          document.querySelectorAll('.archive-checkbox').forEach(cb => {
            if (cb !== checkbox) {
              cb.checked = false;
            }
          });
          document.querySelectorAll('.save-archive-item').forEach(el => el.classList.remove('active'));
          item.classList.add('active');
          currentArchiveName = archive.name;
        } else {
          item.classList.remove('active');
          if (currentArchiveName === archive.name) {
            currentArchiveName = null;
          }
        }
      });

      return item;
    }

    // 读档功能
    async function loadArchive(archiveName) {
      try {
        console.log('[LOAD] ========== 开始读档 ==========');
        console.log('[LOAD] 存档名称:', archiveName);

        // 从IndexedDB加载存档
        const archive = await storageUtils.archivesDB.loadArchive(archiveName);
        if (!archive || !archive.data) {
          console.error('[LOAD] ❌ 存档不存在或已损坏');
          showArchiveNotification('存档不存在或已损坏', 'error');
          return;
        }

        const archiveData = archive.data;
        console.log('[LOAD] 存档数据加载成功');

        // 恢复路线信息（如果存在）
        if (archiveData.routeTitle) {
          isLoveRouteStart = archiveData.routeTitle === '纯爱路线';
          console.log('[LOAD] 路线信息:', archiveData.routeTitle);
        }

        // 先初始化游戏界面（确保所有DOM元素都已创建）
        console.log('[LOAD] 初始化游戏界面...');
        // 设置读档标志，阻止 initGameInterface 显示预设对话
        window._isLoadingArchive = true;
        await initGameInterface();
        window._isLoadingArchive = false;
        console.log('[LOAD] ✅ 游戏界面初始化完成');

        // 兼容旧存档格式（dialogueHistory）和新格式（dialogueLayers）
        let dialogueLayersFromArchive = [];
        if (archiveData.dialogueLayers && archiveData.dialogueLayers.length > 0) {
          // 新格式：使用对话层
          dialogueLayersFromArchive = archiveData.dialogueLayers;
          currentDialogueLayer = archiveData.currentDialogueLayer || 0;
          console.log('[LOAD] 使用新格式，对话层数量:', dialogueLayersFromArchive.length);
        } else if (archiveData.dialogueHistory && archiveData.dialogueHistory.length > 0) {
          // 旧格式：转换为对话层格式（兼容旧存档）
          dialogueLayersFromArchive = archiveData.dialogueHistory.map((entry, index) => ({
            id: entry.id || crypto.randomUUID(),
            layer: (index + 1) * 2 - 1, // 转换为奇数层：1, 3, 5, 7...
            timestamp: entry.timestamp || new Date().toISOString(),
            maintext: entry.maintext || '',
            branches: entry.branches || '',
            snapshots: entry.snapshots || '',
            variables: entry.variables || '',
            varsSnapshot: archiveData.mvuData?.stat_data || archiveData.mvuData || null,
            type: undefined
          }));
          // 计算当前对话层
          const maxLayer = Math.max(...dialogueLayersFromArchive.map(l => l.layer));
          currentDialogueLayer = maxLayer;
          console.log('[LOAD] 使用旧格式，已转换，对话层数量:', dialogueLayersFromArchive.length);
        }

        if (dialogueLayersFromArchive.length === 0) {
          console.error('[LOAD] ❌ 存档中没有对话记录');
          showArchiveNotification('存档中没有对话记录', 'error');
          return;
        }

        // 覆盖当前对话层
        dialogueLayers.length = 0; // 清空现有历史
        dialogueLayers.push(...dialogueLayersFromArchive);
        console.log('[LOAD] ✅ 已加载', dialogueLayers.length, '个对话层到内存');

        // 打印所有对话层信息（用于调试）
        console.log('[LOAD] 所有对话层信息:');
        dialogueLayers.forEach(layer => {
          if (layer.type !== 'player' && layer.layer % 2 === 1) {
            const round = Math.floor((layer.layer + 1) / 2);
            console.log(`  - 层 ${layer.layer} (第${round}轮): 内容长度 ${layer.maintext ? layer.maintext.length : 0}`);
          }
        });

        // 手动查找最后一轮对话（最高奇数层）
        let lastLayer = null;
        let maxOddLayer = 0;

        for (let i = dialogueLayers.length - 1; i >= 0; i--) {
          const layer = dialogueLayers[i];
          // 确保是奇数层（对话层）且不是玩家输入
          if (layer.type !== 'player' && layer.layer % 2 === 1) {
            if (layer.layer > maxOddLayer) {
              maxOddLayer = layer.layer;
              lastLayer = layer;
            }
          }
        }

        if (!lastLayer) {
          console.error('[LOAD] ❌ 存档中没有有效的对话层');
          showArchiveNotification('存档中没有有效的对话层', 'error');
          return;
        }

        const lastRound = Math.floor((lastLayer.layer + 1) / 2);
        console.log('[LOAD] ✅ 找到最后一轮对话:');
        console.log('[LOAD]   - 对话层:', lastLayer.layer);
        console.log('[LOAD]   - 对话轮次:', lastRound);
        console.log('[LOAD]   - 内容长度:', lastLayer.maintext ? lastLayer.maintext.length : 0);

        // 更新界面：加载最后对话层的内容
        if (lastLayer.maintext) {
          // 提前设置标志，防止其他代码覆盖对话
          window._isLoadingArchiveDialogue = true;
          console.log('[LOAD] 已设置读档保护标志');

          console.log('[LOAD] 开始解析对话文本...');
          // 解析对话
          const dialogues = parseTolinaDialogues(lastLayer.maintext);
          console.log('[LOAD] ✅ 解析完成，共', dialogues.length, '段对话');

          // 恢复CG状态：遍历所有对话层，找到最后一个有效的CG标签
          // 清空CG状态
          Object.keys(cgState).forEach(key => delete cgState[key]);

          // 从最后一个对话层开始，向前遍历所有对话层，找到最后一个有效的CG
          for (let i = dialogueLayers.length - 1; i >= 0; i--) {
            const layer = dialogueLayers[i];
            if (layer.type !== 'player' && layer.layer % 2 === 1 && layer.maintext) {
              // 解析该层的对话，找到最后一个CG标签
              const layerDialogues = parseTolinaDialogues(layer.maintext);
              for (let j = layerDialogues.length - 1; j >= 0; j--) {
                const dialogue = layerDialogues[j];
                if (dialogue.cg && !dialogue.cg.isStop) {
                  // 找到最后一个有效的CG，恢复状态
                  cgState[dialogue.cg.groupName] = dialogue.cg.cgName;
                  console.log(`[LOAD] [CG] 恢复CG状态: ${dialogue.cg.groupName} - ${dialogue.cg.cgName}`);
                  break;
                } else if (dialogue.cg && dialogue.cg.isStop) {
                  // 如果遇到stop标签，清除该CG组的状态
                  delete cgState[dialogue.cg.groupName];
                  console.log(`[LOAD] [CG] 清除CG组: ${dialogue.cg.groupName}`);
                }
              }
              // 如果找到了CG，停止向前搜索
              if (Object.keys(cgState).length > 0) {
                break;
              }
            }
          }

          // 应用恢复的CG状态
          applyCGState();

          // 清空当前对话状态
          currentDialogues = [];
          currentDialogueIndex = 0;

          // 设置新的对话
          currentDialogues = dialogues;
          currentDialogueIndex = 0;

          console.log('[LOAD] 开始显示第1个对话（索引0）...');
          // 显示第1个对话
          await showDialogue(0);
          console.log('[LOAD] ✅ 已显示第1个对话，当前索引:', currentDialogueIndex);
          console.log('[LOAD] 当前对话总数:', currentDialogues.length);

          // 延迟多次检查，确保显示不被覆盖
          const checkAndRestoreDialogue = async () => {
            if (window._isLoadingArchiveDialogue && currentDialogues.length > 0) {
              // 检查对话内容是否被改变
              const dialogueText = document.querySelector('.dialogue-text');
              const expectedText = currentDialogues[0].dialogue;

              if (dialogueText && dialogueText.textContent !== expectedText) {
                console.log('[LOAD] ⚠️ 检测到对话内容被改变，恢复最后一轮对话');
                currentDialogueIndex = 0;
                await showDialogue(0);
              }
            }
          };

          // 多次检查，确保显示不被覆盖
          setTimeout(checkAndRestoreDialogue, 500);
          setTimeout(checkAndRestoreDialogue, 800);
          setTimeout(checkAndRestoreDialogue, 1100);
          setTimeout(() => {
            window._isLoadingArchiveDialogue = false;
            console.log('[LOAD] ✅ 读档对话显示完成，解除保护');
          }, 1500);

          // 等待DOM更新完成，然后滚动到对话文本的顶部
          setTimeout(() => {
            const dialogueText = document.querySelector('.dialogue-text');
            const dialogueBox = document.querySelector('.dialogue-box');

            if (dialogueText) {
              // 如果对话框容器可滚动，滚动到顶部
              if (dialogueBox && dialogueBox.scrollHeight > dialogueBox.clientHeight) {
                dialogueBox.scrollTop = 0;
              }

              // 滚动到对话文本元素（确保第一句话可见）
              dialogueText.scrollIntoView({ behavior: 'auto', block: 'start', inline: 'nearest' });
            }

            // 处理分支选项
            if (lastLayer.branches) {
              // 检查是否还在对话中
              const isInDialogue = currentDialogues.length > 0 && currentDialogueIndex < currentDialogues.length - 1;
              if (!isInDialogue) {
                // 如果对话已经显示完毕，显示分支选项
                console.log('[LOAD] 对话已显示完毕，显示分支选项');
                updateBranches(lastLayer.branches);
              } else {
                // 如果还在对话中，设置待显示的分支文本，等待用户点击完所有对话
                console.log('[LOAD] 对话未显示完毕，设置待显示的分支文本');
                pendingBranchesText = lastLayer.branches;
              }
            } else {
              updateBranches('');
            }
          }, 300);
        } else {
          console.warn('[LOAD] ⚠️ 最后一轮对话没有文本内容');
          await updateMainText('');
          // 如果没有对话文本，直接处理分支选项
          if (lastLayer.branches) {
            updateBranches(lastLayer.branches);
          } else {
            updateBranches('');
          }
        }

        // 更新快照
        if (lastLayer.snapshots) {
          updateSnapshots(lastLayer.snapshots);
        } else {
          updateSnapshots('');
        }

        // 恢复变量状态（只使用 ERA）
        const varsToRestore = lastLayer.varsSnapshot || lastLayer.mvuData?.stat_data || lastLayer.mvuData;

        if (varsToRestore) {
          console.log('[LOAD] 开始恢复变量快照...');
          try {
            // 使用 ERA 的 insertByObject 恢复变量（完全替换）
            ERA.insertByObject(varsToRestore);
            // 同时更新 ERA 缓存
            ERA.cache.vars = varsToRestore;
            ERA.cache.timestamp = Date.now();
            ERA.currentVars = varsToRestore;
            console.log('[LOAD] ✅ 变量快照已通过 ERA 恢复');
          } catch (eraError) {
            console.error('[LOAD] ❌ ERA 恢复失败:', eraError);
          }
        } else if (lastLayer.variables) {
          // 如果没有变量快照，尝试使用 variables 字段
          try {
            await updateVariables(lastLayer.variables);
            console.log('[LOAD] ✅ 已从 variables 字段恢复变量');
          } catch (varError) {
            console.error('[LOAD] ❌ 从 variables 字段恢复失败:', varError);
          }
        }

        // 更新体力条和时间天气系统
        try {
          await updateStaminaBar();
          await updateTimeWeatherSystem();
        } catch (e) {
          console.error('[LOAD] ❌ 更新体力条和时间系统失败:', e);
        }

        // 纯爱模式读档后同步世界书（启用 UID 33）
        try {
          await checkAndControlUIDs();
        } catch (e) {
          console.error('[LOAD] ❌ 读档后同步世界书失败:', e);
        }

        if (lastLayer.otherpov && lastLayer.otherpov.trim()) {
          currentLayerOtherPov = { maintext: lastLayer.maintext || '', otherpov: lastLayer.otherpov.trim() };
          showingOtherPov = false;
          savedMainDialogueIndex = 0;
          savedOtherPovDialogueIndex = 0;
        } else {
          currentLayerOtherPov = null;
          showingOtherPov = false;
        }
        updateOtherPovToggleVisibility();

        // 关闭存档界面
        const saveOverlay = document.getElementById('save-overlay');
        if (saveOverlay) {
          saveOverlay.classList.add('hidden');
        }

        console.log('[LOAD] ========== 读档完成 ==========');
      } catch (error) {
        errorWithTag('LOAD', '读档失败', error);
        showArchiveNotification('读档失败，请查看控制台错误信息。', 'error');
      }
    }

    // 显示确认删除弹窗
    function showDeleteConfirmDialog(archiveName, onConfirm) {
      const overlay = createDialogOverlay('delete-confirm-overlay', 20001);
      const dialog = createDialog();
      const closeBtn = createCloseButton();
      const textBg = createTextBackground();
      const textContent = createTextContent(
        `确定要删除存档 "${archiveName}" 吗？\n此操作不可恢复！`,
        '#ff4444',
        '24px',
        '0 0 10px rgba(255, 68, 68, 0.5)'
      );
      textContent.style.marginBottom = '30px';
      const buttonContainer = createButtonContainer();
      const closeDialog = createCloseDialogFunction(overlay, dialog);
      const confirmBtn = createCommonButton('确认', () => {
        closeDialog();
        if (onConfirm) {
          onConfirm();
        }
      });

      closeBtn.addEventListener('click', closeDialog);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeDialog();
        }
      });

      buttonContainer.appendChild(confirmBtn);
      dialog.appendChild(closeBtn);
      dialog.appendChild(textBg);
      dialog.appendChild(textContent);
      dialog.appendChild(buttonContainer);
      overlay.appendChild(dialog);
      document.body.appendChild(overlay);
    }

    // 渲染立绘到指定容器（用于画框内显示，使用canvas裁剪）
    async function renderSpriteToContainer(container, parsedTag) {
      if (!parsedTag || parsedTag.character !== '托莉娜') {
        return;
      }

      const layers = await buildTolinaSpriteLayers(parsedTag);
      if (!layers) return;

      // 原图尺寸
      const naturalWidth = 1440;
      const naturalHeight = 900;

      // 裁剪参数（从原图坐标系）
      const cropX = naturalWidth - 300;
      const cropY = naturalHeight - 594;
      const cropSize = 200;

      // 加载所有图层图片
      const layerImages = [];
      const layerOrder = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'];

      for (const layerKey of layerOrder) {
        if (layers[layerKey]) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = layers[layerKey];
          });
          layerImages.push(img);
        }
      }

      if (layerImages.length === 0) return;

      // 创建临时 canvas 来合成所有图层（原图尺寸）
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = naturalWidth;
      tempCanvas.height = naturalHeight;
      const tempCtx = tempCanvas.getContext('2d');

      // 按顺序绘制所有图层（L1在最下层，L6在最上层）
      for (const img of layerImages) {
        tempCtx.drawImage(img, 0, 0, naturalWidth, naturalHeight);
      }

      // 创建裁剪后的 canvas（200x200）
      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = cropSize;
      cropCanvas.height = cropSize;
      const cropCtx = cropCanvas.getContext('2d');

      // 从临时 canvas 裁剪指定区域到裁剪 canvas
      cropCtx.drawImage(
        tempCanvas,
        cropX, cropY, cropSize, cropSize,  // 源区域（原图坐标系）
        0, 0, cropSize, cropSize            // 目标区域（裁剪canvas）
      );

      // 将裁剪后的 canvas 转换为图片并显示在容器中
      const croppedImageUrl = cropCanvas.toDataURL('image/png');
      container.style.backgroundImage = `url('${croppedImageUrl}')`;
      container.style.backgroundSize = 'contain';
      container.style.backgroundPosition = 'center';
      container.style.backgroundRepeat = 'no-repeat';
    }

    // 显示当前对话轮消息弹窗
    // defaultView: 'branches' 默认显示选项, 'dialogue' 默认显示对话
    function showCurrentDialogueLayer(defaultView = 'dialogue') {
      try {
        // 检查是否已有弹窗，如果有则先关闭
        const existingOverlay = document.getElementById('current-dialogue-overlay');
        if (existingOverlay) {
          existingOverlay.remove();
        }

        // 获取当前对话层（最后一个奇数层）
        const lastLayer = getLastDialogueLayer();

        console.log('[QUEST] 获取到的对话层:', lastLayer);
        console.log('[QUEST] dialogueLayers 总数:', dialogueLayers.length);

        if (!lastLayer && dialogueLayers.length === 0) {
          console.warn('[QUEST] 没有找到对话层');
          // 显示提示信息
          alert('当前没有对话记录');
          return;
        }

        const overlay = createDialogOverlay('current-dialogue-overlay', 20000);
        const dialog = createDialog('90%', 'auto', '1400px');
        dialog.style.maxHeight = '80vh';
        dialog.style.alignItems = 'flex-start';
        dialog.style.width = '90%';
        dialog.style.maxWidth = '1400px';
        const textBg = createTextBackground(0.5);

        // 创建按钮容器
        const buttonContainer = document.createElement('div');
        buttonContainer.style.cssText = `
          position: relative;
          z-index: 2;
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
          align-items: center;
          justify-content: space-between;
        `;

        // 创建左侧按钮组（当前对话层、历史对话层）
        const leftButtonGroup = document.createElement('div');
        leftButtonGroup.style.cssText = `
          display: flex;
          gap: 15px;
          align-items: center;
        `;

        // 创建右侧按钮组（当前对话轮选项）
        const rightButtonGroup = document.createElement('div');
        rightButtonGroup.style.cssText = `
          display: flex;
          gap: 15px;
          align-items: center;
          margin-left: auto;
        `;

        // 创建"当前对话层"按钮
        const currentBtn = document.createElement('button');
        currentBtn.id = 'quest-current-btn';
        currentBtn.textContent = '当前对话层';
        currentBtn.style.cssText = `
          padding: 10px 20px;
          font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          color: #fff;
          background: #8B4513;
          border: 2px solid #654321;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        `;

        // 创建"历史对话层"按钮
        const historyBtn = document.createElement('button');
        historyBtn.id = 'quest-history-btn';
        historyBtn.textContent = '历史对话层';
        historyBtn.style.cssText = `
          padding: 10px 20px;
          font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          color: #fff;
          background: #654321;
          border: 2px solid #8B4513;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        `;

        // 按钮悬停效果（支持三个按钮）
        const updateButtonStyle = (activeBtn, ...inactiveBtns) => {
          activeBtn.style.background = '#8B4513';
          activeBtn.style.borderColor = '#654321';
          activeBtn.style.transform = 'scale(1.05)';
          inactiveBtns.forEach(btn => {
            btn.style.background = '#654321';
            btn.style.borderColor = '#8B4513';
            btn.style.transform = 'scale(1)';
          });
        };

        currentBtn.addEventListener('mouseenter', () => {
          if (currentBtn.style.background !== '#8B4513') {
            currentBtn.style.background = '#A0522D';
          }
        });
        currentBtn.addEventListener('mouseleave', () => {
          if (currentBtn.style.background !== '#A0522D') {
            currentBtn.style.background = currentBtn.style.background === '#8B4513' ? '#8B4513' : '#654321';
          }
        });

        historyBtn.addEventListener('mouseenter', () => {
          if (historyBtn.style.background !== '#8B4513') {
            historyBtn.style.background = '#A0522D';
          }
        });
        historyBtn.addEventListener('mouseleave', () => {
          if (historyBtn.style.background !== '#A0522D') {
            historyBtn.style.background = historyBtn.style.background === '#8B4513' ? '#8B4513' : '#654321';
          }
        });

        // 创建"当前对话轮选项"按钮
        const branchesBtn = document.createElement('button');
        branchesBtn.id = 'quest-branches-btn';
        branchesBtn.textContent = '当前对话轮选项';
        branchesBtn.style.cssText = `
          padding: 10px 20px;
          font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          color: #fff;
          background: #654321;
          border: 2px solid #8B4513;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        `;

        branchesBtn.addEventListener('mouseenter', () => {
          if (branchesBtn.style.background !== '#8B4513') {
            branchesBtn.style.background = '#A0522D';
          }
        });
        branchesBtn.addEventListener('mouseleave', () => {
          if (branchesBtn.style.background !== '#A0522D') {
            branchesBtn.style.background = branchesBtn.style.background === '#8B4513' ? '#8B4513' : '#654321';
          }
        });

        // 渲染分支选项内容
        const renderBranches = () => {
          contentContainer.innerHTML = '';
          title.textContent = '当前对话轮选项';
          updateButtonStyle(branchesBtn, currentBtn, historyBtn);

          // 创建发送函数（供选项和预设选项使用）
          const sendChoiceToAI = async (choiceText) => {
            try {
              // 检查环境
              if (!checkIfInIframe() || !checkTavernHelper()) {
                throw new Error('SillyTavern环境检查失败');
              }

              // 记录玩家输入（偶数层）
              recordPlayerInput(choiceText);

              // 关闭quest界面
              const overlay = document.getElementById('current-dialogue-overlay');
              if (overlay) {
                overlay.remove();
              }

              // 显示用户选择的选项内容（直接显示选项文本）
              await updateMainText(choiceText);

              // 更新姓名框显示{{user}}
              const dialogueNameArea = document.querySelector('.dialogue-name-area');
              if (dialogueNameArea) {
                const nameplate = dialogueNameArea.querySelector('.nameplate');
                if (nameplate) {
                  const nameplateTop = nameplate.querySelector('.np-top');
                  const nameplateBottom = nameplate.querySelector('.np-bottom');
                  if (nameplateTop) nameplateTop.textContent = '';
                  if (nameplateBottom) nameplateBottom.textContent = '{{user}}';
                }
              }

              // 纯爱模式：按性欲与昼夜追加阶段请求（<Request: 托莉娜当前性欲为X，强制变身为阶段Y>）
              const stageSuffix = await getPureLoveStageRequestSuffix();
              const userInputWithRequest = stageSuffix ? (choiceText + stageSuffix) : choiceText;
              // 构建完整的提示词（按照优先级顺序：user input -> 变量说明 -> 对话历史）
              // user input 放在最前面（D0位置，第一优先）
              const promptPrefix = buildPromptPrefix(userInputWithRequest);

              // promptPrefix 已经包含了 user input，直接使用
              const fullUserInput = promptPrefix;

              // 准备调用参数（启用流式传输）
              const params = {
                user_input: fullUserInput,
                should_stream: true,  // 启用流式传输
                disable_extras: true
              };

              // 重置并启动流式传输
              currentStreamingContent = '';
              isStreamingActive = true;

              // 调用AI生成函数
              const tavernGenerateFunc = window.parent.TavernHelper.generate;
              const aiResponse = await tavernGenerateFunc({
                user_input: params.user_input,
                should_stream: params.should_stream,
                disable_extras: params.disable_extras
              });

              // 等待一小段时间，确保流式传输完成
              await new Promise(resolve => setTimeout(resolve, 200));

              // 停止流式传输
              isStreamingActive = false;

              // 如果流式传输没有完全填充，用最终结果填充
              if (currentStreamingContent.trim() === '') {
                currentStreamingContent = aiResponse || '';
              }

              // 处理完整消息
              if (currentStreamingContent) {
                await processMessage(currentStreamingContent);
              } else if (aiResponse) {
                // 如果累积内容为空但返回值有内容，使用返回值
                await processMessage(aiResponse);
              }

              // 清空累积内容
              currentStreamingContent = '';

              logWithTag('BRANCH', '✅ 分支选择已发送给AI');

            } catch (error) {
              errorWithTag('BRANCH', '发送分支选择时出错', error);
              // 显示错误信息
              await updateMainText(`发送失败：${error.message}\n请重试或检查SillyTavern连接。`);
            }
          };

          // 获取当前对话轮的分支选项
          let branchesText = lastLayer ? lastLayer.branches : null;

          if (!branchesText || !branchesText.trim()) {
            // 如果没有分支选项，尝试从pendingBranchesText获取
            if (typeof pendingBranchesText !== 'undefined' && pendingBranchesText && pendingBranchesText.trim()) {
              branchesText = pendingBranchesText;
            } else {
              const emptyMessage = document.createElement('div');
              emptyMessage.style.cssText = `
                color: #fff;
                font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                text-align: center;
                padding: 20px;
              `;
              emptyMessage.textContent = '当前对话轮没有选项';
              contentContainer.appendChild(emptyMessage);
              return;
            }
          }

          // 解析分支选项（支持换行或竖线 | 分隔）
          const options = parseBranchesOptions(branchesText);

          // 如果没有选项，设置默认宽度
          let maxWidth = 400;

          // 如果有选项，计算所有选项中最长的文本宽度
          if (options.length > 0) {
            const tempMeasureDiv = document.createElement('div');
            tempMeasureDiv.style.cssText = `
              position: absolute;
              visibility: hidden;
              white-space: nowrap;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              padding: 12px;
            `;
            document.body.appendChild(tempMeasureDiv);

            maxWidth = 0;
            options.forEach((option) => {
              tempMeasureDiv.textContent = option;
              const width = tempMeasureDiv.offsetWidth;
              if (width > maxWidth) {
                maxWidth = width;
              }
            });

            // 添加padding和gap的宽度（左右padding 12px * 2 + gap 10px）
            maxWidth += 24 + 10;

            // 限制最大宽度不超过容器的80%
            const containerWidth = contentContainer.offsetWidth || 1400;
            const maxAllowedWidth = containerWidth * 0.8;
            if (maxWidth > maxAllowedWidth) {
              maxWidth = maxAllowedWidth;
            }

            document.body.removeChild(tempMeasureDiv);
          }

          // 创建左右布局容器
          const mainLayout = document.createElement('div');
          mainLayout.style.cssText = `
            display: flex;
            width: 100%;
            gap: 20px;
            align-items: flex-start;
          `;

          // 左侧容器（选项和输入框，中轴线在25%位置）
          const leftContainer = document.createElement('div');
          leftContainer.style.cssText = `
            position: relative;
            width: 50%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
          `;

          // 右侧容器（预设选项）
          const rightContainer = document.createElement('div');
          rightContainer.id = 'quest-presets-container';
          rightContainer.style.cssText = `
            position: relative;
            width: 50%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          `;

          // 预设选项列表容器
          const presetsList = document.createElement('div');
          presetsList.id = 'quest-presets-list';
          presetsList.style.cssText = `
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `;
          rightContainer.appendChild(presetsList);

          // 加载预设选项的函数
          const loadPresets = () => {
            presetsList.innerHTML = '';
            const savedPresets = localStorage.getItem('quest-presets');
            if (savedPresets) {
              try {
                const presets = JSON.parse(savedPresets);
                presets.forEach((preset, index) => {
                  const presetItem = document.createElement('div');
                  presetItem.style.cssText = `
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 10px;
                    padding: 12px;
                    background: #F4E8C1;
                    background-image: url('https://files.catbox.moe/z8wdof.png');
                    background-size: 100% auto;
                    background-position: bottom center;
                    background-repeat: no-repeat;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
                    width: ${maxWidth}px;
                    box-sizing: border-box;
                    cursor: pointer;
                    transition: all 0.2s ease;
                  `;

                  // 保存原始背景样式
                  const originalBackground = '#F4E8C1';
                  const originalBackgroundImage = 'url("https://files.catbox.moe/z8wdof.png")';

                  presetItem.addEventListener('mouseenter', () => {
                    presetItem.style.backgroundColor = 'rgba(244, 232, 193, 0.9)';
                    presetItem.style.backgroundImage = originalBackgroundImage;
                    presetItem.style.backgroundSize = '100% auto';
                    presetItem.style.backgroundPosition = 'bottom center';
                    presetItem.style.backgroundRepeat = 'no-repeat';
                    presetItem.style.transform = 'translateX(4px)';
                  });

                  presetItem.addEventListener('mouseleave', () => {
                    presetItem.style.backgroundColor = originalBackground;
                    presetItem.style.backgroundImage = originalBackgroundImage;
                    presetItem.style.backgroundSize = '100% auto';
                    presetItem.style.backgroundPosition = 'bottom center';
                    presetItem.style.backgroundRepeat = 'no-repeat';
                    presetItem.style.transform = 'translateX(0)';
                  });

                  presetItem.addEventListener('click', (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    console.log('[PRESET] 点击预设选项:', preset);
                    const overlay = document.getElementById('current-dialogue-overlay');
                    if (overlay) {
                      overlay.remove();
                    }
                    // 确保 sendChoiceToAI 函数存在
                    if (typeof sendChoiceToAI === 'function') {
                      sendChoiceToAI(preset);
                    } else {
                      console.error('[PRESET] sendChoiceToAI 函数不存在');
                      // 如果函数不存在，尝试使用全局函数
                      if (typeof window.sendChoiceToAI === 'function') {
                        window.sendChoiceToAI(preset);
                      } else {
                        alert('发送功能不可用，请刷新页面重试');
                      }
                    }
                  });

                  const presetText = document.createElement('div');
                  presetText.style.cssText = `
                    flex: 1;
                    color: #ffffff;
                    font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                    word-wrap: break-word;
                    text-align: center;
                    text-shadow:
                      -1px -1px 0 #000,
                      1px -1px 0 #000,
                      -1px 1px 0 #000,
                      1px 1px 0 #000,
                      0 -1px 0 #000,
                      0 1px 0 #000,
                      -1px 0 0 #000,
                      1px 0 0 #000;
                  `;
                  presetText.textContent = preset;

                  presetItem.appendChild(presetText);
                  presetsList.appendChild(presetItem);
                });
              } catch (e) {
                console.error('加载预设失败:', e);
              }
            }
          };

          loadPresets();

          // 如果没有选项，显示提示信息
          if (options.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.style.cssText = `
              color: #fff;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              text-align: center;
              padding: 20px;
              position: relative;
              left: 50%;
              transform: translateX(-50%);
              width: ${maxWidth}px;
            `;
            emptyMessage.textContent = '当前对话轮没有选项';
            leftContainer.appendChild(emptyMessage);
          }

          // 显示所有分支选项，使用固定的最大宽度，中轴线在25%
          options.forEach((option, index) => {
            const optionItem = document.createElement('div');
            optionItem.style.cssText = `
              display: flex;
              align-items: center;
              gap: 10px;
              margin-bottom: 10px;
              padding: 12px;
              background: #F4E8C1;
              background-image: url('https://files.catbox.moe/z8wdof.png');
              background-size: 100% auto;
              background-position: bottom center;
              background-repeat: no-repeat;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
              width: ${maxWidth}px;
              box-sizing: border-box;
              cursor: pointer;
              transition: all 0.2s ease;
              position: relative;
              left: 50%;
              transform: translateX(-50%);
            `;

            // 保存原始背景样式
            const originalBackground = '#F4E8C1';
            const originalBackgroundImage = 'url("https://files.catbox.moe/z8wdof.png")';

            optionItem.addEventListener('mouseenter', () => {
              // 使用background-color和background-image分开设置，确保背景图片不消失
              optionItem.style.backgroundColor = 'rgba(244, 232, 193, 0.9)';
              optionItem.style.backgroundImage = originalBackgroundImage;
              optionItem.style.backgroundSize = '100% auto';
              optionItem.style.backgroundPosition = 'bottom center';
              optionItem.style.backgroundRepeat = 'no-repeat';
              optionItem.style.transform = 'translateX(calc(-50% + 4px))';
            });

            optionItem.addEventListener('mouseleave', () => {
              // 恢复原始状态，包括背景图片
              optionItem.style.backgroundColor = originalBackground;
              optionItem.style.backgroundImage = originalBackgroundImage;
              optionItem.style.backgroundSize = '100% auto';
              optionItem.style.backgroundPosition = 'bottom center';
              optionItem.style.backgroundRepeat = 'no-repeat';
              optionItem.style.transform = 'translateX(-50%)';
            });

            // 点击选项时发送到AI
            optionItem.addEventListener('click', (e) => {
              e.stopPropagation();
              e.preventDefault();
              console.log('[OPTION] 点击选项:', option);
              // 关闭quest界面
              const overlay = document.getElementById('current-dialogue-overlay');
              if (overlay) {
                overlay.remove();
              }
              // 发送选项到AI
              if (typeof sendChoiceToAI === 'function') {
                sendChoiceToAI(option);
              } else {
                console.error('[OPTION] sendChoiceToAI 函数不存在');
                if (typeof window.sendChoiceToAI === 'function') {
                  window.sendChoiceToAI(option);
                } else {
                  alert('发送功能不可用，请刷新页面重试');
                }
              }
            });

            // 选项文本（黑边白字，居中）
            const optionText = document.createElement('div');
            optionText.style.cssText = `
              flex: 1;
              color: #ffffff;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              word-wrap: break-word;
              text-align: center;
              text-shadow:
                -1px -1px 0 #000,
                1px -1px 0 #000,
                -1px 1px 0 #000,
                1px 1px 0 #000,
                0 -1px 0 #000,
                0 1px 0 #000,
                -1px 0 0 #000,
                1px 0 0 #000;
            `;
            optionText.textContent = option;

            optionItem.appendChild(optionText);
            leftContainer.appendChild(optionItem);
          });

          // 添加输入框（格式与选项统一，中轴线在25%位置，扩展边框）
          const inputContainer = document.createElement('div');
          inputContainer.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
            margin-bottom: 10px;
            padding: 12px;
            background: #F4E8C1;
            background-image: url('https://files.catbox.moe/z8wdof.png');
            background-size: 100% auto;
            background-position: bottom center;
            background-repeat: no-repeat;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            width: ${maxWidth + 200}px;
            box-sizing: border-box;
            position: relative;
            left: 50%;
            transform: translateX(-50%);
          `;

          const inputBox = document.createElement('input');
          inputBox.type = 'text';
          inputBox.placeholder = '或输入自定义选项...';
          inputBox.style.cssText = `
            flex: 1;
            padding: 8px 12px;
            font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
            color: #ffffff;
            background: #000000;
            border: none;
            border-radius: 4px;
            outline: none;
            box-sizing: border-box;
            text-align: center;
            transition: opacity 0.2s ease;
          `;

          // 添加占位符样式
          if (!document.getElementById('quest-input-placeholder-style')) {
            const placeholderStyle = document.createElement('style');
            placeholderStyle.id = 'quest-input-placeholder-style';
            placeholderStyle.textContent = `
              #quest-custom-input::placeholder {
                color: rgba(255, 255, 255, 0.6);
              }
            `;
            document.head.appendChild(placeholderStyle);
          }

          inputBox.id = 'quest-custom-input';

          inputBox.addEventListener('focus', () => {
            inputBox.style.opacity = '0.9';
          });

          inputBox.addEventListener('blur', () => {
            inputBox.style.opacity = '1';
          });

          // 发送按钮
          const sendBtn = document.createElement('button');
          sendBtn.textContent = '发送';
          sendBtn.style.cssText = `
            padding: 8px 16px;
            font: 700 14px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
            color: #fff;
            background: #8B4513;
            border: 2px solid #654321;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s ease;
            white-space: nowrap;
          `;

          sendBtn.addEventListener('mouseenter', () => {
            sendBtn.style.background = '#A0522D';
            sendBtn.style.transform = 'scale(1.05)';
          });

          sendBtn.addEventListener('mouseleave', () => {
            sendBtn.style.background = '#8B4513';
            sendBtn.style.transform = 'scale(1)';
          });

          sendBtn.addEventListener('click', () => {
            const inputValue = inputBox.value.trim();
            if (inputValue) {
              const overlay = document.getElementById('current-dialogue-overlay');
              if (overlay) {
                overlay.remove();
              }
              sendChoiceToAI(inputValue);
            }
          });

          // 加入预设按钮
          const addPresetBtn = document.createElement('button');
          addPresetBtn.textContent = '加入预设';
          addPresetBtn.style.cssText = `
            padding: 8px 16px;
            font: 700 14px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
            color: #fff;
            background: #654321;
            border: 2px solid #8B4513;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s ease;
            white-space: nowrap;
          `;

          addPresetBtn.addEventListener('mouseenter', () => {
            addPresetBtn.style.background = '#A0522D';
            addPresetBtn.style.transform = 'scale(1.05)';
          });

          addPresetBtn.addEventListener('mouseleave', () => {
            addPresetBtn.style.background = '#654321';
            addPresetBtn.style.transform = 'scale(1)';
          });

          addPresetBtn.addEventListener('click', () => {
            const inputValue = inputBox.value.trim();
            if (inputValue) {
              const savedPresets = JSON.parse(localStorage.getItem('quest-presets') || '[]');
              if (!savedPresets.includes(inputValue)) {
                savedPresets.push(inputValue);
                localStorage.setItem('quest-presets', JSON.stringify(savedPresets));
                loadPresets();
                inputBox.value = '';
              } else {
                alert('该选项已存在于预设中');
              }
            }
          });

          // 回车键发送
          inputBox.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendBtn.click();
            }
          });

          inputContainer.appendChild(inputBox);
          inputContainer.appendChild(sendBtn);
          inputContainer.appendChild(addPresetBtn);
          leftContainer.appendChild(inputContainer);

          // 将左右容器添加到主布局
          mainLayout.appendChild(leftContainer);
          mainLayout.appendChild(rightContainer);
          contentContainer.appendChild(mainLayout);
        };

        // 点击显示当前对话轮选项
        branchesBtn.addEventListener('click', () => {
          renderBranches();
        });

        leftButtonGroup.appendChild(currentBtn);
        leftButtonGroup.appendChild(historyBtn);
        rightButtonGroup.appendChild(branchesBtn);
        buttonContainer.appendChild(leftButtonGroup);
        buttonContainer.appendChild(rightButtonGroup);

        // 创建标题（左上角显示"当前对话轮消息"）
        const title = document.createElement('div');
        title.id = 'quest-title';
        title.style.cssText = `
          position: relative;
          z-index: 2;
          color: #fff;
          font: 700 20px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          margin-bottom: 20px;
          text-align: left;
        `;
        title.textContent = '当前对话轮消息';

        // 创建内容容器
        const contentContainer = document.createElement('div');
        contentContainer.id = 'quest-content-container';
        contentContainer.className = 'current-dialogue-content-container';
        contentContainer.style.cssText = `
          position: relative;
          z-index: 2;
          flex: 1;
          overflow-y: auto;
          padding-right: 10px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          scrollbar-width: thin;
          scrollbar-color: #8B4513 #654321;
          width: 100%;
          box-sizing: border-box;
        `;

        // 添加滚动条样式（木质色彩）
        if (!document.getElementById('current-dialogue-scrollbar-styles')) {
          const scrollbarStyle = document.createElement('style');
          scrollbarStyle.id = 'current-dialogue-scrollbar-styles';
          scrollbarStyle.textContent = `
            .current-dialogue-content-container::-webkit-scrollbar {
              width: 12px;
            }
            .current-dialogue-content-container::-webkit-scrollbar-track {
              background: #654321;
              border-radius: 6px;
            }
            .current-dialogue-content-container::-webkit-scrollbar-thumb {
              background: #8B4513;
              border-radius: 6px;
              border: 2px solid #4A2C1A;
            }
            .current-dialogue-content-container::-webkit-scrollbar-thumb:hover {
              background: #A0522D;
            }
            .current-dialogue-content-container::-webkit-scrollbar-thumb:active {
              background: #6B3410;
            }
          `;
          document.head.appendChild(scrollbarStyle);
        }

        // 渲染当前对话层内容
        const renderCurrentLayer = () => {
          contentContainer.innerHTML = '';
          title.textContent = '当前对话轮消息';
          updateButtonStyle(currentBtn, historyBtn, branchesBtn);

          if (!lastLayer) {
            const emptyMessage = document.createElement('div');
            emptyMessage.style.cssText = `
              color: #fff;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              text-align: center;
              padding: 20px;
            `;
            emptyMessage.textContent = '暂无当前对话记录';
            contentContainer.appendChild(emptyMessage);
            return;
          }

          if (!lastLayer.maintext) {
            const emptyMessage = document.createElement('div');
            emptyMessage.style.cssText = `
              color: #fff;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              text-align: center;
              padding: 20px;
            `;
            emptyMessage.textContent = '当前对话层没有内容';
            contentContainer.appendChild(emptyMessage);
            return;
          }

          // 解析当前对话层的所有对话
          const dialogues = parseTolinaDialogues(lastLayer.maintext);
          console.log('[QUEST] 解析到的对话数量:', dialogues.length);
          console.log('[QUEST] 对话内容:', dialogues);

          if (dialogues.length === 0) {
            // 如果没有解析到对话，直接显示原始文本（可扩展占满宽度）
            const rawTextEntry = document.createElement('div');
            rawTextEntry.style.cssText = `
              display: flex;
              align-items: flex-start;
              gap: 12px;
              padding: 8px;
              background: #F4E8C1;
              background-image: url('https://files.catbox.moe/z8wdof.png');
              background-size: 100% auto;
              background-position: bottom center;
              background-repeat: no-repeat;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
              position: relative;
              overflow: visible;
              width: 100%;
              box-sizing: border-box;
            `;

            const dialogueText = document.createElement('div');
            dialogueText.style.cssText = `
              flex: 1;
              color: #fff;
              font: 700 16px/1.6 "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "WenQuanYi Micro Hei", "Helvetica Neue", Arial, sans-serif;
              word-wrap: break-word;
              text-align: left;
              padding: 5px 0;
              text-shadow:
                -1px -1px 0 #000,
                1px -1px 0 #000,
                -1px 1px 0 #000,
                1px 1px 0 #000,
                0 -1px 0 #000,
                0 1px 0 #000,
                -1px 0 0 #000,
                1px 0 0 #000;
            `;
            dialogueText.textContent = lastLayer.maintext;
            rawTextEntry.appendChild(dialogueText);
            contentContainer.appendChild(rawTextEntry);
          } else {
            // 先快速创建所有对话的文本部分并显示，立绘异步加载
            dialogues.forEach((dialogue, i) => {
              // 创建消息条目容器（羊皮纸色底色，底图，圆角，阴影，可扩展占满宽度）
              const messageEntry = document.createElement('div');
              messageEntry.style.cssText = `
                display: flex;
                align-items: flex-start;
                gap: 12px;
                padding: 8px;
                background: #F4E8C1;
                background-image: url('https://files.catbox.moe/z8wdof.png');
                background-size: 100% auto;
                background-position: bottom center;
                background-repeat: no-repeat;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
                position: relative;
                overflow: visible;
                width: 100%;
                box-sizing: border-box;
              `;

              // 创建通用画框容器（左侧，确保完全显示）
              const frameContainer = document.createElement('div');
              frameContainer.style.cssText = `
                width: 100px;
                height: 100px;
                flex-shrink: 0;
                min-width: 100px;
                background-image: url('https://files.catbox.moe/0o6yij.png');
                background-size: contain;
                background-position: center;
                background-repeat: no-repeat;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: visible;
                z-index: 1;
              `;

              // 创建立绘容器（在画框内，确保不超出边缘）
              const spriteContainer = document.createElement('div');
              spriteContainer.style.cssText = `
                width: 85px;
                height: 85px;
                background-size: contain;
                background-position: center bottom;
                background-repeat: no-repeat;
                overflow: hidden;
              `;

              // 异步渲染立绘（不阻塞文本显示）
              renderSpriteToContainer(spriteContainer, dialogue).catch(err => {
                console.warn('[QUEST] 渲染立绘失败:', err);
              });

              frameContainer.appendChild(spriteContainer);

              // 创建对话文本容器（右侧，白色内核黑色包边，圆润字体）
              const dialogueText = document.createElement('div');
              dialogueText.style.cssText = `
                flex: 1;
                color: #fff;
                font: 700 16px/1.6 "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "WenQuanYi Micro Hei", "Helvetica Neue", Arial, sans-serif;
                word-wrap: break-word;
                text-align: left;
                padding: 5px 0;
                text-shadow:
                  -1px -1px 0 #000,
                  1px -1px 0 #000,
                  -1px 1px 0 #000,
                  1px 1px 0 #000,
                  0 -1px 0 #000,
                  0 1px 0 #000,
                  -1px 0 0 #000,
                  1px 0 0 #000;
              `;
              dialogueText.textContent = dialogue.dialogue || '';

              // 组装消息条目
              messageEntry.appendChild(frameContainer);
              messageEntry.appendChild(dialogueText);
              contentContainer.appendChild(messageEntry);
            });
            console.log('[QUEST] 已快速显示', dialogues.length, '条对话，立绘正在异步加载');
          }
        };

        // 渲染历史对话层内容
        const renderHistoryLayers = () => {
          contentContainer.innerHTML = '';
          title.textContent = '历史对话层';
          updateButtonStyle(historyBtn, currentBtn, branchesBtn);

          // 获取所有奇数层（AI回复层）
          const oddLayers = dialogueLayers
            .filter(layer => layer.type !== 'player' && layer.layer % 2 === 1)
            .sort((a, b) => b.layer - a.layer); // 从新到旧排序

          if (oddLayers.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.style.cssText = `
              color: #fff;
              font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              text-align: center;
              padding: 20px;
            `;
            emptyMessage.textContent = '暂无历史对话记录';
            contentContainer.appendChild(emptyMessage);
            return;
          }

          // 为每个奇数层创建条目
          oddLayers.forEach((layer, index) => {
            const round = Math.floor((layer.layer + 1) / 2);

            // 从快照中提取描述（第5段及之后的内容）
            let description = '';
            if (layer.snapshots && layer.snapshots.trim()) {
              const parts = layer.snapshots.split(',');
              if (parts.length >= 5) {
                // 提取第5段及之后的所有内容作为描述
                description = parts.slice(4).join(',').trim();
              } else if (parts.length === 4) {
                // 如果只有4段，检查第4段是否是时间格式
                const part4 = parts[3].trim();
                if (!/\d{2}:\d{2}/.test(part4)) {
                  // 第4段不是时间，就是描述
                  description = part4;
                }
              }
            }

            // 如果没有描述，使用默认文本
            if (!description) {
              description = '暂无描述';
            }

            // 创建单框容器（左侧10%楼层，中间80%描述，右侧10%跳转按钮，可扩展占满宽度）
            const layerContainer = document.createElement('div');
            layerContainer.style.cssText = `
              display: flex;
              align-items: center;
              gap: 10px;
              margin-bottom: 10px;
              padding: 12px;
              background: #F4E8C1;
              background-image: url('https://files.catbox.moe/z8wdof.png');
              background-size: 100% auto;
              background-position: bottom center;
              background-repeat: no-repeat;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
              width: 100%;
              box-sizing: border-box;
            `;

            // 左侧：楼层数字（10%，固定宽度）
            const layerNumber = document.createElement('div');
            layerNumber.style.cssText = `
              flex: 0 0 10%;
              min-width: 60px;
              text-align: center;
              color: #2b1e0a;
              font: 700 20px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
            `;
            layerNumber.textContent = layer.layer.toString();

            // 中间：描述（80%，可扩展）
            const descriptionText = document.createElement('div');
            descriptionText.style.cssText = `
              flex: 1 1 80%;
              min-width: 0;
              color: #2b1e0a;
              font: 400 14px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              word-wrap: break-word;
              text-align: left;
              padding: 0 10px;
            `;
            descriptionText.textContent = description;

            // 右侧：跳转按钮（10%，固定宽度）
            const jumpBtn = document.createElement('button');
            jumpBtn.textContent = '跳转';
            jumpBtn.style.cssText = `
              flex: 0 0 10%;
              min-width: 80px;
              padding: 8px 12px;
              font: 700 14px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
              color: #fff;
              background: #8B4513;
              border: 2px solid #654321;
              border-radius: 6px;
              cursor: pointer;
              transition: all 0.3s ease;
              white-space: nowrap;
            `;

            // 按钮悬停效果
            jumpBtn.addEventListener('mouseenter', () => {
              jumpBtn.style.background = '#A0522D';
              jumpBtn.style.transform = 'scale(1.05)';
            });
            jumpBtn.addEventListener('mouseleave', () => {
              jumpBtn.style.background = '#8B4513';
              jumpBtn.style.transform = 'scale(1)';
            });

            // 跳转功能
            jumpBtn.addEventListener('click', () => {
              // 显示确认弹窗
              const confirmOverlay = createDialogOverlay('jump-confirm-overlay', 30000);
              const confirmDialog = createDialog('50%', 'auto', '600px');
              const confirmTextBg = createTextBackground(0.5);

              const confirmTitle = document.createElement('div');
              confirmTitle.style.cssText = `
                position: relative;
                z-index: 2;
                color: #fff;
                font: 700 20px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                margin-bottom: 20px;
                text-align: center;
              `;
              confirmTitle.textContent = '确认跳转';

              const confirmContent = document.createElement('div');
              confirmContent.style.cssText = `
                position: relative;
                z-index: 2;
                color: #fff;
                font: 400 16px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                margin-bottom: 20px;
                text-align: center;
                padding: 10px;
              `;
              confirmContent.textContent = `是否跳转到层 ${layer.layer}？\n这将丧失此层之后已有的进度。`;

              const buttonContainer = document.createElement('div');
              buttonContainer.style.cssText = `
                display: flex;
                gap: 15px;
                justify-content: center;
                position: relative;
                z-index: 2;
              `;

              const confirmButton = document.createElement('button');
              confirmButton.textContent = '确认';
              confirmButton.style.cssText = `
                padding: 10px 20px;
                font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                color: #fff;
                background: #8B4513;
                border: 2px solid #654321;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
              `;

              const cancelButton = document.createElement('button');
              cancelButton.textContent = '取消';
              cancelButton.style.cssText = `
                padding: 10px 20px;
                font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
                color: #fff;
                background: #654321;
                border: 2px solid #8B4513;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
              `;

              // 按钮悬停效果
              confirmButton.addEventListener('mouseenter', () => {
                confirmButton.style.background = '#A0522D';
              });
              confirmButton.addEventListener('mouseleave', () => {
                confirmButton.style.background = '#8B4513';
              });

              cancelButton.addEventListener('mouseenter', () => {
                cancelButton.style.background = '#A0522D';
              });
              cancelButton.addEventListener('mouseleave', () => {
                cancelButton.style.background = '#654321';
              });

              // 确认跳转
              confirmButton.addEventListener('click', async () => {
                try {
                  console.log(`[JUMP] 开始跳转到层 ${layer.layer}`);

                  // 删除指定层之后的所有层
                  const layersToRemove = dialogueLayers.filter(l => l.layer > layer.layer);
                  console.log(`[JUMP] 将删除 ${layersToRemove.length} 个对话层`);

                  // 从 dialogueLayers 中删除
                  dialogueLayers = dialogueLayers.filter(l => l.layer <= layer.layer);

                  // 更新当前对话层
                  currentDialogueLayer = layer.layer;

                  // 恢复变量快照
                  if (layer.varsSnapshot) {
                    console.log('[JUMP] 开始恢复变量快照...');
                    try {
                      ERA.insertByObject(layer.varsSnapshot);
                      ERA.cache.vars = layer.varsSnapshot;
                      ERA.cache.timestamp = Date.now();
                      ERA.currentVars = layer.varsSnapshot;
                      console.log('[JUMP] ✅ 变量快照已恢复');
                    } catch (eraError) {
                      console.error('[JUMP] ❌ ERA 恢复失败:', eraError);
                    }
                  }

                  // 更新UI显示
                  if (layer.maintext) {
                    const dialogues = parseTolinaDialogues(layer.maintext);
                    if (dialogues.length > 0) {
                      currentDialogues = dialogues;
                      currentDialogueIndex = 0;
                      await showDialogue(0);
                    } else {
                      await updateMainText(layer.maintext);
                    }
                  } else {
                    await updateMainText('');
                  }

                  // 更新分支选项
                  if (layer.branches) {
                    updateBranches(layer.branches);
                  } else {
                    updateBranches('');
                  }

                  // 更新快照
                  if (layer.snapshots) {
                    updateSnapshots(layer.snapshots);
                  } else {
                    updateSnapshots('');
                  }

                  // 更新体力条和时间天气系统
                  try {
                    await updateStaminaBar();
                    await updateTimeWeatherSystem();
                  } catch (e) {
                    console.error('[JUMP] ❌ 更新体力条和时间系统失败:', e);
                  }

                  // 关闭确认弹窗
                  confirmOverlay.remove();

                  // 关闭历史对话层弹窗
                  const questOverlay = document.getElementById('current-dialogue-overlay');
                  if (questOverlay) {
                    questOverlay.remove();
                  }

                  console.log('[JUMP] ✅ 跳转完成');
                } catch (error) {
                  console.error('[JUMP] ❌ 跳转失败:', error);
                  alert('跳转失败: ' + (error.message || String(error)));
                }
              });

              // 取消
              cancelButton.addEventListener('click', () => {
                confirmOverlay.remove();
              });

              buttonContainer.appendChild(confirmButton);
              buttonContainer.appendChild(cancelButton);

              const closeBtn = createCloseButton();
              const closeDialog = createCloseDialogFunction(confirmOverlay, confirmDialog);
              closeBtn.addEventListener('click', closeDialog);
              confirmOverlay.addEventListener('click', (e) => {
                if (e.target === confirmOverlay) {
                  closeDialog();
                }
              });

              confirmDialog.appendChild(closeBtn);
              confirmDialog.appendChild(confirmTextBg);
              confirmDialog.appendChild(confirmTitle);
              confirmDialog.appendChild(confirmContent);
              confirmDialog.appendChild(buttonContainer);
              confirmOverlay.appendChild(confirmDialog);
              document.body.appendChild(confirmOverlay);
            });

            // 组装单框布局
            layerContainer.appendChild(layerNumber);
            layerContainer.appendChild(descriptionText);
            layerContainer.appendChild(jumpBtn);

            contentContainer.appendChild(layerContainer);
          });
        };

        // 绑定按钮事件
        currentBtn.addEventListener('click', renderCurrentLayer);
        historyBtn.addEventListener('click', renderHistoryLayers);

        // 根据defaultView参数决定初始显示
        if (defaultView === 'branches') {
          renderBranches();
        } else {
          renderCurrentLayer();
        }

        const closeBtn = createCloseButton();
        const closeDialog = createCloseDialogFunction(overlay, dialog);

        closeBtn.addEventListener('click', closeDialog);
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) {
            closeDialog();
          }
        });

        // 组装元素
        dialog.appendChild(closeBtn);
        dialog.appendChild(textBg);
        dialog.appendChild(buttonContainer);
        dialog.appendChild(title);
        dialog.appendChild(contentContainer);
        overlay.appendChild(dialog);

        // 添加到页面
        document.body.appendChild(overlay);

        console.log('[QUEST] 历史消息弹窗已创建');
      } catch (error) {
        console.error('[QUEST] showCurrentDialogueLayer 错误:', error);
        alert('打开历史消息失败: ' + (error.message || String(error)));
      }
    }

    // 设置存档功能
    function setupSaveFunctionality() {
      const saveBtn = document.getElementById('save-btn');
      const loadBtn = document.getElementById('load-btn');
      const deleteBtn = document.getElementById('delete-btn');
      const saveOverlay = document.getElementById('save-overlay');
      const saveCloseBtn = document.getElementById('save-close-btn');

      // 存档按钮
      if (saveBtn) {
        saveBtn.addEventListener('click', async () => {
          await saveCurrentDialogue();
        });
      }

      // 读档按钮
      if (loadBtn) {
        loadBtn.addEventListener('click', async () => {
          if (!currentArchiveName) {
            showArchiveNotification('请先选择一个存档', 'error');
            return;
          }
          await loadArchive(currentArchiveName);
        });
      }

      // 删除按钮
      if (deleteBtn) {
        deleteBtn.addEventListener('click', async () => {
          // 检查是否有选中的存档
          if (!currentArchiveName) {
            showArchiveNotification('请先选择一个存档', 'error');
            return;
          }

          // 检查是否是自动存档
          if (currentArchiveName === '自动存档') {
            showArchiveNotification('自动存档不可删除', 'error');
            return;
          }

          // 显示确认删除弹窗
          showDeleteConfirmDialog(currentArchiveName, async () => {
            try {
              await storageUtils.archivesDB.deleteArchive(currentArchiveName);
              logWithTag('DELETE', `已删除存档: ${currentArchiveName}`);

              // 清除当前选中状态
              currentArchiveName = null;

              // 刷新存档列表
              await renderSaveArchiveList();
            } catch (error) {
              errorWithTag('DELETE', '删除存档失败', error);
              showArchiveNotification('删除存档失败，请查看控制台错误信息。', 'error');
            }
          });
        });
      }

      // 打开存档界面时刷新列表
      if (saveOverlay) {
        const observer = new MutationObserver(async (mutations) => {
          for (const mutation of mutations) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
              if (!saveOverlay.classList.contains('hidden')) {
                // 确保显示所有历史存档
                await renderSaveArchiveList();
              }
            }
          }
        });
        observer.observe(saveOverlay, { attributes: true });

        // 如果存档界面初始状态是打开的，也加载存档列表
        if (!saveOverlay.classList.contains('hidden')) {
          renderSaveArchiveList();
        }
      }

      // 关闭按钮
      if (saveCloseBtn) {
        saveCloseBtn.addEventListener('click', () => {
          if (saveOverlay) {
            saveOverlay.classList.add('hidden');
          }
        });
      }
    }

    // 存档界面关闭按钮
    const saveCloseBtn = document.getElementById('save-close-btn');
    if (saveCloseBtn) {
      saveCloseBtn.addEventListener('click', () => {
        const saveOverlay = document.getElementById('save-overlay');
        if (saveOverlay) {
          saveOverlay.classList.add('hidden');
        }
      });
    }

    // 确保资源列表界面的统计按钮和操作按钮正常工作
    // 这些按钮的ID已经在资源列表界面中，不需要额外处理

    // 统计按钮（切换显示/隐藏）
    const statsBtn = document.getElementById('settings-stats-btn');
    if (statsBtn) {
      statsBtn.addEventListener('click', toggleResourceStats);
    }

    // 重载一次按钮
    const reloadOnceBtn = document.getElementById('settings-reload-once-btn');
    if (reloadOnceBtn) {
      reloadOnceBtn.addEventListener('click', reloadSelectedOnce);
    }

    // 重载直到完成按钮
    const reloadUntilBtn = document.getElementById('settings-reload-until-btn');
    if (reloadUntilBtn) {
      reloadUntilBtn.addEventListener('click', reloadSelectedUntilComplete);
    }

    // 删除按钮
    const deleteBtn = document.getElementById('settings-delete-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', deleteSelectedResources);
    }

    // 纯爱路线预设对话（ASMR开场），整体需包在 <imotoshinkan> 内以符合解析格式
    const loveRoutePresetDialogues = `<imotoshinkan>
<imotoshinkan_maintext>
<背景|卧室>
<托莉娜|SockW-P1|Normal|||啊，哥哥……>
<托莉娜|SockW-P1|Happy|||……我回来了哦，托莉娜，回到家了呢！>
<托莉娜|SockW-P1|Sad|||……嗯，确实是，很久不见了呢……已经连续两年，没能够跟哥哥见面……>
<托莉娜|SockW-P1|Happy|||托莉娜一直也在期待着，能够回到哥哥身边的今天哦！>
<托莉娜|SockW-P1|Shy1|||……啊，对不起！>
<托莉娜|SockW-P1|Shy2|||托莉娜，又尝试向哥哥撒娇了呢……>
<托莉娜|SockW-P1|Normal|||托莉娜呢，在寄宿学校那边，也是好好地努力了一番了哦？>
<托莉娜|SockW-P1|Happy|||就算哥哥不在身边也好，也努力地交朋友，努力地学习……>
<托莉娜|SockW-P1|Smile|||虽然还只是见习，但也已经成为神官了哦！>
<托莉娜|SockW-P1|Shy3|||所以才会想让哥哥好好见证托莉娜成长了的地方……>
<托莉娜|SockW-P1|Shy1|||但是一见面就想用力抱紧哥哥，果然还是不太好……吧？>
<托莉娜|SockW-P1|Happy|Brush||……啊，呼呼……原来哥哥才是更想撒娇的那一个吗？诶嘿嘿……>
<托莉娜|SockW-P1|Shy4|||只是今日的话，可以的吧……毕竟，终于能如此相见了……>
<托莉娜|SockW-P1|Happy|||托莉娜也是久违地……所以……会绝不放手地抱紧哦……呼呼♡>
<托莉娜|SockW-P1|Shock1|||……嗯嗯？哥、哥哥？抱得有点久哦…？>
<托莉娜|SockW-P1|Smile|||……嗯，哥哥也，一直觉得很寂寞呢。>
<托莉娜|SockW-P1|Normal|||不过还请放心，托莉娜，还会在这里待上好一会儿哦！>
<托莉娜|SockW-P1|Happy|||就是……作为见习神官，在镇上的教会也试着帮忙一下呢！>
<托莉娜|SockW-P1|Normal|||当然，如果到更远的地方想必也有更多可以选的工作……>
<托莉娜|SockW-P1|Shy2|||但托莉娜也还是只是见习……>
<托莉娜|SockW-P1|Happy|||在、在有十全把握前，就让托莉娜在故乡的这个阿德林顿，作为神官努力吧！>
<托莉娜|SockW-P1|Smile|||……啊，房子的事，就交给托莉娜吧！>
<托莉娜|SockW-P1|Normal|||哥哥，因为合成术的工作挺繁忙的吧？>
<托莉娜|SockW-P1|Shy1|||家中的这处那处也，稍微有点凌乱呢……>
<托莉娜|SockW-P1|Happy|||就让我们二人再一次手牵手，一起打理这个家吧，哥哥♡>
</imotoshinkan_maintext>

<imotoshinkan_branches>抚摸托莉娜的头发|紧紧拥抱托莉娜|询问寄宿学校的生活细节</imotoshinkan_branches>

<imotoshinkan_snapshots>1|星期一|08:00|托莉娜结束两年的寄宿学校生活回到家中，与哥哥{{user}}久别重逢，表达了思念之情，并表示将在本地教会担任见习神官</imotoshinkan_snapshots>

<imotoshinkan_variables>
_.set('stat_data.系统.时间.当前时间', '早')
_.set('stat_data.系统.时间.小时', 8)
_.set('stat_data.系统.时间.分钟', 0)
_.set('stat_data.系统.时间.已经过天数', 0)
_.set('stat_data.系统.时间.星期', '星期一')
</imotoshinkan_variables>
</imotoshinkan>`;

    // 更新退出按钮位置
    function updateMenuExitBtnPosition() {
      const exitBtn = document.getElementById('game-menu-exit-btn');
      const menuContainer = document.getElementById('game-menu-container');
      if (!exitBtn || !menuContainer) return;

      // 等待一帧，确保容器宽度已更新
      requestAnimationFrame(() => {
        const screenWidth = window.innerWidth;
        const containerWidth = menuContainer.offsetWidth || parseFloat(menuContainer.style.width) || screenWidth;

        // 如果屏幕宽度大于图片宽度，显示在图片的右上角（相对于菜单容器）
        // 如果屏幕宽度小于图片宽度，显示在屏幕的右上角（相对于视口）
        if (screenWidth > containerWidth) {
          // 屏幕大于图片：使用absolute定位，相对于菜单容器
          exitBtn.style.position = 'absolute';
          exitBtn.style.top = '15px';
          exitBtn.style.right = '15px';
          exitBtn.style.left = 'auto';
          exitBtn.style.transform = 'none';
        } else {
          // 屏幕小于图片：使用fixed定位，相对于视口右上角
          exitBtn.style.position = 'fixed';
          exitBtn.style.top = '15px';
          exitBtn.style.right = '15px';
          exitBtn.style.left = 'auto';
          exitBtn.style.transform = 'none';
        }
      });
    }

    // 更新菜单界面托莉娜立绘（根据当前阶段）
    async function updateMenuTorinaSprite() {
      const torinaSprite = document.getElementById('game-menu-torina-sprite');
      console.log('[菜单] 更新托莉娜立绘，元素:', torinaSprite);
      if (!torinaSprite) {
        console.warn('[菜单] 托莉娜立绘元素不存在');
        return;
      }

      try {
        // 当前运行时值就是最后对话层快照，所以直接使用 ERA.currentVars 或最后对话层快照
        const lastLayer = getLastDialogueLayer();
        let varsSnapshot = null;

        if (lastLayer && lastLayer.varsSnapshot) {
          // 优先使用最后对话层的快照（它应该就是 ERA.currentVars）
          varsSnapshot = lastLayer.varsSnapshot;
          console.log('[菜单] 使用最后对话层快照（当前运行时值）');
        } else if (ERA.currentVars) {
          // 如果没有对话层，使用 ERA.currentVars
          varsSnapshot = ERA.currentVars;
          console.log('[菜单] 使用 ERA.currentVars（当前运行时值）');
        } else {
          // 如果都没有，使用 getvar 获取（会尝试从 ERA 查询）
          const stage = await getvar('stat_data.托莉娜.基础.堕落阶段');
          const stageNum = parseInt(stage, 10) || 1;
          console.log('[菜单] 从 getvar 获取阶段:', stageNum);
          updateTorinaSpriteByStage(torinaSprite, stageNum);
          return;
        }

        // 从变量快照中获取阶段
        // varsSnapshot 的结构是 { 托莉娜: { 基础: { 堕落阶段: 4 } } }（不包含 stat_data 前缀）
        const stage = getNestedValue(varsSnapshot, '托莉娜.基础.堕落阶段');
        const stageNum = parseInt(stage, 10) || 1;
        console.log('[菜单] 从当前运行时值获取阶段:', stage, '->', stageNum);

        updateTorinaSpriteByStage(torinaSprite, stageNum);
      } catch (error) {
        console.warn('[菜单] 获取托莉娜阶段失败，使用默认立绘:', error);
        // 使用默认阶段1的图片
        updateTorinaSpriteByStage(torinaSprite, 1);
      }
    }
