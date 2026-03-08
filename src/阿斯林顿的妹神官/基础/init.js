    });

    // 全屏功能
    function toggleFullScreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(err => {
          errorWithTag('FULLSCREEN', '进入全屏模式失败', err);
          alert(`进入全屏模式失败: ${err.message}`);
        });
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }

    const fullscreenBtn = document.getElementById('fullscreen-btn');
    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFullScreen();
      });

      // 监听全屏状态变化，更新按钮提示
      const updateFullscreenTitle = () => {
        const isFs = !!document.fullscreenElement;
        if (isFs) {
          fullscreenBtn.title = '退出全屏';
        } else {
          fullscreenBtn.title = '全屏';
        }
      };

      // 监听全屏状态变化
      document.addEventListener('fullscreenchange', updateFullscreenTitle);

      // 初始化提示状态
      updateFullscreenTitle();
    }

    // 存储需要淡出/淡入的元素引用
    const decorativeElements = {
      introLogo: null,
      introCredits: null,
      introLicense: null,
      titleButtons: null,
      fullscreenBtn: null
    };

    // 初始化元素引用
    decorativeElements.introLogo = document.querySelector('.intro-logo');
    decorativeElements.introCredits = document.querySelector('.intro-credits');
    decorativeElements.introLicense = document.querySelector('.intro-license');
    decorativeElements.titleButtons = document.querySelector('.title-buttons');
    decorativeElements.fullscreenBtn = document.querySelector('.fullscreen-btn');

    // 淡出装饰元素
    function fadeOutDecorativeElements() {
      Object.values(decorativeElements).forEach(el => {
        if (el) {
          el.style.transition = 'opacity 0.5s ease-out';
          el.style.opacity = '0';
        }
      });
    }

    // 淡入装饰元素
    function fadeInDecorativeElements() {
      Object.values(decorativeElements).forEach(el => {
        if (el) {
          el.style.transition = 'opacity 0.5s ease-out';
          el.style.opacity = '1';
        }
      });
    }

    // NEW GAME按钮点击事件
    document.getElementById('btn-newgame')?.addEventListener('click', (e) => {
      e.stopPropagation();

      const routeSelectionOverlay = document.getElementById('route-selection-overlay');
      const routeOverlayMask = document.getElementById('route-overlay-mask');
      const routeBoxes = document.querySelector('.route-boxes');
      const routeDescription = document.getElementById('route-description');

      // 第一步：淡出所有装饰元素（除了背景视频、边框和边角）
      // 注意：设置按钮已删除，功能转移到option按钮
      fadeOutDecorativeElements();

      // 第二步：淡出完成后显示灰色蒙版
      setTimeout(() => {
        if (routeOverlayMask) {
          routeOverlayMask.classList.add('active');
        }

        // 第三步：蒙版显示后显示路线选择界面
        setTimeout(() => {
          if (routeSelectionOverlay) {
            routeSelectionOverlay.classList.remove('hidden');
          }
          // 重置框的位置和描述
          if (routeBoxes) {
            routeBoxes.style.transform = 'translateY(0)';
          }
          if (routeDescription) {
            routeDescription.classList.add('hidden');
          }
        }, 500);
      }, 500);
    });

    // 返回按钮点击事件
    const routeBackBtn = document.getElementById('route-back-btn');
    if (routeBackBtn) {
      routeBackBtn.addEventListener('click', () => {
        const routeSelectionOverlay = document.getElementById('route-selection-overlay');
        const routeOverlayMask = document.getElementById('route-overlay-mask');
        const routeDescription = document.getElementById('route-description');

        // 第一步：隐藏路线选择界面
        if (routeSelectionOverlay) {
          routeSelectionOverlay.classList.add('hidden');
        }

        // 第二步：隐藏描述（如果显示）
        if (routeDescription) {
          routeDescription.classList.add('hidden');
        }

        // 第三步：隐藏灰色蒙版
        setTimeout(() => {
          if (routeOverlayMask) {
            routeOverlayMask.classList.remove('active');
          }

          // 第四步：淡入所有装饰元素
          setTimeout(() => {
            fadeInDecorativeElements();
          }, 500);
        }, 500);
      });
    }

    // 路线选择功能
    const routeBoxLove = document.getElementById('route-box-love');
    const routeBoxGame = document.getElementById('route-box-game');
    const routeDescription = document.getElementById('route-description');
    const routeTitle = document.getElementById('route-title');
    const routeText = document.getElementById('route-text');

    const routeData = {
      love: {
        title: '纯爱路线',
        text: '托莉娜，{{user}}的妹妹，尽管没有任何血缘关系，却是{{user}}最重要而且唯一剩下的亲人。\n久别两年，从寄宿学校归来的她成为了见习神官，让人松一口气地温驯且献身的性格依旧不变，她还是那个{{user}}熟悉的可爱妹妹。\n本以为能与可爱的妹妹回归日常，二人却一同发现了她身体中流淌着魅魔血脉一事——\n根据ASMR改编，本开局将完全禁用所有NTR机制，享受和妹妹生活吧'
      },
      game: {
        title: '游戏路线',
        text: '托莉娜的疾病刻不容缓，二人踏上了斩杀魔王的旅途。\n托莉娜的魅魔化会随时间加深，她的『魔力需求』——对男性精气的需求也会愈加强烈\n{{user}}有限的『体力』是要用来满足妹妹的需求，还是用於攻略地城，尽快拯救妹妹？\n无论哥哥作出何样的选择，善解人意的托莉娜也肯定会表示理解的\n在旅途的最后，两人还能恢复以往的兄妹关系吗，亦或者……？一切的结局，都取决于你的一念之间。\n根据游戏改编，本开局将启用所有NTR机制，保护好她吧'
      }
    };

    // 调整框的位置以避免文字超出边界
    function adjustBoxPosition() {
      const routeBoxes = document.querySelector('.route-boxes');
      const routeDescription = document.getElementById('route-description');
      if (!routeBoxes || !routeDescription || routeDescription.classList.contains('hidden')) {
        return;
      }

      const viewportHeight = window.innerHeight;
      const descriptionRect = routeDescription.getBoundingClientRect();

      // 计算描述区域底部位置
      const descriptionBottom = descriptionRect.bottom;
      const padding = 40; // 底部留白

      // 重置transform，避免累积
      routeBoxes.style.transform = 'translateY(0)';

      // 如果描述区域会超出视口，向上移动框
      if (descriptionBottom + padding > viewportHeight) {
        const overflow = descriptionBottom + padding - viewportHeight;
        routeBoxes.style.transform = `translateY(-${overflow}px)`;
        routeBoxes.style.transition = 'transform 0.5s ease-out';
      }
    }

    const routeStartBtnWrapper = document.getElementById('route-start-btn-wrapper');
    const routeComingSoon = document.getElementById('route-coming-soon');
    const routeStartBtn = document.getElementById('route-start-btn');

    if (routeBoxLove) {
      routeBoxLove.addEventListener('click', () => {
        if (routeTitle && routeText && routeStartBtnWrapper && routeComingSoon && routeStartBtn) {
          const routeBoxes = document.querySelector('.route-boxes');
          // 重置位置，避免累积
          if (routeBoxes) {
            routeBoxes.style.transform = 'translateY(0)';
          }

          routeTitle.textContent = routeData.love.title;
          routeText.textContent = routeData.love.text;
          routeDescription.classList.remove('hidden');

          // 隐藏红色警告提示，移除forbidden警戒线，启用按钮
          routeComingSoon.classList.add('hidden');
          routeStartBtnWrapper.classList.remove('forbidden');
          routeStartBtn.classList.remove('disabled');

          // 等待DOM更新后调整位置
          setTimeout(() => {
            adjustBoxPosition();
          }, 100);
        }
      });
    }

    if (routeBoxGame) {
      routeBoxGame.addEventListener('click', () => {
        if (routeTitle && routeText && routeStartBtnWrapper && routeComingSoon && routeStartBtn) {
          const routeBoxes = document.querySelector('.route-boxes');
          // 重置位置，避免累积
          if (routeBoxes) {
            routeBoxes.style.transform = 'translateY(0)';
          }

          routeTitle.textContent = routeData.game.title;
          routeText.textContent = routeData.game.text;
          routeDescription.classList.remove('hidden');

          // 显示红色警告提示，添加forbidden警戒线，禁用按钮
          routeComingSoon.classList.remove('hidden');
          routeStartBtnWrapper.classList.add('forbidden');
          routeStartBtn.classList.add('disabled');

          // 等待DOM更新后调整位置
          setTimeout(() => {
            adjustBoxPosition();
          }, 100);
        }
      });
    }

    // 窗口大小改变时重新调整位置
    window.addEventListener('resize', () => {
      if (routeDescription && !routeDescription.classList.contains('hidden')) {
        adjustBoxPosition();
      }
    });

    // 存储当前选择的路线
    const currentRoute = null;

    // 开始游戏按钮
    if (routeStartBtn) {
      routeStartBtn.addEventListener('click', async (e) => {
        // 如果按钮被禁用，阻止点击
        if (routeStartBtn.classList.contains('disabled')) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }

        // 检查是否是从纯爱路线进入的
        const routeDescription = document.getElementById('route-description');
        const routeTitle = document.getElementById('route-title');
        const isLoveRoute = routeTitle && routeTitle.textContent === '纯爱路线';

        // 记录是否是纯爱路线开局（用于存档标注）
        isLoveRouteStart = isLoveRoute;

        // 如果是纯爱路线，设置时间为小时8，分钟0，服装为常服，堕落阶段为1
        if (isLoveRoute) {
          try {
            await setvar('stat_data.系统.时间.小时', 8);
            await setvar('stat_data.系统.时间.分钟', 0);
            await setvar('stat_data.托莉娜.基础.服装', '常服');
            await setvar('stat_data.托莉娜.基础.堕落阶段', 1);
            logWithTag('GAME', '纯爱路线：已设置时间为 08:00，服装为常服，堕落阶段为1');
          } catch (e) {
            errorWithTag('GAME', '设置纯爱路线变量失败', e);
          }
        }

        logWithTag('GAME', '开始游戏', isLoveRoute ? '(纯爱路线)' : '');

        // 淡出并移除开始界面和路线选择界面
        const introMask = document.getElementById('intro-mask');
        const routeSelectionOverlay = document.getElementById('route-selection-overlay');
        const routeOverlayMask = document.getElementById('route-overlay-mask');

        if (introMask) {
          introMask.style.transition = 'opacity 0.5s ease-out';
          introMask.style.opacity = '0';
          setTimeout(() => {
            if (introMask.parentNode) {
              introMask.parentNode.removeChild(introMask);
            }
          }, 500);
        }

        if (routeSelectionOverlay) {
          routeSelectionOverlay.style.transition = 'opacity 0.5s ease-out';
          routeSelectionOverlay.style.opacity = '0';
          setTimeout(() => {
            if (routeSelectionOverlay.parentNode) {
              routeSelectionOverlay.parentNode.removeChild(routeSelectionOverlay);
            }
          }, 500);
        }

        if (routeOverlayMask) {
          routeOverlayMask.style.transition = 'opacity 0.5s ease-out';
          routeOverlayMask.style.opacity = '0';
          setTimeout(() => {
            if (routeOverlayMask.parentNode) {
              routeOverlayMask.parentNode.removeChild(routeOverlayMask);
            }
          }, 500);
        }

        // 等待淡出动画完成后，调用 initGameInterface 进入gal界面
        setTimeout(async () => {
          await initGameInterface();
        }, 600);
      });
    }

    // 继续按钮：打开存档界面
    document.getElementById('btn-continue')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      logWithTag('GAME', '继续按钮被点击');

      // 打开存档界面
      const saveOverlay = document.getElementById('save-overlay');
      if (saveOverlay) {
        saveOverlay.classList.remove('hidden');
        // 打开时刷新存档列表
        await renderSaveArchiveList();
      }
    });

    // ============================================
    // SillyTavern交互功能（参考简单示例）
    // ============================================

    // 检查是否在iframe中
    function checkIfInIframe() {
      return window.self !== window.top;
    }

    // 检查父窗口是否有TavernHelper
    function checkTavernHelper() {
      if (window.parent && window.parent.TavernHelper) {
        if (typeof window.parent.TavernHelper.generate === 'function') {
          return true;
        }
      }
      return false;
    }

    // ============================================
    // 日志工具函数（带分类标签和错误样式）
    // ============================================
    const errorCache = new Set(); // 错误缓存，防止重复输出

    function logWithTag(tag, message, ...args) {
      // 静默模式：不输出日志
    }

    function warnWithTag(tag, message, ...args) {
      // 静默模式：不输出警告
    }

    function errorWithTag(tag, message, error = null, ...args) {
      const errorKey = `${tag}:${message}`;
      if (errorCache.has(errorKey)) {
        return; // 已输出过，不再重复输出
      }
      errorCache.add(errorKey);

      // 使用红色样式输出错误
      console.error(`%c[ERROR][${tag}] ${message}`, 'color: red; font-weight: bold', error, ...args);

      // 如果错误有堆栈，也输出
      if (error && error.stack) {
        console.error(`%c[ERROR][${tag}] 错误堆栈:`, 'color: red; font-weight: bold', error.stack);
      }
    }

    // 清除错误缓存（可选，用于重置错误状态）
    function clearErrorCache() {
      errorCache.clear();
    }

    // 全局变量：当前正在处理的消息内容
    let currentStreamingContent = '';
    let isStreamingActive = false;

    // 设置流式消息监听器
    function setupStreamListener() {
      if (window.eventOn && typeof window.eventOn === 'function') {
        window.eventOn('js_stream_token_received_incrementally', (chunk) => {
          // 如果正在流式传输，累积内容
          if (isStreamingActive) {
            currentStreamingContent += chunk;
          }
        });
        logWithTag('INIT', '✅ 流式消息监听器已设置');
      } else {
        warnWithTag('INIT', '⚠️ 警告：无法设置流式消息监听器（eventOn不存在）');
      }
    }

    // 捕获并解析标签内容（仅解析 <imotoshinkan>...</imotoshinkan> 内内容，忽略标签外一切）
    function parseTags(content) {
      const result = {
        maintext: '',
        otherpov: '',
        branches: '',
        snapshots: '',
        variables: ''
      };

      const wrapMatch = content.match(/<imotoshinkan>([\s\S]*?)<\/imotoshinkan>/i);
      if (wrapMatch && wrapMatch[1]) {
        content = wrapMatch[1].trim();
      } else {
        content = ''; // 无外层 imotoshinkan 则忽略整段，不解析
      }

      // 捕获 maintext：原格式 + 全大写、全大写无下划线变体
      const maintextMatch = content.match(/<imotoshinkan_maintext>([\s\S]*?)<\/imotoshinkan_maintext>/);
      if (maintextMatch && maintextMatch[1].trim()) result.maintext = maintextMatch[1].trim();
      if (!result.maintext) {
        const m1 = content.match(/<IMOTOSHINKAN_MAINTEXT>([\s\S]*?)<\/IMOTOSHINKAN_MAINTEXT>/);
        if (m1 && m1[1].trim()) result.maintext = m1[1].trim();
      }
      if (!result.maintext) {
        const m2 = content.match(/<IMOTOSHINKANMAINTEXT>([\s\S]*?)<\/IMOTOSHINKANMAINTEXT>/);
        if (m2 && m2[1].trim()) result.maintext = m2[1].trim();
      }
      // 从 maintext 中拆出 otherpov：正文正常解析，otherpov 单独用于切换视角
      if (result.maintext) {
        const opMatch = result.maintext.match(/<imotoshinkan_otherpov>([\s\S]*?)<\/imotoshinkan_otherpov>/i)
          || result.maintext.match(/<IMOTOSHINKAN_OTHERPOV>([\s\S]*?)<\/IMOTOSHINKAN_OTHERPOV>/)
          || result.maintext.match(/<IMOTOSHINKANOTHERPOV>([\s\S]*?)<\/IMOTOSHINKANOTHERPOV>/);
        if (opMatch && opMatch[1].trim()) {
          result.otherpov = opMatch[1].trim();
          result.maintext = result.maintext
            .replace(/<imotoshinkan_otherpov>[\s\S]*?<\/imotoshinkan_otherpov>/gi, '')
            .replace(/<IMOTOSHINKAN_OTHERPOV>[\s\S]*?<\/IMOTOSHINKAN_OTHERPOV>/g, '')
            .replace(/<IMOTOSHINKANOTHERPOV>[\s\S]*?<\/IMOTOSHINKANOTHERPOV>/gi, '')
            .trim();
        }
      }

      // 捕获 branches：原格式 + 全大写、全大写无下划线变体
      const branchesMatch = content.match(/<imotoshinkan_branches>([\s\S]*?)<\/imotoshinkan_branches>/);
      if (branchesMatch && branchesMatch[1].trim()) result.branches = branchesMatch[1].trim();
      if (!result.branches) {
        const b1 = content.match(/<IMOTOSHINKAN_BRANCHES>([\s\S]*?)<\/IMOTOSHINKAN_BRANCHES>/);
        if (b1 && b1[1].trim()) result.branches = b1[1].trim();
      }
      if (!result.branches) {
        const b2 = content.match(/<IMOTOSHINKANBRANCHES>([\s\S]*?)<\/IMOTOSHINKANBRANCHES>/);
        if (b2 && b2[1].trim()) result.branches = b2[1].trim();
      }

      // 捕获 snapshots：原格式 + 全大写、全大写无下划线变体
      const snapshotsMatch = content.match(/<imotoshinkan_snapshots>([\s\S]*?)<\/imotoshinkan_snapshots>/);
      if (snapshotsMatch && snapshotsMatch[1].trim()) result.snapshots = snapshotsMatch[1].trim();
      if (!result.snapshots) {
        const s1 = content.match(/<IMOTOSHINKAN_SNAPSHOTS>([\s\S]*?)<\/IMOTOSHINKAN_SNAPSHOTS>/);
        if (s1 && s1[1].trim()) result.snapshots = s1[1].trim();
      }
      if (!result.snapshots) {
        const s2 = content.match(/<IMOTOSHINKANSNAPSHOTS>([\s\S]*?)<\/IMOTOSHINKANSNAPSHOTS>/);
        if (s2 && s2[1].trim()) result.snapshots = s2[1].trim();
      }

      // 从 UpdateVariable 类块内提取变量正文：优先取内层 imotoshinkan_variables（任意大小写），否则整块作为变量
      function extractVariablesFromUpdateBlock(innerText) {
        if (!innerText || !innerText.trim()) return '';
        const inner = innerText.trim();
        const nested = inner.match(/<imotoshinkan_variables>([\s\S]*?)<\/imotoshinkan_variables>/i)
          || inner.match(/<IMOTOSHINKAN_VARIABLES>([\s\S]*?)<\/IMOTOSHINKAN_VARIABLES>/)
          || inner.match(/<IMOTOSHINKANVARIABLES>([\s\S]*?)<\/IMOTOSHINKANVARIABLES>/);
        return nested ? nested[1].trim() : inner;
      }

      // 变量更新：多种标签格式，按顺序尝试，先匹配到的有效（保证捕获稳定）
      if (!result.variables) {
        const variablesMatch = content.match(/<imotoshinkan_variables>([\s\S]*?)<\/imotoshinkan_variables>/);
        if (variablesMatch && variablesMatch[1].trim()) result.variables = variablesMatch[1].trim();
      }
      if (!result.variables) {
        const updateVarMatch = content.match(/<UpdateVariable>([\s\S]*?)<\/UpdateVariable>/);
        if (updateVarMatch) {
          const extracted = extractVariablesFromUpdateBlock(updateVarMatch[1]);
          if (extracted) result.variables = extracted;
        }
      }
      if (!result.variables) {
        const bigMatch = content.match(/<IMOTOSHINKAN_VARIABLES>([\s\S]*?)<\/IMOTOSHINKAN_VARIABLES>/);
        if (bigMatch && bigMatch[1].trim()) result.variables = bigMatch[1].trim();
      }
      if (!result.variables) {
        const noUnderscoreMatch = content.match(/<IMOTOSHINKANVARIABLES>([\s\S]*?)<\/IMOTOSHINKANVARIABLES>/);
        if (noUnderscoreMatch && noUnderscoreMatch[1].trim()) result.variables = noUnderscoreMatch[1].trim();
      }
      if (!result.variables) {
        const updateBigMatch = content.match(/<UPDATEVARIABLE>([\s\S]*?)<\/UPDATEVARIABLE>/);
        if (updateBigMatch) {
          const extracted = extractVariablesFromUpdateBlock(updateBigMatch[1]);
          if (extracted) result.variables = extracted;
        }
      }
      if (!result.variables) {
        const updateUnderscoreMatch = content.match(/<UPDATE_VARIABLE>([\s\S]*?)<\/UPDATE_VARIABLE>/);
        if (updateUnderscoreMatch) {
          const extracted = extractVariablesFromUpdateBlock(updateUnderscoreMatch[1]);
          if (extracted) result.variables = extracted;
        }
      }

      return result;
    }

    // 将 branches 文本解析为选项数组：支持换行分隔 或 竖线分隔（选项1|选项2|选项3）
    function parseBranchesOptions(branchesText) {
      if (!branchesText || !String(branchesText).trim()) return [];
      const s = String(branchesText).trim();
      const parts = s.includes('|') ? s.split('|') : s.split('\n');
      return parts.map(line => line.trim()).filter(line => line.length > 0);
    }

    // 将 snapshots 竖线格式转为逗号格式（天数|星期几|小时:分钟|总结 → 天数,星期几,小时:分钟,总结），供后续 addTimeToSnapshots 等使用
    function normalizeSnapshotsText(snapshotsText) {
      if (!snapshotsText || !String(snapshotsText).trim()) return snapshotsText || '';
      const s = String(snapshotsText).trim();
      if (!s.includes('|')) return s;
      return s.split('|').map(part => part.trim()).filter(part => part.length > 0).join(',');
    }

    // 获取变量值（使用JS-Slash-Runner标准API）
    // 获取变量值（只使用 ERA）
    async function getvar(path) {
      try {
        // 移除路径中的 'stat_data.' 前缀（如果存在）
        let actualPath = path;
        if (path.startsWith('stat_data.')) {
          actualPath = path.substring('stat_data.'.length);
        }

        // 优先从最后对话层快照读取（当前运行时值就是最后对话层快照）
        const lastLayer = getLastDialogueLayer();
        if (lastLayer && lastLayer.varsSnapshot) {
          const snapshotValue = getNestedValue(lastLayer.varsSnapshot, actualPath);
          if (snapshotValue !== undefined) {
            return snapshotValue;
          }
        }

        // 如果最后对话层快照不存在，使用 ERA.currentVars（它应该就是最后对话层快照）
        let vars = ERA.currentVars || ERA.cache.vars;

        if (vars) {
          const cachedValue = getNestedValue(vars, actualPath);
          if (cachedValue !== undefined) {
            return cachedValue;
          }
        }

        // 缓存不存在或值未找到，尝试从 ERA 查询（使用缓存机制）
        if (ERA.initialized) {
          try {
            vars = await ERA.getCurrentVars();
            if (vars) {
              const eraValue = getNestedValue(vars, actualPath);
              if (eraValue !== undefined) {
                return eraValue;
              }
            }
          } catch (e) {
            // ERA 查询失败，使用默认值
          }
        }

        // 返回默认值
        return getNestedValue(ERA.defaultVars, actualPath);
      } catch (e) {
        return getNestedValue(ERA.defaultVars, actualPath);
      }
    }

    // 从你吸取魔力次数 = 与你口交次数+与你足交次数+与你接吻次数+被你颜射次数+与你乳交次数+与你性交次数+与你肛交次数
    const ABSORB_COUNT_SOURCE_PATHS = [
      '托莉娜.Hstate.表.头部.与你口交次数',
      '托莉娜.Hstate.表.头部.与你足交次数',
      '托莉娜.Hstate.表.头部.与你接吻次数',
      '托莉娜.Hstate.表.头部.被你颜射次数',
      '托莉娜.Hstate.表.胸部.与你乳交次数',
      '托莉娜.Hstate.表.阴部.与你性交次数',
      '托莉娜.Hstate.表.阴部.与你肛交次数',
      '托莉娜.Hstate.表.总表.因为其他原因吸取你魔力次数'
    ];
    function recalcAbsorbCountFromSeven(snapshot) {
      if (!snapshot) return 0;
      let sum = 0;
      ABSORB_COUNT_SOURCE_PATHS.forEach(p => { sum += (parseFloat(getNestedValue(snapshot, p)) || 0); });
      setNestedValue(snapshot, '托莉娜.Hstate.表.总表.从你吸取魔力次数', sum);
      console.log('[VAR] 自动计算：从你吸取魔力次数 = 口交+足交+接吻+颜射+乳交+性交+肛交+因为其他原因吸取你魔力次数 =', sum);
      return sum;
    }

    // 从你吸取魔力总量 = 接吻获得的魔力量 + 乳交吸取你魔力总量 + 小穴吸取你的魔力总量 + 屁穴吸取你的魔力总量 + 因为其他原因吸取你魔力
    const ABSORB_TOTAL_SOURCE_PATHS = [
      '托莉娜.Hstate.表.头部.与你接吻获得的魔力量',
      '托莉娜.Hstate.表.胸部.乳交吸取你魔力总量',
      '托莉娜.Hstate.表.阴部.小穴吸取你的魔力总量',
      '托莉娜.Hstate.表.阴部.屁穴吸取你的魔力总量',
      '托莉娜.Hstate.表.总表.因为其他原因吸取你魔力'
    ];
    function recalcAbsorbTotalFromSources(snapshot) {
      if (!snapshot) return 0;
      let sum = 0;
      ABSORB_TOTAL_SOURCE_PATHS.forEach(p => { sum += (parseFloat(getNestedValue(snapshot, p)) || 0); });
      setNestedValue(snapshot, '托莉娜.Hstate.表.总表.从你吸取魔力总量', sum);
      console.log('[VAR] 自动计算：从你吸取魔力总量 = 接吻魔力量+乳交+小穴+屁穴+因为其他原因吸取你魔力 =', sum);
      return sum;
    }

    // 与你高潮的次数 = 因你小穴高潮次数 + 因你屁穴高潮次数 + 因为你胸部高潮次数 + 因为其他原因被你玩弄至高潮
    const ORGASM_COUNT_SOURCE_PATHS = [
      '托莉娜.Hstate.表.阴部.因你小穴高潮次数',
      '托莉娜.Hstate.表.阴部.因你屁穴高潮次数',
      '托莉娜.Hstate.表.胸部.因为你胸部高潮次数',
      '托莉娜.Hstate.表.总表.因为其他原因被你玩弄至高潮'
    ];
    function recalcOrgasmCountFromSources(snapshot) {
      if (!snapshot) return 0;
      let sum = 0;
      ORGASM_COUNT_SOURCE_PATHS.forEach(p => { sum += (parseFloat(getNestedValue(snapshot, p)) || 0); });
      setNestedValue(snapshot, '托莉娜.Hstate.表.总表.与你高潮的次数', sum);
      console.log('[VAR] 自动计算：与你高潮的次数 = 因你小穴高潮+因你屁穴高潮+因为你胸部高潮+因为其他原因被你玩弄至高潮 =', sum);
      return sum;
    }

    // 设置变量值（只使用 ERA）
    async function setvar(path, value) {
      try {
        // 移除路径中的 'stat_data.' 前缀（如果存在）
        let actualPath = path;
        if (path.startsWith('stat_data.')) {
          actualPath = path.substring('stat_data.'.length);
        }

        // 使用 ERA 更新变量
        ERA.updateByPath(actualPath, value);

        // 获取或创建最后对话层，确保 varsSnapshot 存在
        const lastLayer = getLastDialogueLayer();
        if (!lastLayer) {
          // 如果没有对话层，初始化 ERA.currentVars
          if (!ERA.currentVars) {
            ERA.currentVars = JSON.parse(JSON.stringify(ERA.defaultVars));
          }
          if (!ERA.cache.vars) {
            ERA.cache.vars = JSON.parse(JSON.stringify(ERA.defaultVars));
          }
          // 更新缓存
          setNestedValue(ERA.currentVars, actualPath, value);
          setNestedValue(ERA.cache.vars, actualPath, value);

          // 自动计算：从你吸取魔力次数 = 口交+足交+接吻+颜射+乳交+性交+肛交（任一来源变更时重算）
          if (ABSORB_COUNT_SOURCE_PATHS.includes(actualPath)) {
            recalcAbsorbCountFromSeven(ERA.currentVars);
            ERA.cache.vars = ERA.currentVars;
          }
          // 自动计算：从你吸取魔力总量 = 接吻魔力量+乳交+小穴+屁穴（任一来源变更时重算）
          if (ABSORB_TOTAL_SOURCE_PATHS.includes(actualPath)) {
            recalcAbsorbTotalFromSources(ERA.currentVars);
            ERA.cache.vars = ERA.currentVars;
          }
          // 自动计算：与你高潮的次数 = 小穴+屁穴+胸部+其他原因（任一来源变更时重算）
          if (ORGASM_COUNT_SOURCE_PATHS.includes(actualPath)) {
            recalcOrgasmCountFromSources(ERA.currentVars);
            ERA.cache.vars = ERA.currentVars;
          }
          ERA.cache.timestamp = Date.now();
          return true;
        }

        // 如果最后对话层没有 varsSnapshot，从 ERA.currentVars 或默认值创建
        if (!lastLayer.varsSnapshot) {
          lastLayer.varsSnapshot = ERA.currentVars ? JSON.parse(JSON.stringify(ERA.currentVars)) : JSON.parse(JSON.stringify(ERA.defaultVars));
        }

        // 获取当前变量快照（用于检查当前值）
        const varsSnapshot = lastLayer.varsSnapshot;
        const numValue = parseFloat(value) || 0;

        // 特殊处理：性欲值溢出到堕落值
        if (actualPath === '托莉娜.基础.性欲值') {
          // 限制性欲值上限为100
          if (numValue > 100) {
            const overflow = numValue - 100;
            const corruptionIncrease = Math.floor(overflow * 0.5); // 向下取整

            // 性欲值限制为100
            value = 100;

            // 获取当前堕落值
            let currentCorruption = getNestedValue(varsSnapshot, '托莉娜.基础.堕落值');
            currentCorruption = parseFloat(currentCorruption) || 0;

            // 增加堕落值（但不超过100）
            const newCorruption = Math.min(100, currentCorruption + corruptionIncrease);

            console.log('[VAR] 性欲值溢出:', numValue, '-> 100, 堕落值增加:', corruptionIncrease, '->', newCorruption);

            // 先更新堕落值（如果达到100，会触发堕落阶段增加）
            await setvar('托莉娜.基础.堕落值', newCorruption);
          } else {
            // 如果性欲值不超过100，限制在0-100之间
            value = Math.max(0, Math.min(100, numValue));
          }
        }

        // 特殊处理：堕落值达到100时，清空一半的性欲值和全部堕落值，增加1堕落阶段
        if (actualPath === '托莉娜.基础.堕落值') {
          // 限制堕落值上限为100
          const clampedValue = Math.max(0, Math.min(100, numValue));

          if (clampedValue >= 100) {
            // 获取当前性欲值
            let currentLust = getNestedValue(varsSnapshot, '托莉娜.基础.性欲值');
            currentLust = parseFloat(currentLust) || 0;

            // 获取当前堕落阶段
            let currentStage = getNestedValue(varsSnapshot, '托莉娜.基础.堕落阶段');
            currentStage = parseInt(currentStage, 10) || 1;

            // 清空一半的性欲值和全部堕落值
            const newLust = Math.floor(currentLust / 2);
            const newCorruption = 0; // 全部清空堕落值

            // 增加1堕落阶段（但不超过4）
            const newStage = Math.min(4, currentStage + 1);

            console.log('[VAR] 堕落值达到100，触发阶段提升:', {
              原性欲值: currentLust,
              新性欲值: newLust,
              原堕落值: 100,
              新堕落值: newCorruption,
              原阶段: currentStage,
              新阶段: newStage
            });

            // 先更新性欲值
            await setvar('托莉娜.基础.性欲值', newLust);

            // 更新堕落阶段
            await setvar('托莉娜.基础.堕落阶段', newStage);

            // 最后更新堕落值（设置为0）
            value = newCorruption;
          } else {
            // 如果堕落值不超过100，限制在0-100之间
            value = clampedValue;
          }
        }

        // 更新最后对话层的变量快照（这是当前运行时值的来源）
        setNestedValue(lastLayer.varsSnapshot, actualPath, value);

        // 自动计算：从你吸取魔力次数 = 口交+足交+接吻+颜射+乳交+性交+肛交（任一来源变更时重算）
        if (ABSORB_COUNT_SOURCE_PATHS.includes(actualPath)) {
          recalcAbsorbCountFromSeven(lastLayer.varsSnapshot);
        }
        // 自动计算：从你吸取魔力总量 = 接吻魔力量+乳交+小穴+屁穴（任一来源变更时重算）
        if (ABSORB_TOTAL_SOURCE_PATHS.includes(actualPath)) {
          recalcAbsorbTotalFromSources(lastLayer.varsSnapshot);
        }
        // 自动计算：与你高潮的次数 = 小穴+屁穴+胸部+其他原因（任一来源变更时重算）
        if (ORGASM_COUNT_SOURCE_PATHS.includes(actualPath)) {
          recalcOrgasmCountFromSources(lastLayer.varsSnapshot);
        }
        // 同步更新 ERA.currentVars 和 cache.vars，使其与最后对话层快照保持一致
        // 让 ERA.currentVars 直接引用最后对话层的快照，避免多套平行值
        ERA.currentVars = lastLayer.varsSnapshot;
        ERA.cache.vars = lastLayer.varsSnapshot;
        ERA.cache.timestamp = Date.now();

        console.log('[VAR] 已更新变量（当前运行时值 = 最后对话层快照）:', actualPath, '=', value);

        // 同步到 ST 聊天变量，供 prompt 中 {{get_chat_variable::stat_data.xxx}} 使用（防抖）
        syncVariablesToSTDebounced();

        // 刷新相关界面元素
        refreshUIByVariablePath(actualPath).catch(e => {
          console.warn('[VAR] 刷新界面元素失败:', e);
        });

        return true;
      } catch (e) {
        errorWithTag('VAR', '设置变量失败', e);
        return false;
      }
    }

    // 获取当前变量对象（用于同步到 SillyTavern 聊天变量，供 prompt 中 {{get_chat_variable::stat_data.xxx}} 使用）
    function getCurrentVarsForSync() {
      const lastLayer = getLastDialogueLayer();
      if (lastLayer && lastLayer.varsSnapshot) {
        return JSON.parse(JSON.stringify(lastLayer.varsSnapshot));
      }
      if (ERA.currentVars) {
        return JSON.parse(JSON.stringify(ERA.currentVars));
      }
      if (ERA.cache && ERA.cache.vars) {
        return JSON.parse(JSON.stringify(ERA.cache.vars));
      }
      return ERA.defaultVars ? JSON.parse(JSON.stringify(ERA.defaultVars)) : {};
    }

    // 将当前前端变量同步到 ST 聊天变量（与 char_card_1 一样，让 AI 在下次生成时能读到）
    let _syncVariablesToSTTimer = null;
    async function syncVariablesToST() {
      try {
        if (typeof window.insertOrAssignVariables !== 'function') {
          return;
        }
        const statData = getCurrentVarsForSync();
        await window.insertOrAssignVariables({ stat_data: statData }, { type: 'chat' });
        console.log('[VAR] 已同步变量到 ST 聊天变量（prompt 中可用 {{get_chat_variable::stat_data.xxx}}）');
      } catch (e) {
        console.warn('[VAR] 同步变量到 ST 失败', e);
      }
    }

    // 防抖：避免 setvar 连续调用时频繁同步
    function syncVariablesToSTDebounced() {
      if (_syncVariablesToSTTimer) clearTimeout(_syncVariablesToSTTimer);
      _syncVariablesToSTTimer = setTimeout(() => {
        _syncVariablesToSTTimer = null;
        syncVariablesToST();
      }, 300);
    }

    // 更新变量（增量更新，只使用 ERA）
    async function updatevar(path, increment) {
      try {
        // 移除路径中的 'stat_data.' 前缀（如果存在）
        let actualPath = path;
        if (path.startsWith('stat_data.')) {
          actualPath = path.substring('stat_data.'.length);
        }

        // 使用 ERA（支持 += 运算符）
        ERA.updateByPath(actualPath, increment, '+=');

        // 获取或创建最后对话层，确保 varsSnapshot 存在
        const lastLayer = getLastDialogueLayer();
        if (!lastLayer) {
          // 如果没有对话层，无法更新快照
          return true;
        }

        // 如果最后对话层没有 varsSnapshot，从 ERA.currentVars 或默认值创建
        if (!lastLayer.varsSnapshot) {
          lastLayer.varsSnapshot = ERA.currentVars ? JSON.parse(JSON.stringify(ERA.currentVars)) : JSON.parse(JSON.stringify(ERA.defaultVars));
        }

        // 获取当前值并计算新值
        const currentValue = getNestedValue(lastLayer.varsSnapshot, actualPath);
        let newValue = (parseFloat(currentValue) || 0) + parseFloat(increment);

        // 特殊处理：性欲值溢出到堕落值
        if (actualPath === '托莉娜.基础.性欲值') {
          // 如果性欲值超过100，将超出部分*0.5（向下取整）加到堕落值
          if (newValue > 100) {
            const overflow = newValue - 100;
            const corruptionIncrease = Math.floor(overflow * 0.5); // 向下取整

            // 性欲值限制为100
            newValue = 100;

            // 获取当前堕落值
            let currentCorruption = getNestedValue(lastLayer.varsSnapshot, '托莉娜.基础.堕落值');
            currentCorruption = parseFloat(currentCorruption) || 0;

            // 增加堕落值（但不超过100）
            const newCorruption = Math.min(100, currentCorruption + corruptionIncrease);

            console.log('[VAR] 性欲值溢出（增量）:', currentValue, '+', increment, '-> 100, 堕落值增加:', corruptionIncrease, '->', newCorruption);

            // 先更新堕落值（如果达到100，会触发堕落阶段增加）
            await setvar('托莉娜.基础.堕落值', newCorruption);
          } else {
            // 如果性欲值不超过100，限制在0-100之间
            newValue = Math.max(0, Math.min(100, newValue));
          }
        }

        // 特殊处理：堕落值达到100时，清空一半的性欲值和全部堕落值，增加1堕落阶段
        if (actualPath === '托莉娜.基础.堕落值') {
          // 限制堕落值上限为100
          const clampedValue = Math.max(0, Math.min(100, newValue));

          if (clampedValue >= 100) {
            // 获取当前性欲值
            let currentLust = getNestedValue(lastLayer.varsSnapshot, '托莉娜.基础.性欲值');
            currentLust = parseFloat(currentLust) || 0;

            // 获取当前堕落阶段
            let currentStage = getNestedValue(lastLayer.varsSnapshot, '托莉娜.基础.堕落阶段');
            currentStage = parseInt(currentStage, 10) || 1;

            // 清空一半的性欲值和全部堕落值
            const newLust = Math.floor(currentLust / 2);
            const newCorruption = 0; // 全部清空堕落值

            // 增加1堕落阶段（但不超过4）
            const newStage = Math.min(4, currentStage + 1);

            console.log('[VAR] 堕落值达到100（增量），触发阶段提升:', {
              原性欲值: currentLust,
              新性欲值: newLust,
              原堕落值: 100,
              新堕落值: newCorruption,
              原阶段: currentStage,
              新阶段: newStage
            });

            // 先更新性欲值
            await setvar('托莉娜.基础.性欲值', newLust);

            // 更新堕落阶段
            await setvar('托莉娜.基础.堕落阶段', newStage);

            // 最后更新堕落值（设置为0）
            newValue = newCorruption;
          } else {
            // 如果堕落值不超过100，限制在0-100之间
            newValue = clampedValue;
          }
        }

        // 更新最后对话层的变量快照（这是当前运行时值的来源）
        setNestedValue(lastLayer.varsSnapshot, actualPath, newValue);

        // 自动计算：从你吸取魔力次数 = 口交+足交+接吻+颜射+乳交+性交+肛交（任一来源变更时重算）
        if (ABSORB_COUNT_SOURCE_PATHS.includes(actualPath)) {
          recalcAbsorbCountFromSeven(lastLayer.varsSnapshot);
        }
        // 自动计算：从你吸取魔力总量 = 接吻魔力量+乳交+小穴+屁穴（任一来源变更时重算）
        if (ABSORB_TOTAL_SOURCE_PATHS.includes(actualPath)) {
          recalcAbsorbTotalFromSources(lastLayer.varsSnapshot);
        }
        // 自动计算：与你高潮的次数 = 小穴+屁穴+胸部+其他原因（任一来源变更时重算）
        if (ORGASM_COUNT_SOURCE_PATHS.includes(actualPath)) {
          recalcOrgasmCountFromSources(lastLayer.varsSnapshot);
        }
        // 同步更新 ERA.currentVars 和 cache.vars，使其与最后对话层快照保持一致
        ERA.currentVars = lastLayer.varsSnapshot;
        ERA.cache.vars = lastLayer.varsSnapshot;
        ERA.cache.timestamp = Date.now();

        // 同步到 ST 聊天变量（防抖）
        syncVariablesToSTDebounced();

        console.log('[VAR] 已更新变量（增量，当前运行时值 = 最后对话层快照）:', actualPath, '=', currentValue, '+', increment, '=', newValue);

        // 刷新相关界面元素
        refreshUIByVariablePath(actualPath).catch(e => {
          console.warn('[VAR] 刷新界面元素失败:', e);
        });

        return true;
      } catch (e) {
        errorWithTag('VAR', '更新变量失败', e);
        return false;
      }
    }

    // ==================== 根据变量路径刷新相关界面元素 ====================
    // 检测并控制 UID 状态（根据堕落阶段和服装）
    async function checkAndControlUIDs() {
      try {
        // 获取当前堕落阶段和服装
        const corruptionStage = await getvar('stat_data.托莉娜.基础.堕落阶段');
        const outfit = await getvar('stat_data.托莉娜.基础.服装');

        const stage = parseInt(corruptionStage, 10) || 1;
        const outfitValue = outfit || '常服';

        // 检查是否有可用的世界书 API
        if (typeof getCurrentCharPrimaryLorebook !== 'function' || typeof setLorebookEntries !== 'function') {
          console.warn('[UID] 世界书 API 不可用，尝试使用 slash command');
          // 回退到 slash command 方式
          const executeSlash = async (command) => {
            if (typeof triggerSlash === 'function') {
              try {
                await triggerSlash(command);
                console.log('[UID] 执行命令:', command);
              } catch (e) {
                console.warn('[UID] 执行命令失败:', command, e);
              }
            } else {
              console.warn('[UID] triggerSlash 函数不可用，无法执行:', command);
            }
          };

          // 使用 slash command 方式
          if (stage === 1 || stage === 2) {
            await executeSlash('/setpromptentry identifier=3 on');
            await executeSlash('/setpromptentry identifier=4 off');
          } else if (stage === 3 || stage === 4) {
            await executeSlash('/setpromptentry identifier=3 off');
            await executeSlash('/setpromptentry identifier=4 on');
          }

          const outfitUIDs = [8, 10, 9, 18, 17, 2];
          let targetUID = null;
          if (outfitValue === '常服') targetUID = 8;
          else if (outfitValue === '暴露常服') targetUID = 10;
          else if (outfitValue === '魅魔常服') targetUID = 9;
          else if (outfitValue === '魔王服') targetUID = 18;
          else if (outfitValue === '浴巾') targetUID = 17;
          else if (outfitValue === '女仆装') targetUID = 2;

          for (const uid of outfitUIDs) {
            if (uid === targetUID) {
              await executeSlash(`/setpromptentry identifier=${uid} on`);
            } else {
              await executeSlash(`/setpromptentry identifier=${uid} off`);
            }
          }

          const stageUIDs = [12, 13, 14, 15];
          const targetStageUID = stage >= 1 && stage <= 4 ? 11 + stage : 12;
          for (const uid of stageUIDs) {
            if (uid === targetStageUID) {
              await executeSlash(`/setpromptentry identifier=${uid} on`);
            } else {
              await executeSlash(`/setpromptentry identifier=${uid} off`);
            }
          }
          // 纯爱模式：启用 UID 33 世界书；非纯爱则关闭
          if (isLoveRouteStart) {
            await executeSlash('/setpromptentry identifier=33 on');
          } else {
            await executeSlash('/setpromptentry identifier=33 off');
          }
          console.log('[UID] 已根据堕落阶段', stage, '和服装', outfitValue, (isLoveRouteStart ? '纯爱模式 UID33 开启' : ''), '更新 UID 状态（使用 slash command）');
          return;
        }

        // 使用世界书 API 直接操作
        const lorebook = getCurrentCharPrimaryLorebook();
        if (!lorebook) {
          console.warn('[UID] 无法获取当前角色的世界书');
          return;
        }

        // 获取所有条目
        const entries = await getLorebookEntries(lorebook);

        // 需要更新的条目列表
        const updates = [];

        // 1. 根据堕落阶段控制 UID3 和 UID4
        const entry3 = entries.find(e => e.uid === 3);
        const entry4 = entries.find(e => e.uid === 4);
        if (stage === 1 || stage === 2) {
          if (entry3 && !entry3.enabled) updates.push({ uid: 3, enabled: true });
          if (entry4 && entry4.enabled) updates.push({ uid: 4, enabled: false });
        } else if (stage === 3 || stage === 4) {
          if (entry3 && entry3.enabled) updates.push({ uid: 3, enabled: false });
          if (entry4 && !entry4.enabled) updates.push({ uid: 4, enabled: true });
        }

        // 2. 根据服装控制服装相关 UID（8, 10, 9, 18, 17, 2）
        const outfitUIDs = [8, 10, 9, 18, 17, 2];
        let targetUID = null;
        if (outfitValue === '常服') targetUID = 8;
        else if (outfitValue === '暴露常服') targetUID = 10;
        else if (outfitValue === '魅魔常服') targetUID = 9;
        else if (outfitValue === '魔王服') targetUID = 18;
        else if (outfitValue === '浴巾') targetUID = 17;
        else if (outfitValue === '女仆装') targetUID = 2;

        for (const uid of outfitUIDs) {
          const entry = entries.find(e => e.uid === uid);
          if (entry) {
            const shouldEnable = uid === targetUID;
            if (entry.enabled !== shouldEnable) {
              updates.push({ uid: uid, enabled: shouldEnable });
            }
          }
        }

        // 3. 根据堕落阶段控制人设阶段 UID（12, 13, 14, 15）
        const stageUIDs = [12, 13, 14, 15];
        const targetStageUID = stage >= 1 && stage <= 4 ? 11 + stage : 12;
        for (const uid of stageUIDs) {
          const entry = entries.find(e => e.uid === uid);
          if (entry) {
            const shouldEnable = uid === targetStageUID;
            if (entry.enabled !== shouldEnable) {
              updates.push({ uid: uid, enabled: shouldEnable });
            }
          }
        }
        // 4. 纯爱模式：启用 UID 33 世界书；非纯爱则关闭
        const entry33 = entries.find(e => e.uid === 33);
        if (entry33 && entry33.enabled !== isLoveRouteStart) {
          updates.push({ uid: 33, enabled: isLoveRouteStart });
        }

        // 执行更新
        if (updates.length > 0) {
          await setLorebookEntries(lorebook, updates);
          console.log('[UID] 已根据堕落阶段', stage, '和服装', outfitValue, '更新', updates.length, '个世界书条目');
        } else {
          console.log('[UID] 所有世界书条目状态已正确，无需更新');
        }
      } catch (e) {
        console.error('[UID] 检测和控制 UID 失败:', e);
      }
    }

    async function refreshUIByVariablePath(path) {
      try {
        console.log('[刷新] 根据变量路径刷新界面:', path);

        // 在刷新界面之前检测并控制 UID
        await checkAndControlUIDs();

        // 根据变量路径判断需要刷新哪些界面元素
        if (path === '托莉娜.基础.堕落阶段') {
          // 刷新 gal 界面立绘和菜单界面立绘
          console.log('[刷新] 刷新堕落阶段相关界面...');

          // 1. 刷新 gal 界面立绘（主游戏界面）
          const lastLayer = getLastDialogueLayer();
          if (lastLayer && lastLayer.maintext) {
            // 解析最后对话层的对话，获取最后一个立绘标签
            const dialogues = parseTolinaDialogues(lastLayer.maintext);
            if (dialogues.length > 0) {
              // 使用最后一个对话的立绘信息重新渲染
              const lastDialogue = dialogues[dialogues.length - 1];
              const layers = await buildTolinaSpriteLayers(lastDialogue);
              if (layers) {
                renderTolinaSprite(layers);
                console.log('[刷新] ✅ gal 界面立绘已刷新');
              }
            }
          }

          // 2. 刷新菜单界面立绘（如果菜单已打开）
          const menuOverlay = document.getElementById('game-menu-overlay');
          if (menuOverlay && menuOverlay.classList.contains('show')) {
            await updateMenuTorinaSprite();
            console.log('[刷新] ✅ 菜单界面立绘已刷新');
          }

          // 3. 刷新Hstatus表立绘和文字（如果Hstatus表界面已打开）
          const hstatusOverlay = document.getElementById('hstatus-table-overlay');
          if (hstatusOverlay && hstatusOverlay.classList.contains('show')) {
            await updateHstatusSprite();
            await updateHstatusText();
            console.log('[刷新] ✅ Hstatus表立绘和文字已刷新');
          }
        } else if (path === '托莉娜.基础.堕落值') {
          // 刷新堕落值变量条
          console.log('[刷新] 刷新堕落值相关界面...');
          const menuOverlay = document.getElementById('game-menu-overlay');
          if (menuOverlay && menuOverlay.classList.contains('show')) {
            await updateCorruptionValueBar();
            console.log('[刷新] ✅ 堕落值变量条已刷新');
          }
          // 更新堕落条位置
          updateCorruptionBarPosition();
          console.log('[刷新] ✅ 堕落条位置已刷新');
        } else if (path === '托莉娜.基础.性欲值') {
          // 刷新性欲值条
          console.log('[刷新] 刷新性欲值相关界面...');
          const menuOverlay = document.getElementById('game-menu-overlay');
          if (menuOverlay && menuOverlay.classList.contains('show')) {
            await updateLustValueBar();
            console.log('[刷新] ✅ 性欲值条已刷新');
          }
        } else if (path && path.startsWith('托莉娜.Hstate.表.精液状态')) {
          // 刷新 Hstatus 精液叠加层（仅当 Hstatus 已打开）
          const hstatusOverlay = document.getElementById('hstatus-table-overlay');
          if (hstatusOverlay && hstatusOverlay.classList.contains('show')) {
            const lastLayer = getLastDialogueLayer();
            const snap = (lastLayer && lastLayer.varsSnapshot) ? lastLayer.varsSnapshot : ERA.currentVars;
            updateHstatusCumOverlays(snap);
            console.log('[刷新] ✅ Hstatus 精液叠加层已刷新');
          }
        } else if (path === '托莉娜.Hstate.表.阴部.子宫内你的精液量') {
          // 刷新子宫精液弹窗（仅当 Hstatus 已打开且在阴部界面）
          const hstatusOverlay = document.getElementById('hstatus-table-overlay');
          if (hstatusOverlay && hstatusOverlay.classList.contains('show') && hstatusViewMode === 'crotch') {
            const lastLayer = getLastDialogueLayer();
            const snap = (lastLayer && lastLayer.varsSnapshot) ? lastLayer.varsSnapshot : ERA.currentVars;
            updateWombPopup(snap);
            console.log('[刷新] ✅ 子宫精液弹窗已刷新');
          }
        } else if (path && path.startsWith('托莉娜.Hstate.表.足部')) {
          // 刷新阴部界面右侧足部四行（仅当 Hstatus 已打开且在阴部界面）
          const hstatusOverlay = document.getElementById('hstatus-table-overlay');
          if (hstatusOverlay && hstatusOverlay.classList.contains('show') && hstatusViewMode === 'crotch') {
            await updateHstatusText();
            console.log('[刷新] ✅ Hstatus 足部右侧文字已刷新');
          }
        } else if (path === '托莉娜.基础.服装') {
          // 刷新 gal 界面立绘、菜单界面立绘和Hstatus表立绘
          console.log('[刷新] 刷新服装相关界面...');

          // 1. 刷新 gal 界面立绘（主游戏界面）
          const lastLayer = getLastDialogueLayer();
          if (lastLayer && lastLayer.maintext) {
            // 解析最后对话层的对话，获取最后一个立绘标签
            const dialogues = parseTolinaDialogues(lastLayer.maintext);
            if (dialogues.length > 0) {
              // 使用最后一个对话的立绘信息重新渲染
              const lastDialogue = dialogues[dialogues.length - 1];
              const layers = await buildTolinaSpriteLayers(lastDialogue);
              if (layers) {
                renderTolinaSprite(layers);
                console.log('[刷新] ✅ gal 界面立绘已刷新');
              }
            }
          }

          // 2. 刷新菜单界面立绘（如果菜单已打开）
          const menuOverlay = document.getElementById('game-menu-overlay');
          if (menuOverlay && menuOverlay.classList.contains('show')) {
            await updateMenuTorinaSprite();
            console.log('[刷新] ✅ 菜单界面立绘已刷新');
          }

          // 3. 刷新Hstatus表立绘和文字（如果Hstatus表界面已打开）
          const hstatusOverlay = document.getElementById('hstatus-table-overlay');
          if (hstatusOverlay && hstatusOverlay.classList.contains('show')) {
            await updateHstatusSprite();
            await updateHstatusText();
            console.log('[刷新] ✅ Hstatus表立绘和文字已刷新');
          }
        } else if (path.startsWith('系统.时间.') || path === '系统.天气') {
          // 刷新天气系统
          console.log('[刷新] 刷新时间/天气相关界面...');
          await updateTimeWeatherSystem();
          console.log('[刷新] ✅ 天气系统已刷新');
        } else if (path === '系统.体力.当前体力值') {
          // 刷新体力条
          console.log('[刷新] 刷新体力相关界面...');
          await updateStaminaBar();
          console.log('[刷新] ✅ 体力条已刷新');
        }

        console.log('[刷新] 界面刷新完成');
      } catch (e) {
        console.error('[刷新] ❌ 刷新过程出错:', e);
      }
    }

    // ==================== 控制台测试变量接口 ====================
    // 在浏览器控制台中使用：_.set('路径', 值), _.add('路径', 增量), _.help()
    window._ = {
      /**
       * 获取变量值（无需await，直接调用即可）
       * @param {string} path - 变量路径，例如 '托莉娜.基础.堕落值' 或 '系统.时间.当前时间'
       * @returns {Promise<any>} 变量值
       * @example
       * _.get('托莉娜.基础.堕落值')
       * _.get('系统.时间.当前时间')
       */
      get(path) {
        const promise = (async () => {
          try {
            const value = await getvar(path);
            console.log(`[_] ${path} =`, value);
            return value;
          } catch (e) {
            console.error(`[_] 获取失败: ${path}`, e);
            return undefined;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 设置变量值（无需await，直接调用即可）
       * @param {string} path - 变量路径
       * @param {any} value - 要设置的值
       * @returns {Promise<boolean>} 是否成功
       * @example
       * _.set('托莉娜.基础.堕落值', 50)
       * _.set('托莉娜.基础.堕落阶段', 2)
       * _.set('系统.时间.当前时间', '晚')
       */
      set(path, value) {
        const promise = (async () => {
          try {
            const success = await setvar(path, value);
            if (success) {
              console.log(`[_] ✅ 已设置: ${path} =`, value);
            } else {
              console.warn(`[_] ⚠️ 设置失败: ${path}`);
            }
            return success;
          } catch (e) {
            console.error(`[_] ❌ 设置失败: ${path}`, e);
            return false;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 增加变量值（允许负数，负数表示减少，无需await，直接调用即可）
       * @param {string} path - 变量路径
       * @param {number} amount - 增加的值（正数增加，负数减少）
       * @returns {Promise<boolean>} 是否成功
       * @example
       * _.add('托莉娜.基础.堕落值', 10)   // 增加10
       * _.add('托莉娜.基础.堕落值', -5)  // 减少5
       * _.add('系统.体力.当前体力值', -20) // 减少20体力
       */
      add(path, amount) {
        const promise = (async () => {
          try {
            const currentValue = await getvar(path);
            if (currentValue === undefined || currentValue === null) {
              console.warn(`[_] ⚠️ 变量不存在，无法更新: ${path}`);
              return false;
            }

            const newValue = (parseFloat(currentValue) || 0) + parseFloat(amount);
            const success = await setvar(path, newValue);
            if (success) {
              console.log(`[_] ✅ 已更新: ${path} = ${currentValue} ${amount >= 0 ? '+' : ''}${amount} = ${newValue}`);
            }
            return success;
          } catch (e) {
            console.error(`[_] ❌ 更新失败: ${path}`, e);
            return false;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 批量设置变量（无需await，直接调用即可）
       * @param {Object} vars - 变量对象，键为路径，值为变量值
       * @returns {Promise<boolean>} 是否成功
       * @example
       * _.batch({
       *   '托莉娜.基础.堕落值': 50,
       *   '托莉娜.基础.堕落阶段': 2,
       *   '系统.时间.当前时间': '晚'
       * })
       */
      batch(vars) {
        const promise = (async () => {
          try {
            if (!vars || typeof vars !== 'object') {
              console.error('[_] ❌ batch() 需要传入一个对象');
              return false;
            }

            const results = await Promise.all(
              Object.entries(vars).map(([path, value]) => this.set(path, value))
            );

            const successCount = results.filter(r => r).length;
            console.log(`[_] ✅ 批量设置完成: ${successCount}/${Object.keys(vars).length} 成功`);
            return successCount === Object.keys(vars).length;
          } catch (e) {
            console.error('[_] ❌ 批量设置失败', e);
            return false;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 显示所有变量（用于调试，无需await，直接调用即可）
       * @returns {Promise<Object>} 所有变量对象
       * @example
       * _.showAll()
       */
      showAll() {
        const promise = (async () => {
          try {
            const vars = ERA.currentVars || ERA.cache.vars || ERA.defaultVars;
            console.log('[_] 📋 所有变量:', vars);
            return vars;
          } catch (e) {
            console.error('[_] ❌ 获取所有变量失败', e);
            return null;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 显示所有变量的键和值（格式化输出，无需await，直接调用即可）
       * @returns {Promise<Object>} 所有变量对象
       * @example
       * _.show()
       */
      show() {
        const promise = (async () => {
          try {
            const vars = ERA.currentVars || ERA.cache.vars || ERA.defaultVars;

            // 递归函数，将嵌套对象转换为扁平化的键值对
            const flattenObject = (obj, prefix = '') => {
              const result = {};
              for (const key in obj) {
                if (Object.prototype.hasOwnProperty.call(obj, key)) {
                  const newKey = prefix ? `${prefix}.${key}` : key;
                  if (obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                    // 递归处理嵌套对象
                    Object.assign(result, flattenObject(obj[key], newKey));
                  } else {
                    // 叶子节点，直接添加
                    result[newKey] = obj[key];
                  }
                }
              }
              return result;
            };

            const flattened = flattenObject(vars);

            console.group('[_] 📋 所有变量（键值对）');
            for (const [key, value] of Object.entries(flattened)) {
              console.log(`  ${key}:`, value);
            }
            console.groupEnd();

            return vars;
          } catch (e) {
            console.error('[_] ❌ 获取所有变量失败', e);
            return null;
          }
        })();
        // 自动处理 Promise，无需 await
        promise.catch(() => {});
        return promise;
      },

      /**
       * 显示帮助信息
       */
      help() {
        console.log(`
╔══════════════════════════════════════════════════════════════╗
║              控制台测试变量接口 - 使用说明                    ║
╚══════════════════════════════════════════════════════════════╝

📖 基本用法：

1️⃣  设置变量值：
   _.set('托莉娜.基础.堕落阶段', 2)
   _.set('托莉娜.基础.堕落值', 50)
   _.set('系统.时间.当前时间', '晚')
   _.set('托莉娜.基础.性欲值', 30)

2️⃣  增加/减少变量值（允许负数）：
   _.add('托莉娜.基础.堕落值', 10)   // 增加10
   _.add('托莉娜.基础.堕落值', -5)   // 减少5
   _.add('系统.体力.当前体力值', -20) // 减少20体力

3️⃣  获取变量值：
   _.get('托莉娜.基础.堕落值')
   _.get('系统.时间.当前时间')
   _.get('系统.体力.当前体力值')

4️⃣  批量设置变量：
   _.batch({
     '托莉娜.基础.堕落值': 50,
     '托莉娜.基础.堕落阶段': 2,
     '系统.时间.当前时间': '晚',
     '系统.体力.当前体力值': 80
   })

5️⃣  显示所有变量（原始对象）：
   _.showAll()

6️⃣  显示所有变量的键和值（格式化）：
   _.show()

7️⃣  查看帮助：
   _.help()

💡 提示：
- 所有方法都可以直接调用，无需 await
- 路径可以包含或不包含 'stat_data.' 前缀（会自动处理）
- 变量值会自动同步到 ERA 系统
- 使用 _.help() 可以随时查看此帮助信息

📝 常用变量路径示例：
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
托莉娜相关：
  • 托莉娜.基础.堕落值          (0-100)
  • 托莉娜.基础.堕落阶段        (1-4)
  • 托莉娜.基础.性欲值          (0-100)

系统时间：
  • 系统.时间.当前时间          ('早'/'中'/'晚'/'夜'/'午夜')
  • 系统.时间.已经过天数        (整数)
  • 系统.时间.星期              ('星期一'/'星期二'/...)
  • 系统.时间.小时              (0-23)
  • 系统.时间.分钟              (0-59)

系统体力：
  • 系统.体力.当前体力值        (0-上限)
  • 系统.体力.当前体力值上限    (通常为100)

系统其他：
  • 系统.天气                   ('晴'/'雨'/...)

H状态（表·总表/头部/胸部/阴部/精液状态）：
  • 托莉娜.Hstate.表.总表.现时魔力 / 现时魔力需求 / 从你吸取魔力次数·总量 / 与你高潮的次数
  • 托莉娜.Hstate.表.头部.与你口交次数 / 与你足交次数 / 与你接吻次数 / 被你深喉·颜射次数 / 口中·吞下的你精液量 等
  • 托莉娜.Hstate.表.胸部.与你乳交次数 / 胸部被你爱抚次数 / 乳交吸取你魔力总量 等
  • 托莉娜.Hstate.表.阴部.与你性交·肛交次数 / 小穴·屁穴相关 / 被你外射·内射次数 / 子宫内·直肠内你的精液量 等
  • 托莉娜.Hstate.表.足部.与你足交次数 / 被你足部射精次数 / 足部现时你的精液量 / 总足部被你射精量
  • 托莉娜.Hstate.表.精液状态.当前胸部·腹部·腿部精液量

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 快速测试示例：
   // 设置堕落阶段为2
   _.set('托莉娜.基础.堕落阶段', 2)

   // 增加10点堕落值
   _.add('托莉娜.基础.堕落值', 10)

   // 查看当前堕落值
   _.get('托莉娜.基础.堕落值')

   // 减少20点体力
   _.add('系统.体力.当前体力值', -20)
        `);
      }
    };

    // 初始化时显示帮助提示
    console.log('%c[测试变量]', 'color: #4CAF50; font-weight: bold; font-size: 14px;',
      '控制台测试变量接口已就绪！输入 _.help() 查看使用说明');

    // 默认游戏变量（根据[initvar].yaml定义）
    // 已移除：不再使用默认值，只从MVU读取

    // 时间图片映射
    const timeImageMap = {
      '早': 'https://files.catbox.moe/m3l95j.png',      // Morning
      '中': 'https://files.catbox.moe/xnzc7c.png',      // Noon
      '晚': 'https://files.catbox.moe/g2x21l.png',      // Afternoon
      '夜': 'https://files.catbox.moe/1iepv7.png',      // Night
      '午夜': 'https://files.catbox.moe/p326lj.png'     // Midnight
    };

    // 时间文本映射（用于显示）
    const timeTextMap = {
      '早': '早晨',
      '中': '中午',
      '晚': '黄昏',
      '夜': '晚上',
      '午夜': '午夜'
    };

    // 更新时间+天气系统显示
    async function updateTimeWeatherSystem() {
      const timeImage = document.getElementById('time-image');
      const timeBack = document.getElementById('time-back');
      if (!timeImage || !timeBack) return;

      // 读取时间和天气变量
      const time = await getvar('stat_data.系统.时间.当前时间');
      const weather = await getvar('stat_data.系统.天气'); // 天气变量如果不存在会返回null
      const day = await getvar('stat_data.系统.时间.已经过天数');
      const weekday = await getvar('stat_data.系统.时间.星期');
      const hour = await getvar('stat_data.系统.时间.小时');
      const minute = await getvar('stat_data.系统.时间.分钟');

      // 更新时间信息显示
      const timeDay = document.getElementById('stamina-time-day');
      const timePeriod = document.getElementById('stamina-time-period');
      const timeWeekday = document.getElementById('stamina-time-weekday');

      if (timeDay) {
        const dayNum = parseInt(day, 10) || 0;
        timeDay.textContent = `第${dayNum + 1}天`;
      }
      if (timePeriod) {
        // 显示具体时间：小时:分钟
        if (hour !== null && hour !== undefined && minute !== null && minute !== undefined) {
          const hourNum = parseInt(hour, 10);
          const minuteNum = parseInt(minute, 10);
          // 检查解析后的值是否有效（不是NaN）
          if (!isNaN(hourNum) && !isNaN(minuteNum)) {
            // 格式化时间：确保小时和分钟都是两位数
            const formattedHour = String(hourNum).padStart(2, '0');
            const formattedMinute = String(minuteNum).padStart(2, '0');
            timePeriod.textContent = `${formattedHour}:${formattedMinute}`;
          } else {
            // 如果解析失败，使用默认值或时间段
            const displayTime = timeTextMap[time] || timeTextMap['早'] || '早晨';
            timePeriod.textContent = displayTime;
          }
        } else {
          // 如果无法获取小时和分钟，使用默认值或时间段
          const displayTime = timeTextMap[time] || timeTextMap['早'] || '早晨';
          timePeriod.textContent = displayTime;
        }
      }
      if (timeWeekday) {
        timeWeekday.textContent = weekday || '星期一';
      }

      // 如果天气是雨，使用下雨图片
      if (weather === '雨' || weather === 'rain') {
        if (time === '早' || time === '中' || time === '晚') {
          // 早中晚使用白天下雨图
          timeImage.src = 'https://files.catbox.moe/d555se.png'; // rainDay
          timeImage.classList.add('show');
        } else if (time === '夜' || time === '午夜') {
          // 夜和午夜使用晚上下雨图
          timeImage.src = 'https://files.catbox.moe/s66j1n.png'; // rainNight
          timeImage.classList.add('show');
        } else {
          // 如果时间未读取到，默认显示白天下雨图
          timeImage.src = 'https://files.catbox.moe/d555se.png'; // rainDay
          timeImage.classList.add('show');
        }
      } else if (time && timeImageMap[time]) {
        // 如果天气不是雨，根据时间显示对应图片
        timeImage.src = timeImageMap[time];
        timeImage.classList.add('show');
      } else {
        // 如果时间未读取到，默认显示早晨图
        timeImage.src = 'https://files.catbox.moe/m3l95j.png'; // Morning
        timeImage.classList.add('show');
      }

      // 计算缩放比例并调整偏移量
      // 原始timeback图片宽度（需要根据实际图片大小调整，这里假设为某个值）
      // 由于我们不知道原始图片大小，我们可以通过实际渲染后的尺寸来计算
      // 或者使用一个固定的原始尺寸值
      // 假设原始timeback宽度为某个值（比如200px），我们需要根据实际渲染尺寸计算
      // 更简单的方法：使用CSS变量或者直接通过计算容器宽度与原始宽度的比例

      // 等待图片加载完成后计算偏移
      if (timeImage.complete && timeBack.complete) {
        updateTimeImageOffset();
        updateLeftCoverPosition();
      } else {
        timeImage.onload = () => {
          updateTimeImageOffset();
          updateLeftCoverPosition();
        };
        timeBack.onload = () => {
          updateTimeImageOffset();
          updateLeftCoverPosition();
        };
      }
    }

    // 更新时间图片的偏移量（基于缩放比例）
    function updateTimeImageOffset() {
      const timeImage = document.getElementById('time-image');
      const timeBack = document.getElementById('time-back');
      const timeWeatherSystem = document.getElementById('time-weather-system');

      if (!timeImage || !timeBack || !timeWeatherSystem) return;

      // 获取timeback的原始宽度（从图片的自然尺寸）
      // 如果图片已加载，使用naturalWidth
      const originalBackWidth = timeBack.naturalWidth || 200; // 如果无法获取，使用默认值200
      const currentBackWidth = timeBack.offsetWidth || timeWeatherSystem.offsetWidth;

      // 计算缩放比例
      const scale = currentBackWidth / originalBackWidth;

      // 原始偏移是2px，根据缩放比例调整
      const offsetX = 2 * scale;
      const offsetY = 2 * scale;

      // 应用偏移（向左和向下各偏移）
      timeImage.style.transform = `translate(calc(-50% - ${offsetX}px), calc(-50% + ${offsetY}px))`;
    }

    // 更新 LeftCover（体力系统）的位置
    // 左端与天气系统右端对齐，再往左偏移2%
    // 上下位置与天气系统中部对齐
    function updateLeftCoverPosition() {
      const leftCover = document.getElementById('left-cover');
      const staminaBarContainer = document.getElementById('stamina-bar-container');
      const timeWeatherSystem = document.getElementById('time-weather-system');

      if (!leftCover || !timeWeatherSystem) return;

      // 天气系统的位置和尺寸
      const weatherSystemLeft = 20; // 天气系统的 left 值
      const weatherSystemWidth = Math.max(window.innerWidth * 0.1, 60); // max(10vw, 60px)
      const weatherSystemRight = weatherSystemLeft + weatherSystemWidth; // 天气系统的右端位置

      // 获取天气系统的实际高度（用于计算中部位置）
      const weatherSystemHeight = timeWeatherSystem.offsetHeight || 0;
      const weatherSystemTop = 20; // 天气系统的 top 值
      const weatherSystemCenterY = weatherSystemTop + weatherSystemHeight / 2; // 天气系统的中部（垂直方向）

      // LeftCover 左端位置：天气系统右端 - 2% 视口宽度
      const leftOffset = window.innerWidth * 0.02; // 2% 视口宽度
      const leftCoverLeft = weatherSystemRight - leftOffset;

      // 获取 LeftCover 的实际尺寸
      const leftCoverWidth = leftCover.offsetWidth || Math.max(window.innerWidth * 0.2, 120);
      const leftCoverHeight = leftCover.offsetHeight || 0;

      // 设置 LeftCover 的位置
      leftCover.style.left = `${leftCoverLeft}px`;
      leftCover.style.top = `${weatherSystemCenterY}px`;
      leftCover.style.transform = 'translateY(-50%)'; // 垂直居中对齐

      // 设置体力进度条的位置和大小（体力系统的一部分）
      // 体力条的左右横轴与 leftcover 的横轴重叠
      // 体力条的左端点与天气系统右侧重叠
      // 体力条的右端为 leftcover 的右侧往左 5% leftcover 的宽度
      // 体力条的高度为 leftcover 的高度的 1/3
      const staminaBarHeight = leftCoverHeight / 3; // 高度为 leftcover 的 1/3
      if (staminaBarContainer) {
        const leftCoverRight = leftCoverLeft + leftCoverWidth; // LeftCover 的右端位置
        const leftOffset = leftCoverWidth * 0.05; // 5% leftcover 的宽度
        const staminaBarRight = leftCoverRight - leftOffset; // 体力条的右端位置
        const staminaBarWidth = staminaBarRight - weatherSystemRight; // 体力条宽度：从天气系统右侧到计算出的右端位置

        staminaBarContainer.style.left = `${weatherSystemRight}px`; // 左端点与天气系统右侧重叠
        staminaBarContainer.style.top = `${weatherSystemCenterY}px`; // 与 leftcover 横轴重叠
        staminaBarContainer.style.width = `${staminaBarWidth}px`; // 宽度：从天气系统右侧到 LeftCover 右端往左 5% 的位置
        staminaBarContainer.style.height = `${staminaBarHeight}px`; // 高度为 leftcover 的 1/3
        staminaBarContainer.style.transform = 'translateY(-50%)'; // 垂直居中对齐
      }

      // 设置体力数值显示的位置
      const staminaText = document.getElementById('stamina-text');
      if (staminaText) {
        // LeftCover的底部位置
        const leftCoverBottom = weatherSystemCenterY + leftCoverHeight / 2;

        // 左端与天气系统的右边齐平
        staminaText.style.left = `${weatherSystemRight}px`;
        // 高度是体力条的高度的两倍
        staminaText.style.height = `${staminaBarHeight * 2}px`;
        staminaText.style.lineHeight = `${staminaBarHeight * 2}px`; // 垂直居中文字
        // 顶部和leftcover的下端齐平
        staminaText.style.top = `${leftCoverBottom}px`;
      }

      // 设置时间信息显示的位置
      const staminaTimeText = document.getElementById('stamina-time-text');
      if (staminaTimeText) {
        const leftCoverTop = weatherSystemCenterY - leftCoverHeight / 2; // LeftCover的顶部位置
        const leftCoverRight = leftCoverLeft + leftCoverWidth; // LeftCover的右端位置
        const leftCoverCenterX = leftCoverLeft + leftCoverWidth / 2; // LeftCover的中轴位置

        // 下边和leftcover上边对齐
        // 字体大小14px，行高1.4，实际显示高度约20px
        const textHeight = 14 * 1.4; // 约20px
        staminaTimeText.style.top = `${leftCoverTop - textHeight}px`; // 下边和leftcover上边对齐
        staminaTimeText.style.left = `${weatherSystemRight}px`; // 第N天左侧与天气系统右侧对齐
        staminaTimeText.style.width = 'auto'; // 允许自动扩展
        staminaTimeText.style.minWidth = `${leftCoverRight - weatherSystemRight}px`; // 最小宽度从天气系统右侧到leftcover右侧
        staminaTimeText.style.maxWidth = `${window.innerWidth - weatherSystemRight - 20}px`; // 最大宽度不超过屏幕（留20px边距）
        staminaTimeText.style.height = `${textHeight}px`; // 设置高度
        staminaTimeText.style.lineHeight = `${textHeight}px`; // 行高等于高度，文字垂直居中

        // 设置各个span的位置（使用flex布局）
        const timeDay = document.getElementById('stamina-time-day');
        const timePeriod = document.getElementById('stamina-time-period');
        const timeWeekday = document.getElementById('stamina-time-weekday');

        if (timeDay) {
          // 第N天左侧与天气系统右侧对齐（已经在容器left中设置）
          timeDay.style.marginLeft = '0';
          timeDay.style.marginRight = '0';
        }
        if (timePeriod) {
          // 早与leftcover中轴对齐
          // 计算"早"应该的位置：leftCoverCenterX - weatherSystemRight - timeDay的宽度
          // 但由于timeDay的宽度是动态的，我们需要先测量
          const tempDiv = document.createElement('div');
          tempDiv.style.cssText = `
            position: absolute;
            visibility: hidden;
            font: 700 14px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
            white-space: nowrap;
          `;
          if (timeDay) {
            tempDiv.textContent = timeDay.textContent || '第1天';
          }
          document.body.appendChild(tempDiv);
          const timeDayWidth = tempDiv.offsetWidth;
          document.body.removeChild(tempDiv);

          // 计算"早"应该的margin-left：使其中心与leftCoverCenterX对齐
          const targetCenterX = leftCoverCenterX - weatherSystemRight; // 相对于容器的位置
          const periodMarginLeft = targetCenterX - timeDayWidth - 8; // 减去gap的一半
          timePeriod.style.marginLeft = `${Math.max(8, periodMarginLeft)}px`; // 至少保持gap间距
          timePeriod.style.marginRight = '0';
        }
        if (timeWeekday) {
          // 星期几右侧和leftcover右侧对齐，使用margin-left: auto
          timeWeekday.style.marginLeft = 'auto';
          timeWeekday.style.marginRight = '0';
        }
      }
    }

    // 更新体力进度条
    async function updateStaminaBar() {
      const staminaBar = document.getElementById('stamina-bar');
      const staminaText = document.getElementById('stamina-text');
      if (!staminaBar) {
        errorWithTag('STAMINA', '体力条元素不存在');
        return;
      }

      // 读取体力值（使用getvar函数以支持各种数据类型）
      const currentStamina = await getvar('stat_data.系统.体力.当前体力值');
      const maxStamina = await getvar('stat_data.系统.体力.当前体力值上限');

      // 处理undefined值
      if (currentStamina === undefined || maxStamina === undefined) {
        errorWithTag('STAMINA', '体力值未定义，无法更新体力条');
        return;
      }

      // 转换为数字
      const current = parseFloat(currentStamina);
      const max = parseFloat(maxStamina);

      // 验证数值有效性
      if (isNaN(current) || isNaN(max)) {
        errorWithTag('STAMINA', '体力值不是有效数字', null, { current, max });
        return;
      }

      if (max <= 0) {
        errorWithTag('STAMINA', '体力上限无效', null, max);
        return;
      }

      // 计算百分比
      const percentage = Math.min(100, Math.max(0, (current / max) * 100));

      // 更新进度条宽度
      staminaBar.style.width = `${percentage}%`;

      // 更新体力数值显示
      if (staminaText) {
        staminaText.textContent = `${Math.round(current)}/${Math.round(max)}`;
      }
    }

    // 解析托莉娜对话标签
    // 格式：<托莉娜|底图|表情|杂项|阴影标志|对话内容>
    function parseTolinaDialogueTag(tagText) {
      const match = tagText.match(/<([^|]+)\|([^|]*)\|([^|]*)\|([^|]*)\|([^|]*)\|([^>]*)>/);
      if (!match) return null;

      return {
        character: match[1].trim(),
        baseKey: match[2].trim(),      // 底图，如 SockW-Nude
        expression: match[3].trim(),    // 表情，如 Angry1
        special: match[4].trim(),      // 杂项，如 MouthHair
        shadowFlag: match[5].trim(),    // 阴影标志，如 "阴影" 或空
        dialogue: match[6].trim()       // 对话内容
      };
    }

    // 解析其他人对话标签（人名显示在名字位，立绘不变，文本显示在文本框）
    // 格式：<人名|对话内容>（对话内容可含 |）
    function parseOtherPersonTag(tagText) {
      const m = tagText.match(/^<([^|]+)\|([\s\S]*)>$/);
      if (!m) return null;
      const name = m[1].trim();
      const content = (m[2] || '').trim();
      if (name === '背景' || name === 'CG' || name === '托莉娜') return null; // 交给原有解析
      return { character: name, dialogue: content, isOtherSpeaker: true };
    }

    // 根据状态组装立绘层
    // 辅助函数：获取对象的第一张图片（按key排序）
    function getFirstImageFromObject(obj) {
      if (!obj || typeof obj !== 'object') return null;
      const keys = Object.keys(obj).sort();
      return keys.length > 0 ? obj[keys[0]] : null;
    }

    async function buildTolinaSpriteLayers(parsedTag) {
      if (!parsedTag || parsedTag.character !== '托莉娜') {
        return null;
      }

      // 获取角色状态（堕落阶段）
      const status = await getvar('stat_data.托莉娜.基础.堕落阶段');
      const statusNum = parseInt(status, 10) || 1;

      const layers = {
        L1: null,  // 底图
        L2: null,  // 发色
        L3: null,  // 表情
        L4: null,  // 衣服
        L5: null,  // 杂项
        L6: null   // 阴影
      };

      // 判断阶段
      const isStage12 = (statusNum === 1 || statusNum === 2);
      const isStage34 = (statusNum === 3 || statusNum === 4);

      // L1: 底图（根据服装变量和传入的值）
      // 先获取服装变量
      const outfit = await getvar('stat_data.托莉娜.基础.服装');
      const outfitValue = outfit || '常服';

      if (parsedTag.baseKey) {
        // 如果服装是女仆装，且底图不是女仆装相关的，需要特殊处理
        if (outfitValue === '女仆装') {
          // 女仆装：根据阶段选择对应的底图
          // 阶段1-2使用SockW-Maid或SockB-Maid，阶段3-4使用NudeLeg-Maid
          const isStage12 = (statusNum === 1 || statusNum === 2);
          if (isStage12) {
            // 优先使用传入的底图，如果没有或不是女仆装底图，使用默认女仆装底图
            if (parsedTag.baseKey.includes('Maid') && tolinaSprites.L1_base[parsedTag.baseKey]) {
              layers.L1 = tolinaSprites.L1_base[parsedTag.baseKey];
            } else {
              // 使用默认女仆装底图，如果不存在则使用第一张
              layers.L1 = tolinaSprites.L1_base['SockW-Maid'] ||
                         tolinaSprites.L1_base['SockB-Maid'] ||
                         getFirstImageFromObject(tolinaSprites.L1_base);
              if (layers.L1 && !tolinaSprites.L1_base[parsedTag.baseKey]) {
                console.warn(`[立绘] 未找到L1底图: ${parsedTag.baseKey}，使用回退图片`);
              }
            }
          } else {
            layers.L1 = tolinaSprites.L1_base['NudeLeg-Maid'] ||
                       (tolinaSprites.L1_base[parsedTag.baseKey] ? tolinaSprites.L1_base[parsedTag.baseKey] : getFirstImageFromObject(tolinaSprites.L1_base));
            if (layers.L1 && !tolinaSprites.L1_base[parsedTag.baseKey] && parsedTag.baseKey !== 'NudeLeg-Maid') {
              console.warn(`[立绘] 未找到L1底图: ${parsedTag.baseKey}，使用回退图片`);
            }
          }
        } else if (tolinaSprites.L1_base[parsedTag.baseKey]) {
          // 非女仆装：直接使用传入的底图
          layers.L1 = tolinaSprites.L1_base[parsedTag.baseKey];
        } else {
          layers.L1 = getFirstImageFromObject(tolinaSprites.L1_base);
          if (layers.L1) {
            console.warn(`[立绘] 未找到L1底图: ${parsedTag.baseKey}，使用回退图片`);
          }
        }
      }

      // L2: 发色
      if (isStage12) {
        layers.L2 = tolinaSprites.L2_hair.HairB; // 黄色
      } else if (isStage34) {
        layers.L2 = tolinaSprites.L2_hair.HairW; // 白色
      }

      // L3: 表情
      if (parsedTag.expression) {
        if (isStage12) {
          // P1系列
          if (tolinaSprites.L3_expression.P1[parsedTag.expression]) {
            layers.L3 = tolinaSprites.L3_expression.P1[parsedTag.expression];
          } else {
            // 如果找不到指定表情，使用P1系列的第一张
            layers.L3 = getFirstImageFromObject(tolinaSprites.L3_expression.P1);
            if (layers.L3) {
              console.warn(`[立绘] 未找到L3表情(P1): ${parsedTag.expression}，使用回退图片`);
            }
          }
        } else if (isStage34) {
          // P3系列
          if (tolinaSprites.L3_expression.P3[parsedTag.expression]) {
            layers.L3 = tolinaSprites.L3_expression.P3[parsedTag.expression];
          } else {
            // 如果找不到指定表情，使用P3系列的第一张
            layers.L3 = getFirstImageFromObject(tolinaSprites.L3_expression.P3);
            if (layers.L3) {
              console.warn(`[立绘] 未找到L3表情(P3): ${parsedTag.expression}，使用回退图片`);
            }
          }
        }
      }

      // L4: 衣服（根据服装变量，与堕落阶段分离）
      // outfitValue 已在L1部分定义

      // 服装映射：常服->P1, 暴露常服->P2, 魅魔常服->P3, 魔王服->P4, 女仆装->特殊处理, 浴巾->Bath
      if (outfitValue === '女仆装') {
        // 女仆装：根据阶段选择对应的底图，但L4层不显示（女仆装是特殊底图）
        // 这里不设置L4，让女仆装通过底图显示
        // L7: 女仆装特殊图层（L7Maid）
        if (tolinaSprites.L7_maid && tolinaSprites.L7_maid['L7Maid']) {
          layers.L7 = tolinaSprites.L7_maid['L7Maid'];
        }
      } else if (outfitValue === '浴巾') {
        // 浴巾：使用Bath资源
        if (tolinaSprites.L4_cloth['Bath']) {
          layers.L4 = tolinaSprites.L4_cloth['Bath'];
        } else {
          // 如果找不到Bath，使用第一张
          layers.L4 = getFirstImageFromObject(tolinaSprites.L4_cloth);
          if (layers.L4) {
            console.warn(`[立绘] 未找到L4衣服: Bath，使用回退图片`);
          }
        }
      } else {
        // 根据服装值选择对应的L4层
        let clothKey = null;
        if (outfitValue === '常服') {
          clothKey = 'P1';
        } else if (outfitValue === '暴露常服') {
          clothKey = 'P2';
        } else if (outfitValue === '魅魔常服') {
          clothKey = 'P3';
        } else if (outfitValue === '魔王服') {
          clothKey = 'P4';
        } else {
          // 默认使用常服
          clothKey = 'P1';
        }

        if (clothKey && tolinaSprites.L4_cloth[clothKey]) {
          layers.L4 = tolinaSprites.L4_cloth[clothKey];
        } else {
          // 如果找不到指定衣服，使用第一张
          layers.L4 = getFirstImageFromObject(tolinaSprites.L4_cloth);
          if (layers.L4) {
            console.warn(`[立绘] 未找到L4衣服: ${clothKey}，使用回退图片`);
          }
        }
      }

      // L5: 杂项
      if (parsedTag.special && parsedTag.special.trim()) {
        // 杂项直接使用传入的值（如MouthHair）
        if (tolinaSprites.L5_special[parsedTag.special]) {
          layers.L5 = tolinaSprites.L5_special[parsedTag.special];
        } else {
          // 如果找不到指定杂项，使用第一张
          layers.L5 = getFirstImageFromObject(tolinaSprites.L5_special);
          if (layers.L5) {
            console.warn(`[立绘] 未找到L5杂项: ${parsedTag.special}，使用回退图片`);
          }
        }
      }

      // L6: 阴影（判断MouthHair后面是否有"阴影"，根据服装变量选择）
      if (parsedTag.shadowFlag === '阴影') {
        // 根据服装值选择对应的阴影
        let shadowKey = null;
        if (outfitValue === '常服') {
          shadowKey = 'P1';
        } else if (outfitValue === '暴露常服') {
          shadowKey = 'P2';
        } else if (outfitValue === '魅魔常服') {
          shadowKey = 'P3';
        } else if (outfitValue === '魔王服') {
          shadowKey = 'P4';
        } else if (outfitValue === '浴巾') {
          // 浴巾：根据阶段选择阴影（与常服类似）
          if (isStage12) {
            shadowKey = 'P1';
          } else if (isStage34) {
            shadowKey = 'P3';
          }
        } else if (isStage12) {
          // 女仆装或其他：根据阶段选择
          shadowKey = 'P1';
        } else if (isStage34) {
          shadowKey = 'P3';
        }

        if (shadowKey && tolinaSprites.L6_shadow[shadowKey]) {
          layers.L6 = tolinaSprites.L6_shadow[shadowKey];
        } else {
          // 如果找不到指定阴影，使用第一张
          layers.L6 = getFirstImageFromObject(tolinaSprites.L6_shadow);
          if (layers.L6) {
            console.warn(`[立绘] 未找到L6阴影: ${shadowKey}，使用回退图片`);
          }
        }
      }

      return layers;
    }

    // 渲染托莉娜立绘
    function renderTolinaSprite(layers) {
      const sprite = document.querySelector('.sprite');
      if (!sprite) return;

      // 清空现有内容
      sprite.style.backgroundImage = '';
      sprite.style.backgroundSize = '';
      sprite.style.backgroundPosition = '';

      // 构建背景图片堆叠（从底层到顶层）
      // 注意：CSS background-image中，第一个图片显示在最上层，最后一个在最下层
      // 所以要按照L7, L6, L5, L4, L3, L2, L1的顺序添加，这样L1在最下面，L7在最上面
      const backgroundImages = [];
      const backgroundSizes = [];
      const backgroundPositions = [];

      // L1: 底图（最底层）
      if (layers.L1) {
        backgroundImages.push(`url('${layers.L1}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L2: 发色
      if (layers.L2) {
        backgroundImages.push(`url('${layers.L2}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L3: 表情
      if (layers.L3) {
        backgroundImages.push(`url('${layers.L3}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L4: 衣服
      if (layers.L4) {
        backgroundImages.push(`url('${layers.L4}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L5: 杂项
      if (layers.L5) {
        backgroundImages.push(`url('${layers.L5}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L6: 阴影
      if (layers.L6) {
        backgroundImages.push(`url('${layers.L6}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }
      // L7: 女仆装特殊图层（最顶层）
      if (layers.L7) {
        backgroundImages.push(`url('${layers.L7}')`);
        backgroundSizes.push('auto 100%');
        backgroundPositions.push('right bottom');
      }

      if (backgroundImages.length > 0) {
        // 反转数组，使L1在最下层，L6在最上层
        // CSS background-image中，第一个图片在最上层，所以需要反转
        backgroundImages.reverse();
        backgroundSizes.reverse();
        backgroundPositions.reverse();

        sprite.style.backgroundImage = backgroundImages.join(', ');
        sprite.style.backgroundSize = backgroundSizes.join(', ');
        sprite.style.backgroundPosition = backgroundPositions.join(', ');
        sprite.style.backgroundRepeat = 'no-repeat, '.repeat(backgroundImages.length - 1) + 'no-repeat';
      }
    }

    // 存储对话列表和当前索引
    let currentDialogues = [];
    let currentDialogueIndex = 0;
    // 当前层若有其他视角：{ maintext, otherpov }，用于左侧切换键；无则为 null
    let currentLayerOtherPov = null;
    let showingOtherPov = false;
    // 切换视角时保留的句子索引：正文当前句、其他视角当前句
    let savedMainDialogueIndex = 0;
    let savedOtherPovDialogueIndex = 0;
    // 存储待显示的分支文本（在点击完最后一句对话后才显示）
    let pendingBranchesText = null;

    // 从 allResources 获取背景URL（根据背景名称）
    function getBackgroundUrl(backgroundName) {
      // 从 allResources 中查找背景资源
      const backgroundResource = allResources.find(r =>
        r.category === '背景' && r.name === backgroundName
      );
      return backgroundResource ? backgroundResource.url : null;
    }

    // 解析背景标签
    function parseBackgroundTag(tagText) {
      const match = tagText.match(/<背景\|([^>]+)>/);
      if (match) {
        return match[1].trim();
      }
      return null;
    }

    // 切换背景图片
    function changeBackground(backgroundName) {
      const stage = document.querySelector('.stage');
      if (!stage) return;

      const backgroundUrl = getBackgroundUrl(backgroundName);
      if (backgroundUrl) {
        stage.style.backgroundImage = `url('${backgroundUrl}')`;
        stage.style.backgroundSize = 'cover';
        stage.style.backgroundPosition = 'center center';
        stage.style.backgroundRepeat = 'no-repeat';
      } else {
        console.warn(`未找到背景: ${backgroundName}`);
      }
    }

    // ==================== CG系统 ====================
    // CG状态管理：记录每个CG组当前显示的CG
    const cgState = {};

    // 从 allResources 获取CG资源URL（根据CG组名和CG名称）
    function getCGUrl(groupName, cgName) {
      // 构建完整的资源名称：组名-CG名称
      const fullName = `${groupName}-${cgName}`;
      // 从 allResources 中查找CG资源
      const cgResource = allResources.find(r =>
        r.category === 'CG' && r.name === fullName
      );

      if (cgResource) {
        return cgResource.url;
      }

      // 如果找不到指定的CG，查找该CG组的第一张图片
      const groupResources = allResources.filter(r =>
        r.category === 'CG' && r.name.startsWith(`${groupName}-`)
      );

      if (groupResources.length > 0) {
        // 按名称排序，获取第一张图片
        groupResources.sort((a, b) => a.name.localeCompare(b.name));
        console.warn(`[CG] 未找到CG: ${groupName}-${cgName}，使用该组第一张图片: ${groupResources[0].name}`);
        return groupResources[0].url;
      }

      return null;
    }

    // 解析CG标签
    // 支持格式：
    // - <CG|组名|CG名称> - 显示指定CG组的CG
    // - <CG|组名|stop> - 停止显示指定CG组的CG
    function parseCGTag(tagText) {
      const match = tagText.match(/<CG\|([^>|]+)\|([^>]+)>/);
      if (match) {
        const groupName = match[1].trim();
        const cgName = match[2].trim();
        return {
          groupName: groupName,
          cgName: cgName,
          isStop: cgName.toLowerCase() === 'stop'
        };
      }
      return null;
    }

    // 清空当前所有CG显示（CG仅随对话切换，同一时间只显示一个；无CG的对话需清空）
    function clearAllCG() {
      const cgLayer = document.getElementById('cg-layer');
      const cgImage = document.getElementById('cg-image');
      if (!cgLayer || !cgImage) return;
      const hadHideSprite = ['乳交', 'Kiss全裸', 'Kiss着衣', '床上后背位', '地板后背位', '正常位'].some(g => cgState[g]);
      Object.keys(cgState).forEach(key => delete cgState[key]);
      cgLayer.classList.remove('show');
      cgImage.src = '';
      if (hadHideSprite) {
        const sprite = document.querySelector('.sprite');
        if (sprite) sprite.style.display = 'block';
      }
    }

    // 显示CG（指定CG组和CG名称）。CG不作为单独项解析，仅随对话显示；同一时间只占一个位置，新CG会替换旧CG
    function showCG(groupName, cgName) {
      const cgLayer = document.getElementById('cg-layer');
      const cgImage = document.getElementById('cg-image');

      if (!cgLayer || !cgImage) {
        console.warn('[CG] CG层元素不存在');
        return;
      }

      const cgUrl = getCGUrl(groupName, cgName);
      if (!cgUrl) {
        console.warn(`[CG] CG组 "${groupName}" 不存在任何CG资源`);
        return;
      }

      // 同一时间只显示一个CG：先清空再显示，避免不同CG组互相占据
      clearAllCG();

      cgState[groupName] = cgName;
      cgImage.src = cgUrl;
      setTimeout(() => {
        cgLayer.classList.add('show');
      }, 10);

      const hideSpriteGroups = ['乳交', 'Kiss全裸', 'Kiss着衣', '床上后背位', '地板后背位', '正常位'];
      if (hideSpriteGroups.includes(groupName)) {
        const sprite = document.querySelector('.sprite');
        if (sprite) {
          sprite.style.display = 'none';
          console.log(`[CG] 隐藏立绘（因为显示${groupName} CG）`);
        }
      }

      console.log(`[CG] 显示CG组 "${groupName}" 的CG: ${cgName}`);
    }

    // 隐藏指定CG组的CG
    function hideCG(groupName) {
      const cgLayer = document.getElementById('cg-layer');

      if (!cgLayer) {
        return;
      }

      // 检查是否有其他CG组正在显示
      let hasOtherCG = false;
      for (const [group, cgName] of Object.entries(cgState)) {
        if (group !== groupName && cgName) {
          hasOtherCG = true;
          break;
        }
      }

      // 如果这是最后一个CG组，隐藏CG层
      if (!hasOtherCG) {
        // 移除show类（触发淡出动画）
        cgLayer.classList.remove('show');

        // 等待动画完成后清空图片
        setTimeout(() => {
          const cgImage = document.getElementById('cg-image');
          if (cgImage) {
            cgImage.src = '';
          }
        }, 800); // 与CSS transition时间一致
      }

      // 清除该CG组的状态
      delete cgState[groupName];

      // 检查是否需要恢复立绘
      // 如果隐藏的是需要隐藏立绘的CG组，检查是否还有其他需要隐藏立绘的CG
      const hideSpriteGroups = ['乳交', 'Kiss全裸', 'Kiss着衣', '床上后背位', '地板后背位', '正常位'];
      if (hideSpriteGroups.includes(groupName)) {
        // 检查是否还有其他需要隐藏立绘的CG组正在显示
        let hasOtherHideSpriteCG = false;
        for (const [group, cgName] of Object.entries(cgState)) {
          if (hideSpriteGroups.includes(group) && cgName) {
            hasOtherHideSpriteCG = true;
            break;
          }
        }

        // 如果没有其他需要隐藏立绘的CG，恢复立绘显示
        if (!hasOtherHideSpriteCG) {
          const sprite = document.querySelector('.sprite');
          if (sprite) {
            sprite.style.display = 'block';
            console.log(`[CG] 恢复立绘显示（因为隐藏${groupName} CG且没有其他需要隐藏立绘的CG）`);
          }
        }
      }

      console.log(`[CG] 隐藏CG组 "${groupName}" 的CG`);
    }

    // 应用当前所有CG组的状态（用于恢复CG显示，例如读档后）
    function applyCGState() {
      const cgLayer = document.getElementById('cg-layer');
      const cgImage = document.getElementById('cg-image');

      if (!cgLayer || !cgImage) {
        return;
      }

      // 找到第一个有效的CG组
      let firstCGGroup = null;
      let firstCGName = null;
      for (const [groupName, cgName] of Object.entries(cgState)) {
        if (cgName) {
          firstCGGroup = groupName;
          firstCGName = cgName;
          break;
        }
      }

      if (firstCGName) {
        const cgUrl = getCGUrl(firstCGGroup, firstCGName);
        if (cgUrl) {
          cgImage.src = cgUrl;
          setTimeout(() => {
            cgLayer.classList.add('show');
          }, 10);

          // 如果恢复的是需要隐藏立绘的CG组，隐藏立绘
          const hideSpriteGroups = ['乳交', 'Kiss全裸', 'Kiss着衣', '床上后背位', '地板后背位', '正常位'];
          if (hideSpriteGroups.includes(firstCGGroup)) {
            const sprite = document.querySelector('.sprite');
            if (sprite) {
              sprite.style.display = 'none';
              console.log(`[CG] 恢复CG时隐藏立绘（因为${firstCGGroup} CG）`);
            }
          }

          console.log(`[CG] 恢复CG显示: ${firstCGGroup} - ${firstCGName}`);
        }
      } else {
        // 没有CG需要显示，确保隐藏
        cgLayer.classList.remove('show');
        cgImage.src = '';

        // 确保立绘显示（如果没有需要隐藏立绘的CG）
        const sprite = document.querySelector('.sprite');
        if (sprite) {
          sprite.style.display = 'block';
        }
      }
    }

    // 解析正文中的所有托莉娜对话标签、背景标签、CG标签、其他人对话标签
    function parseTolinaDialogues(text) {
      const dialogues = [];
      let currentBackground = null;
      let currentCG = null; // 存储当前CG信息 { groupName, cgName, isStop }
      // 匹配：背景/CG/托莉娜 标签，或 其他人标签 <人名|对话内容>（人名不为 背景/CG/托莉娜）
      const allTagsRegex = /<(?:背景|CG|托莉娜)\|[^>]+>|<(?!(?:背景|CG|托莉娜)\|)([^|]+)\|([^>]*)>/g;
      let match;

      while ((match = allTagsRegex.exec(text)) !== null) {
        const tagText = match[0];
        const isOtherPerson = match[1] !== undefined; // 第二组有捕获则为其他人标签

        if (isOtherPerson) {
          const parsed = parseOtherPersonTag(tagText);
          if (parsed) {
            parsed.background = currentBackground;
            parsed.cg = currentCG;
            dialogues.push(parsed);
          }
          continue;
        }

        // 检查是否是背景标签
        const backgroundName = parseBackgroundTag(tagText);
        if (backgroundName) {
          currentBackground = backgroundName;
          continue;
        }

        const cgInfo = parseCGTag(tagText);
        if (cgInfo) {
          currentCG = cgInfo;
          continue;
        }

        const parsedTag = parseTolinaDialogueTag(tagText);
        if (parsedTag) {
          parsedTag.background = currentBackground;
          parsedTag.cg = currentCG;
          dialogues.push(parsedTag);
        }
      }

      return dialogues;
    }

    // 显示指定索引的对话
    async function showDialogue(index) {
      if (index < 0 || index >= currentDialogues.length) return;

      const dialogue = currentDialogues[index];
      const dialogueText = document.querySelector('.dialogue-text');
      if (!dialogueText) return;

      // 如果有背景切换，立即切换背景（不需要停顿）
      if (dialogue.background) {
        changeBackground(dialogue.background);
      }

      // CG 随对话显示：有 cg 则显示该 CG（会替换当前 CG）；无 cg 则清空，避免被上一段对话的 CG 占据
      if (dialogue.cg) {
        if (dialogue.cg.isStop) {
          hideCG(dialogue.cg.groupName);
        } else {
          showCG(dialogue.cg.groupName, dialogue.cg.cgName);
        }
      } else {
        clearAllCG();
      }

      // 组装并渲染立绘
      const layers = await buildTolinaSpriteLayers(dialogue);
      if (layers) {
        renderTolinaSprite(layers);
      }

      // 更新名牌（在名字区中）
      const dialogueNameArea = document.querySelector('.dialogue-name-area');
      if (dialogueNameArea) {
        const nameplate = dialogueNameArea.querySelector('.nameplate');
        if (nameplate) {
          const nameplateTop = nameplate.querySelector('.np-top');
          const nameplateBottom = nameplate.querySelector('.np-bottom');
          if (nameplateTop) nameplateTop.textContent = '';
          if (nameplateBottom) nameplateBottom.textContent = dialogue.character || '托莉娜';
        }
      }

      // 显示对话内容（应用打印机效果）
      applyTypewriterToDialogue(dialogue.dialogue, dialogueText);

      // 更新当前索引
      currentDialogueIndex = index;
    }

    // 下一句对话
    async function nextDialogue() {
      if (currentDialogueIndex < currentDialogues.length - 1) {
        await showDialogue(currentDialogueIndex + 1);
      } else {
        // 已到达最后一段对话，打开quest界面并默认显示选项
        showCurrentDialogueLayer('branches');
      }
    }

    // 上一句对话
    async function prevDialogue() {
      if (currentDialogueIndex > 0) {
        await showDialogue(currentDialogueIndex - 1);
      }
    }

    // 显示分支选项（在屏幕正中间，垂直布局）
    function showBranches() {
      // 从预设对话中提取分支选项（支持原格式、全大写、全大写无下划线）
      const branchesMatch = loveRoutePresetDialogues.match(/<imotoshinkan_branches>([\s\S]*?)<\/imotoshinkan_branches>/)
        || loveRoutePresetDialogues.match(/<IMOTOSHINKAN_BRANCHES>([\s\S]*?)<\/IMOTOSHINKAN_BRANCHES>/)
        || loveRoutePresetDialogues.match(/<IMOTOSHINKANBRANCHES>([\s\S]*?)<\/IMOTOSHINKANBRANCHES>/);
      if (!branchesMatch) return;

      const branchesText = branchesMatch[1].trim();
      const options = parseBranchesOptions(branchesText);

      if (options.length === 0) return;

      // 创建居中显示的分支选项容器
      const branchesOverlay = document.createElement('div');
      branchesOverlay.id = 'branches-overlay';
      branchesOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        pointer-events: auto;
      `;

      const branchesContainer = document.createElement('div');
      branchesContainer.className = 'centered-branches-container';
      branchesContainer.style.cssText = `
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        padding: 30px;
        min-width: 500px;
      `;

      // 计算最长选项的宽度
      const tempDiv = document.createElement('div');
      tempDiv.style.cssText = `
        position: absolute;
        visibility: hidden;
        font: 700 18px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        padding: 15px 30px;
        white-space: nowrap;
      `;
      document.body.appendChild(tempDiv);

      let maxWidth = 0;
      options.forEach(option => {
        tempDiv.textContent = option;
        const width = tempDiv.offsetWidth;
        if (width > maxWidth) maxWidth = width;
      });

      document.body.removeChild(tempDiv);

      // 创建共享的发送函数（供选项点击和输入框使用）
      const sendChoiceToAI = async (choiceText) => {
        try {
          // 检查环境
          if (!checkIfInIframe() || !checkTavernHelper()) {
            throw new Error('SillyTavern环境检查失败');
          }

          // 记录玩家输入（偶数层）
          recordPlayerInput(choiceText);

          // 隐藏分支界面
          if (branchesOverlay.parentNode) {
            document.body.removeChild(branchesOverlay);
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
          // 控制台输出已经在 buildPromptPrefix 函数中完成，显示完整的提示词结构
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

      // 创建分支选项
      options.forEach((option, index) => {
        const optionContainer = document.createElement('div');
        optionContainer.className = 'branch-option-container';
        optionContainer.style.cssText = `
          position: relative;
          width: ${maxWidth + 60}px;
          height: 60px;
          cursor: pointer;
          transition: transform 0.3s ease;
        `;

        // 背景图片
        const backgroundImg = document.createElement('img');
        backgroundImg.src = 'https://files.catbox.moe/c4dqjs.png';
        backgroundImg.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: fill;
          pointer-events: none;
        `;

        // 文本
        const optionText = document.createElement('div');
        optionText.textContent = option;
        optionText.style.cssText = `
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #2b1e0a;
          font: 700 18px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          text-align: center;
          pointer-events: none;
          text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.5);
          z-index: 1;
        `;

        // 添加悬停效果
        optionContainer.addEventListener('mouseenter', () => {
          optionContainer.style.transform = 'scale(1.05)';
        });

        optionContainer.addEventListener('mouseleave', () => {
          optionContainer.style.transform = 'scale(1)';
        });

        // 点击处理（发送选择给AI）
        optionContainer.addEventListener('click', async () => {
          await sendChoiceToAI(option);
        });

        optionContainer.appendChild(backgroundImg);
        optionContainer.appendChild(optionText);
        branchesContainer.appendChild(optionContainer);
      });

      // 添加输入区域（在分支选项下方）
      const inputContainer = document.createElement('div');
      inputContainer.className = 'input-container';
      inputContainer.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 20px;
        width: ${maxWidth + 60}px;
      `;

      // 输入框
      const inputBox = document.createElement('input');
      inputBox.type = 'text';
      inputBox.placeholder = '请输入您的选择...';
      inputBox.style.cssText = `
        flex: 1;
        padding: 12px 15px;
        border: 2px solid var(--gold-3);
        border-radius: 8px;
        background: rgba(244, 232, 193, 0.9);
        color: #2b1e0a;
        font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        outline: none;
        transition: border-color 0.3s ease;
      `;

      inputBox.addEventListener('focus', () => {
        inputBox.style.borderColor = 'var(--gold-4)';
      });

      inputBox.addEventListener('blur', () => {
        inputBox.style.borderColor = 'var(--gold-3)';
      });

      // 确认按钮
      const confirmButton = document.createElement('button');
      confirmButton.textContent = '确认';
      confirmButton.style.cssText = `
        padding: 12px 20px;
        background: linear-gradient(145deg, var(--gold-2), var(--gold-4));
        border: 2px solid var(--gold-3);
        border-radius: 8px;
        color: #000;
        font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        cursor: pointer;
        transition: all 0.3s ease;
        white-space: nowrap;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      `;

      confirmButton.addEventListener('mouseenter', () => {
        confirmButton.style.background = 'linear-gradient(145deg, var(--gold-3), var(--gold-5))';
        confirmButton.style.transform = 'scale(1.05)';
        confirmButton.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.4)';
      });

      confirmButton.addEventListener('mouseleave', () => {
        confirmButton.style.background = 'linear-gradient(145deg, var(--gold-2), var(--gold-4))';
        confirmButton.style.transform = 'scale(1)';
        confirmButton.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
      });

      confirmButton.addEventListener('click', async () => {
        const inputValue = inputBox.value.trim();
        if (!inputValue) {
          // 输入为空时的提示
          inputBox.style.borderColor = '#ff4444';
          inputBox.placeholder = '请输入内容...';
          setTimeout(() => {
            inputBox.style.borderColor = 'var(--gold-3)';
            inputBox.placeholder = '请输入您的选择...';
          }, 2000);
          return;
        }

        // 禁用确认按钮，防止重复提交
        confirmButton.disabled = true;
        confirmButton.textContent = '发送中...';
        confirmButton.style.background = '#666';
        confirmButton.style.cursor = 'not-allowed';
        inputBox.disabled = true;

        // 调用共享的发送函数
        await sendChoiceToAI(inputValue);
      });

      // 支持回车确认
      inputBox.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          confirmButton.click();
        }
      });

      inputContainer.appendChild(inputBox);
      inputContainer.appendChild(confirmButton);
      branchesContainer.appendChild(inputContainer);

      // 阻止分支容器内的点击事件冒泡到背景
      branchesContainer.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      // 点击背景遮罩（半透明部分）可以退出分支模式
      branchesOverlay.addEventListener('click', (e) => {
        // 如果点击的是背景本身（不是容器内的元素），则退出分支模式
        if (e.target === branchesOverlay) {
          document.body.removeChild(branchesOverlay);
        }
      });

      branchesOverlay.appendChild(branchesContainer);
      document.body.appendChild(branchesOverlay);
    }

    // 显示分支选项（接受分支文本作为参数）
    function showBranchesFromText(branchesText) {
      if (!branchesText || !branchesText.trim()) return;

      const options = parseBranchesOptions(branchesText);
      if (options.length === 0) return;

      // 先删除现有的全屏分支选择界面
      const existingOverlay = document.getElementById('branches-overlay');
      if (existingOverlay && existingOverlay.parentNode) {
        document.body.removeChild(existingOverlay);
      }

      // 创建居中显示的分支选项容器
      const branchesOverlay = document.createElement('div');
      branchesOverlay.id = 'branches-overlay';
      branchesOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        pointer-events: auto;
      `;

      const branchesContainer = document.createElement('div');
      branchesContainer.className = 'centered-branches-container';
      branchesContainer.style.cssText = `
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        padding: 30px;
        min-width: 500px;
      `;

      // 计算最长选项的宽度
      const tempDiv = document.createElement('div');
      tempDiv.style.cssText = `
        position: absolute;
        visibility: hidden;
        font: 700 18px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        padding: 15px 30px;
        white-space: nowrap;
      `;
      document.body.appendChild(tempDiv);

      let maxWidth = 0;
      options.forEach(option => {
        tempDiv.textContent = option;
        const width = tempDiv.offsetWidth;
        if (width > maxWidth) maxWidth = width;
      });

      document.body.removeChild(tempDiv);

      // 创建共享的发送函数（供选项点击和输入框使用）
      const sendChoiceToAI = async (choiceText) => {
        try {
          // 检查环境
          if (!checkIfInIframe() || !checkTavernHelper()) {
            throw new Error('SillyTavern环境检查失败');
          }

          // 记录玩家输入（偶数层）
          recordPlayerInput(choiceText);

          // 隐藏分支界面
          if (branchesOverlay.parentNode) {
            document.body.removeChild(branchesOverlay);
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
          // 控制台输出已经在 buildPromptPrefix 函数中完成，显示完整的提示词结构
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

      // 创建分支选项
      options.forEach((option, index) => {
        const optionContainer = document.createElement('div');
        optionContainer.className = 'branch-option-container';
        optionContainer.style.cssText = `
          position: relative;
          width: ${maxWidth + 60}px;
          height: 60px;
          cursor: pointer;
          transition: transform 0.3s ease;
        `;

        // 背景图片
        const backgroundImg = document.createElement('img');
        backgroundImg.src = 'https://files.catbox.moe/c4dqjs.png';
        backgroundImg.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: fill;
          pointer-events: none;
        `;

        // 文本
        const optionText = document.createElement('div');
        optionText.textContent = option;
        optionText.style.cssText = `
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #2b1e0a;
          font: 700 18px/1.6 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
          text-align: center;
          pointer-events: none;
          text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.5);
          z-index: 1;
        `;

        // 添加悬停效果
        optionContainer.addEventListener('mouseenter', () => {
          optionContainer.style.transform = 'scale(1.05)';
        });

        optionContainer.addEventListener('mouseleave', () => {
          optionContainer.style.transform = 'scale(1)';
        });

        // 点击处理（发送选择给AI）
        optionContainer.addEventListener('click', async () => {
          await sendChoiceToAI(option);
        });

        optionContainer.appendChild(backgroundImg);
        optionContainer.appendChild(optionText);
        branchesContainer.appendChild(optionContainer);
      });

      // 添加输入区域（在分支选项下方）
      const inputContainer = document.createElement('div');
      inputContainer.className = 'input-container';
      inputContainer.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 20px;
        width: ${maxWidth + 60}px;
      `;

      // 输入框
      const inputBox = document.createElement('input');
      inputBox.type = 'text';
      inputBox.placeholder = '请输入您的选择...';
      inputBox.style.cssText = `
        flex: 1;
        padding: 12px 15px;
        border: 2px solid var(--gold-3);
        border-radius: 8px;
        background: rgba(244, 232, 193, 0.9);
        color: #2b1e0a;
        font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        outline: none;
        transition: border-color 0.3s ease;
      `;

      inputBox.addEventListener('focus', () => {
        inputBox.style.borderColor = 'var(--gold-4)';
      });

      inputBox.addEventListener('blur', () => {
        inputBox.style.borderColor = 'var(--gold-3)';
      });

      // 确认按钮
      const confirmButton = document.createElement('button');
      confirmButton.textContent = '确认';
      confirmButton.style.cssText = `
        padding: 12px 20px;
        background: linear-gradient(145deg, var(--gold-2), var(--gold-4));
        border: 2px solid var(--gold-3);
        border-radius: 8px;
        color: #000;
        font: 700 16px/1.4 "STKaiti", "KaiTi", "Kaiti SC", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "SimSun", Georgia, serif;
        cursor: pointer;
        transition: all 0.3s ease;
        white-space: nowrap;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      `;

      confirmButton.addEventListener('mouseenter', () => {
        confirmButton.style.background = 'linear-gradient(145deg, var(--gold-3), var(--gold-5))';
        confirmButton.style.transform = 'scale(1.05)';
        confirmButton.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.4)';
      });

      confirmButton.addEventListener('mouseleave', () => {
        confirmButton.style.background = 'linear-gradient(145deg, var(--gold-2), var(--gold-4))';
        confirmButton.style.transform = 'scale(1)';
        confirmButton.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
      });

      confirmButton.addEventListener('click', async () => {
        const inputValue = inputBox.value.trim();
        if (!inputValue) {
          // 输入为空时的提示
          inputBox.style.borderColor = '#ff4444';
          inputBox.placeholder = '请输入内容...';
          setTimeout(() => {
            inputBox.style.borderColor = 'var(--gold-3)';
            inputBox.placeholder = '请输入您的选择...';
          }, 2000);
          return;
        }

        // 禁用确认按钮，防止重复提交
        confirmButton.disabled = true;
        confirmButton.textContent = '发送中...';
        confirmButton.style.background = '#666';
        confirmButton.style.cursor = 'not-allowed';
        inputBox.disabled = true;

        // 调用共享的发送函数
        await sendChoiceToAI(inputValue);
      });

      // 支持回车确认
      inputBox.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          confirmButton.click();
        }
      });

      inputContainer.appendChild(inputBox);
      inputContainer.appendChild(confirmButton);
      branchesContainer.appendChild(inputContainer);

      // 阻止分支容器内的点击事件冒泡到背景
      branchesContainer.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      // 点击背景遮罩（半透明部分）可以退出分支模式
      branchesOverlay.addEventListener('click', (e) => {
        // 如果点击的是背景本身（不是容器内的元素），则退出分支模式
        if (e.target === branchesOverlay) {
          document.body.removeChild(branchesOverlay);
        }
      });

      branchesOverlay.appendChild(branchesContainer);
      document.body.appendChild(branchesOverlay);
    }

    // 更新正文内容（支持托莉娜对话标签）
    async function updateMainText(text) {
      const dialogueText = document.querySelector('.dialogue-text');
      if (!dialogueText) return;

      // 如果正在读档，阻止更新（防止覆盖读档的对话）
      if (window._isLoadingArchiveDialogue) {
        console.log('[LOAD] ⚠️ 阻止 updateMainText 覆盖读档对话');
        return;
      }

      // 解析所有托莉娜对话标签
      const dialogues = parseTolinaDialogues(text);

      if (dialogues.length > 0) {
        // 有多段对话，存储并显示第一段
        currentDialogues = dialogues;
        currentDialogueIndex = 0;
        await showDialogue(0);
      } else {
        // 没有对话标签，直接显示文本（应用打印机效果）
        currentDialogues = [];
        currentDialogueIndex = 0;
        applyTypewriterToDialogue(text, dialogueText);
        // 清空立绘
        const sprite = document.querySelector('.sprite');
        if (sprite) {
          sprite.style.backgroundImage = '';
        }
        // 清空名牌（在名字区中）
        const dialogueNameArea = document.querySelector('.dialogue-name-area');
        if (dialogueNameArea) {
          const nameplate = dialogueNameArea.querySelector('.nameplate');
          if (nameplate) {
            const nameplateTop = nameplate.querySelector('.np-top');
            const nameplateBottom = nameplate.querySelector('.np-bottom');
            if (nameplateTop) nameplateTop.textContent = '';
            if (nameplateBottom) nameplateBottom.textContent = '';
          }
        }
      }
    }

    // 其他视角切换：根据 showingOtherPov 显示正文或其他视角内容，并恢复上次的句子位置
    async function applyOtherPovSwitch() {
      if (!currentLayerOtherPov) return;
      if (showingOtherPov) {
        // 切到其他视角：先保存正文当前句索引，再按保存的其他视角索引显示
        savedMainDialogueIndex = currentDialogueIndex;
        const otherPovDialogues = parseTolinaDialogues(currentLayerOtherPov.otherpov);
        currentDialogues = otherPovDialogues;
        const idx = otherPovDialogues.length > 0
          ? Math.min(savedOtherPovDialogueIndex, otherPovDialogues.length - 1)
          : 0;
        currentDialogueIndex = idx;
        if (otherPovDialogues.length > 0) {
          await showDialogue(idx);
        } else {
          currentDialogues = [];
          currentDialogueIndex = 0;
          const dialogueText = document.querySelector('.dialogue-text');
          const dialogueNameArea = document.querySelector('.dialogue-name-area');
          if (dialogueText) applyTypewriterToDialogue(currentLayerOtherPov.otherpov, dialogueText);
          if (dialogueNameArea) {
            const npBottom = dialogueNameArea.querySelector('.nameplate .np-bottom');
            if (npBottom) npBottom.textContent = '其他视角';
          }
        }
      } else {
        // 切回正文：先保存其他视角当前句索引，再按保存的正文索引显示
        savedOtherPovDialogueIndex = currentDialogueIndex;
        const mainDialogues = parseTolinaDialogues(currentLayerOtherPov.maintext);
        currentDialogues = mainDialogues;
        const idx = mainDialogues.length > 0
          ? Math.min(savedMainDialogueIndex, mainDialogues.length - 1)
          : 0;
        currentDialogueIndex = idx;
        if (mainDialogues.length > 0) {
          await showDialogue(idx);
        } else {
          const dialogueText = document.querySelector('.dialogue-text');
          if (dialogueText) applyTypewriterToDialogue(currentLayerOtherPov.maintext, dialogueText);
        }
      }
    }

    // 根据 currentLayerOtherPov 显示/隐藏左侧「其他视角」切换键，并更新按钮文案
    function updateOtherPovToggleVisibility() {
      const container = document.getElementById('otherpov-toggle-container');
      const btn = document.getElementById('otherpov-toggle-btn');
      if (!container || !btn) return;
      if (currentLayerOtherPov && currentLayerOtherPov.otherpov) {
        container.classList.add('visible');
        btn.textContent = showingOtherPov ? '正文' : '其他视角';
      } else {
        container.classList.remove('visible');
      }
    }

    // 更新分支选项（捕获到新的branch时，不再显示全屏分支选择界面，而是等待对话结束后打开quest界面）
    function updateBranches(branchesText) {
      // 先删除现有的全屏分支选择界面（如果存在）
      const existingOverlay = document.getElementById('branches-overlay');
      if (existingOverlay && existingOverlay.parentNode) {
        document.body.removeChild(existingOverlay);
      }

      // 清空对话框内的分支选项区域
      const branchesContainer = document.getElementById('branches-container');
      const branchesChoices = document.getElementById('branches-choices');
      if (branchesContainer && branchesChoices) {
        branchesChoices.innerHTML = '';
        branchesContainer.classList.remove('has-branches');
      }

      // 如果有新的分支文本，永久替换（直到被下一个新的branch替换）
      if (branchesText && branchesText.trim()) {
        // 永久替换待显示的分支文本
        pendingBranchesText = branchesText;

        // 检查是否还在对话中（有对话且未到达最后一句）
        const isInDialogue = currentDialogues.length > 0 && currentDialogueIndex < currentDialogues.length - 1;

        // 如果已经点击完最后一句，打开quest界面并默认显示选项
        // 如果还在对话中，等待点击完最后一句后由nextDialogue函数打开quest界面
        if (!isInDialogue) {
          // 检查quest界面是否已经打开
          const questOverlay = document.getElementById('current-dialogue-overlay');
          if (!questOverlay) {
            // 如果quest界面未打开，打开它并默认显示选项
            showCurrentDialogueLayer('branches');
          }
        }
        // 如果还在对话中，等待点击完最后一句后由nextDialogue函数打开quest界面（pendingBranchesText已更新）
      }
    }

    // 在snapshots中添加具体时间信息
    async function addTimeToSnapshots(snapshotsText) {
      if (!snapshotsText || !snapshotsText.trim()) {
        return snapshotsText;
      }

      try {
        // 获取当前时间段（早、中、晚等）
        const timePeriod = await getvar('stat_data.系统.时间.当前时间');

        // 获取小时和分钟
        let hour = await getvar('stat_data.系统.时间.小时');
        let minute = await getvar('stat_data.系统.时间.分钟');

        // 如果变量系统中没有小时和分钟，根据时间段计算
        if (hour === null || hour === undefined || minute === null || minute === undefined) {
          // 根据时间段设置默认时间
          const timeDefaults = {
            '早': { hour: 8, minute: 0 },
            '中': { hour: 12, minute: 0 },
            '晚': { hour: 18, minute: 0 },
            '夜': { hour: 21, minute: 0 },
            '午夜': { hour: 0, minute: 0 }
          };

          const defaultTime = timeDefaults[timePeriod] || timeDefaults['早'];
          hour = defaultTime.hour;
          minute = defaultTime.minute;
        }

        // 确保是数字类型
        hour = parseInt(hour, 10) || 0;
        minute = parseInt(minute, 10) || 0;

        // 格式化时间为两位数
        const hourStr = hour.toString().padStart(2, '0');
        const minuteStr = minute.toString().padStart(2, '0');
        const timeStr = `${hourStr}:${minuteStr}`;

        // 检查是否已经包含时间格式（避免重复添加）
        const hasTimeFormat = /\d{2}:\d{2}/.test(snapshotsText);
        if (hasTimeFormat) {
          return snapshotsText; // 如果已经有时间，直接返回
        }

        // 尝试使用逗号分隔格式解析（格式：天数,星期,时间段,时间,描述）
        const parts = snapshotsText.split(',');
        if (parts.length >= 3) {
          // 使用逗号分隔格式
          // 如果第3部分是时间段，且第4部分不存在或不是时间格式，则插入时间
          if (parts.length === 3) {
            // 只有3部分：天数,星期,时间段 - 需要添加时间和描述
            parts.push(timeStr);
            return parts.join(',');
          } else if (parts.length === 4) {
            // 有4部分：检查第4部分是否是时间
            const part4 = parts[3].trim();
            if (/\d{2}:\d{2}/.test(part4)) {
              // 第4部分是时间，已经有时间了
              return snapshotsText;
            } else {
              // 第4部分是描述，需要在时间段后插入时间
              const timePart = timeStr;
              const descPart = part4;
              parts[3] = timePart;
              parts.push(descPart);
              return parts.join(',');
            }
          } else {
            // 已经有5部分或更多，检查第4部分是否是时间
            const part4 = parts[3].trim();
            if (/\d{2}:\d{2}/.test(part4)) {
              // 第4部分是时间，已经有时间了
              return snapshotsText;
            } else {
              // 第4部分不是时间，需要在时间段后插入时间
              parts.splice(3, 0, timeStr);
              return parts.join(',');
            }
          }
        } else {
          // 兼容旧格式：使用正则表达式解析
          let result = snapshotsText;

          // 时间段匹配模式（按优先级排序，先匹配长的）
          // 注意：需要匹配时间段后可能已经存在的时间格式（空格或逗号分隔）
          const timePatterns = [
            { pattern: /(清晨|早上|早晨)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '早' },
            { pattern: /(中午|正午)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '中' },
            { pattern: /(下午)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '下午' },
            { pattern: /(傍晚|黄昏)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '傍晚' },
            { pattern: /(晚上|夜晚)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '晚' },
            { pattern: /(深夜|午夜)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '深夜' },
            { pattern: /(早)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '早' },
            { pattern: /(中)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '中' },
            { pattern: /(晚)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '晚' },
            { pattern: /(夜)(?:\s+|\s*,\s*)(\d{2}:\d{2})?(?![:\d\s,])/g, value: '夜' }
          ];

          let timeAdded = false;

          // 尝试匹配时间段并添加时间（使用逗号分隔）
          for (const timePattern of timePatterns) {
            if (timePattern.pattern.test(result)) {
              // 在匹配的时间段后添加时间（使用逗号分隔）
              result = result.replace(timePattern.pattern, (match) => {
                // 检查后面是否已经有时间格式
                if (!/\d{2}:\d{2}/.test(match)) {
                  // 如果时间段后没有时间，添加时间（使用逗号分隔）
                  return `${match.replace(/\s+\d{2}:\d{2}/, '').replace(/\s*,\s*\d{2}:\d{2}/, '')},${timeStr}`;
                }
                return match;
              });
              timeAdded = true;
              break; // 只添加一次
            }
          }

          // 如果没有找到时间段，但snapshots中有当前时间段，也添加时间
          if (!timeAdded && timePeriod) {
            const simplePattern = new RegExp(`(${timePeriod})(?:\\s+|\\s*,\\s*)(\\d{2}:\\d{2})?(?![\\s:\\d,])`, 'g');
            if (simplePattern.test(result)) {
              result = result.replace(simplePattern, (match) => {
                // 如果已经有时间格式，不重复添加
                if (!/\d{2}:\d{2}/.test(match)) {
                  // 使用逗号分隔
                  return `${match},${timeStr}`;
                }
                return match;
              });
              timeAdded = true;
            }
          }

          return result;
        }
      } catch (error) {
        console.warn('添加时间到snapshots失败:', error);
        return snapshotsText; // 失败时返回原始文本
      }
    }

    // 更新快照（不显示快照消息，直接隐藏）
    async function updateSnapshots(snapshotsText, addTime = false) {
      const snapshotsContainer = document.getElementById('snapshots-container');
      const snapshotsContent = document.getElementById('snapshots-content');

      if (!snapshotsContainer || !snapshotsContent) return snapshotsText;

      // 如果需要添加时间信息，则添加
      let snapshotsWithTime = snapshotsText;
      if (addTime && snapshotsText) {
        snapshotsWithTime = await addTimeToSnapshots(snapshotsText);
      }

      // 清空并隐藏快照（不显示快照消息）
      snapshotsContent.textContent = '';
      snapshotsContainer.classList.remove('has-snapshots');

      // 返回snapshots（如果添加了时间则返回带时间的版本）
      return snapshotsWithTime;
    }

    // 更新变量（直接修改MVU，不显示变量更新）
    // 更新变量（优先使用 ERA，回退到 MVU）
    async function updateVariables(variablesText) {
      const variablesContainer = document.getElementById('variables-container');
      const variablesContent = document.getElementById('variables-content');

      if (variablesContainer && variablesContent) {
        // 清空并隐藏变量
        variablesContent.textContent = '';
        variablesContainer.classList.remove('has-variables');
      }

      // 如果没有变量文本，直接返回
      if (!variablesText || !variablesText.trim()) {
        return;
      }

      try {
        // 解析variables文本：支持每行一条或多条（按 ); 拆），格式为 _.set('路径', 值) / _.set('路径', 旧值, 新值) / _.add('路径', 值) 或 "路径: 值"
        const parsedVars = {};
        const variablePaths = []; // 保存变量路径，用于后续显示
        const lines = variablesText.trim().split('\n');

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine) continue;
          // 同一行可能有多条 _.set/_.add（如 _.set('系统.时间.分钟',0,15);_.add('托莉娜.基础.性欲值', 2);），按 ); 拆成多条再解析
          const statements = trimmedLine.split(/\)\s*;\s*/).map(s => s.trim()).filter(Boolean);
          for (const rawStmt of statements) {
            const stmt = rawStmt.endsWith(')') ? rawStmt : rawStmt + ')';

          let path = null;
          let value = null;
          let isAdd = false; // 标记是否为 _.add 操作

          // 尝试匹配 _.set('路径', 值) / _.set('路径', 旧值, 新值) / _.add('路径', 值)；路径可带或不带 stat_data. 前缀（如 '系统.时间.分钟' 或 'stat_data.系统.时间.分钟'）
          const setMatch = stmt.match(/^_\.(set|add)\s*\(\s*['"]([^'"]+)['"]\s*,\s*(.+?)\s*\)\s*;?\s*$/);
          if (setMatch) {
            isAdd = setMatch[1] === 'add';
            path = setMatch[2].trim();
            let rawValue = setMatch[3].trim();
            // _.set('路径', 旧值, 新值) 三参数时，取最后一个参数作为要设置的值（与状态变量说明一致）
            if (setMatch[1] === 'set' && rawValue.includes(',')) {
              const parts = rawValue.split(',').map(s => s.trim());
              if (parts.length >= 2) rawValue = parts[parts.length - 1];
            }
            // 解析值（可能是字符串、数字、布尔值）
            if ((rawValue.startsWith('"') && rawValue.endsWith('"')) ||
                (rawValue.startsWith("'") && rawValue.endsWith("'"))) {
              // 字符串值，移除引号
              value = rawValue.slice(1, -1);
            } else if (rawValue === 'true') {
              value = true;
            } else if (rawValue === 'false') {
              value = false;
            } else {
              // 尝试解析为数字
              const numValue = parseFloat(rawValue);
              if (!isNaN(numValue) && isFinite(numValue)) {
                if (rawValue.includes('.') || rawValue.includes('e') || rawValue.includes('E')) {
                  value = numValue;
                } else {
                  value = parseInt(rawValue, 10);
                }
              } else {
                // 无法解析，作为字符串处理
                value = rawValue;
              }
            }
          } else {
            // 支持 "路径: 值" 或 "路径= 值" 格式
            const match = stmt.match(/^([^\s:]+(?:\.[^\s:]+)*)\s*[:=]\s*(.+)$/);
            if (match) {
              path = match[1].trim();
              const rawValue = match[2].trim();

              // 尝试转换值的类型
              const numValue = parseFloat(rawValue);
              if (!isNaN(numValue) && isFinite(numValue) && rawValue.trim() !== '') {
                if (rawValue.includes('.') || rawValue.includes('e') || rawValue.includes('E')) {
                  value = numValue;
                } else {
                  value = parseInt(rawValue, 10);
                }
              } else if (rawValue === 'true' || rawValue === 'false') {
                value = rawValue === 'true';
              } else if ((rawValue.startsWith('"') && rawValue.endsWith('"')) ||
                         (rawValue.startsWith("'") && rawValue.endsWith("'"))) {
                value = rawValue.slice(1, -1);
              } else {
                value = rawValue;
              }
            }
          }

          if (path && value !== null) {
            // 移除 stat_data. 前缀（ERA 使用纯净路径）
            if (path.startsWith('stat_data.')) {
              path = path.substring('stat_data.'.length);
            }
            // 兼容短路径：系统.分钟/小时/星期/已经过天数/当前时间 → 系统.时间.xxx（实际存储位置）
            const timePathAlias = {
              '系统.分钟': '系统.时间.分钟',
              '系统.小时': '系统.时间.小时',
              '系统.星期': '系统.时间.星期',
              '系统.已经过天数': '系统.时间.已经过天数',
              '系统.当前时间': '系统.时间.当前时间'
            };
            if (timePathAlias[path]) path = timePathAlias[path];

            // 如果是 _.add 操作，需要先获取当前值
            if (isAdd) {
              // 获取当前变量快照（从最后对话层或ERA缓存）
              const lastLayer = getLastDialogueLayer();
              let currentVars = null;

              if (lastLayer && lastLayer.varsSnapshot) {
                currentVars = lastLayer.varsSnapshot;
              } else if (ERA.currentVars) {
                currentVars = ERA.currentVars;
              } else if (ERA.cache.vars) {
                currentVars = ERA.cache.vars;
              }

              // 获取当前值
              const currentValue = currentVars ? getNestedValue(currentVars, path) : undefined;

              // 根据类型进行加法操作
              if (typeof value === 'number' && typeof currentValue === 'number') {
                // 数字相加
                value = currentValue + value;
              } else if (typeof value === 'string' && typeof currentValue === 'string') {
                // 字符串拼接
                value = currentValue + value;
              } else if (currentValue === undefined || currentValue === null) {
                // 如果当前值不存在，直接使用新值
                // value 保持不变
              } else {
                // 类型不匹配，尝试转换为数字相加
                const numCurrent = parseFloat(currentValue);
                const numNew = parseFloat(value);
                if (!isNaN(numCurrent) && !isNaN(numNew)) {
                  value = numCurrent + numNew;
                } else {
                  // 无法相加，使用新值（覆盖）
                  // value 保持不变
                }
              }
            }

            // 使用自定义的 set 方法构建嵌套对象结构
            setNestedValue(parsedVars, path, value);
            variablePaths.push(path); // 保存路径
          } else {
            warnWithTag('VAR', `无法解析变量行，已跳过: ${stmt}`);
          }
          }
        }

        if (Object.keys(parsedVars).length === 0) {
          warnWithTag('VAR', '没有有效的变量需要更新');
          return;
        }

        // 使用 ERA 的 updateByObject 更新变量（这是 ERA 的标准更新方式）
        if (!ERA.initialized) {
          warnWithTag('VAR', 'ERA 未初始化，尝试初始化...');
          ERA.init();
        }

        // 通过 ERA 事件系统更新变量
        ERA.updateByObject(parsedVars);
        logWithTag('ERA', `变量更新已通过 ERA 发送 (${Object.keys(parsedVars).length} 个变量):`, parsedVars);

        // 立即在本地合并 parsedVars，否则 getvar / 体力条 / 同步 仍会读到旧值（不依赖 era:writeDone 回包）
        (function applyParsedVarsLocally() {
          const lastLayer = getLastDialogueLayer();
          const targets = [];
          if (ERA.currentVars) targets.push(ERA.currentVars);
          else {
            ERA.currentVars = ERA.defaultVars ? JSON.parse(JSON.stringify(ERA.defaultVars)) : {};
            targets.push(ERA.currentVars);
          }
          if (ERA.cache && ERA.cache.vars) targets.push(ERA.cache.vars);
          else if (ERA.cache) {
            ERA.cache.vars = ERA.currentVars ? JSON.parse(JSON.stringify(ERA.currentVars)) : {};
            targets.push(ERA.cache.vars);
          }
          if (lastLayer && lastLayer.varsSnapshot) targets.push(lastLayer.varsSnapshot);
          variablePaths.forEach(path => {
            const val = getNestedValue(parsedVars, path);
            if (val !== undefined) targets.forEach(t => setNestedValue(t, path, val));
          });
          if (ERA.cache) ERA.cache.timestamp = Date.now();
        })();

        // 同步到 ST 聊天变量，供下次生成时 prompt 中 {{get_chat_variable::stat_data.xxx}} 使用（必须 await 确保在下次生成前已写入）
        await syncVariablesToST().catch(e => { console.warn('[VAR] 同步变量到 ST 失败', e); });

        // 等待变量更新完成后，从 ERA 系统读取当前值并显示在变量区域
        // 延迟一下确保变量已更新
        setTimeout(async () => {
          try {
            // 获取当前变量快照
            const lastLayer = getLastDialogueLayer();
            let varsSnapshot = null;

            if (lastLayer && lastLayer.varsSnapshot) {
              varsSnapshot = lastLayer.varsSnapshot;
            } else if (ERA.currentVars) {
              varsSnapshot = ERA.currentVars;
            } else {
              varsSnapshot = ERA.defaultVars;
            }

            // 构建显示文本：显示变量路径和对应的值
            let displayText = '';
            for (const path of variablePaths) {
              const currentValue = getNestedValue(varsSnapshot, path);
              // 格式化显示：路径: 值
              displayText += `${path}: ${currentValue !== null && currentValue !== undefined ? currentValue : '(未定义)'}\n`;
            }

            // 更新变量区域显示
            if (variablesContainer && variablesContent) {
              variablesContent.textContent = displayText.trim();
              variablesContainer.classList.add('has-variables');
              logWithTag('VAR', '变量区域已更新显示');
            }
          } catch (error) {
            errorWithTag('VAR', '更新变量显示失败', error);
          }
        }, 100); // 延迟100ms确保变量已更新

      } catch (error) {
        errorWithTag('VAR', '更新变量失败', error);
      }
    }

    // 记录对话层（AI回复，奇数层）- 集成 ERA
    async function recordDialogueLayer(parsed) {
      try {
        // 确保对话层永远是奇数（1, 3, 5, 7...）
        if (currentDialogueLayer === 0) {
          // 第一层：直接设置为 1
          currentDialogueLayer = 1;
        } else {
          // 后续层：每次+2，确保保持奇数
          currentDialogueLayer += 2;
        }

        // 验证层数是奇数（防御性检查）
        if (currentDialogueLayer % 2 === 0) {
          errorWithTag('HIST', `警告：对话层应该是奇数，但得到 ${currentDialogueLayer}，已修正`);
          currentDialogueLayer = currentDialogueLayer + 1; // 修正为奇数
        }

        // 获取当前变量快照
        // 当前运行时值就是最后对话层快照，所以新对话层应该基于当前的 ERA.currentVars
        let currentVarsSnapshot = null;

        // 第一层使用默认变量
        if (currentDialogueLayer === 1) {
          currentVarsSnapshot = JSON.parse(JSON.stringify(ERA.defaultVars));
          logWithTag('HIST', '第一层使用默认变量数据');
        } else if (ERA.currentVars) {
          // 其他层：优先使用 ERA.currentVars（它应该就是最后对话层的快照）
          currentVarsSnapshot = JSON.parse(JSON.stringify(ERA.currentVars));
          logWithTag('HIST', '使用当前运行时值（最后对话层快照）作为新对话层快照');
        } else {
          // 如果 ERA.currentVars 不存在，尝试从 ERA 获取
          try {
            currentVarsSnapshot = await ERA.getCurrentVars();
            if (!currentVarsSnapshot) {
              // 如果 ERA 获取失败，使用默认值
              currentVarsSnapshot = JSON.parse(JSON.stringify(ERA.defaultVars));
            }
          } catch (e) {
            errorWithTag('HIST', '获取变量快照失败', e);
            currentVarsSnapshot = JSON.parse(JSON.stringify(ERA.defaultVars));
          }
        }

        // 创建新对话层后，更新 ERA.currentVars 使其指向新对话层的快照
        // 这样当前运行时值就始终等于最后对话层快照

        const dialogueLayer = {
          id: crypto.randomUUID(),
          layer: currentDialogueLayer, // 对话层数（奇数）
          timestamp: new Date().toISOString(),
          maintext: parsed.maintext || '',
          otherpov: parsed.otherpov || '',
          branches: parsed.branches || '',
          snapshots: parsed.snapshots || '',
          variables: parsed.variables || '',
          varsSnapshot: currentVarsSnapshot ? JSON.parse(JSON.stringify(currentVarsSnapshot)) : null // ERA 变量快照
        };

        dialogueLayers.push(dialogueLayer);
        if (parsed.otherpov && parsed.otherpov.trim()) {
          currentLayerOtherPov = { maintext: parsed.maintext || '', otherpov: parsed.otherpov.trim() };
          showingOtherPov = false;
          savedMainDialogueIndex = 0;
          savedOtherPovDialogueIndex = 0;
        } else {
          currentLayerOtherPov = null;
          showingOtherPov = false;
        }

        // 更新 ERA.currentVars 使其指向新对话层的快照（当前运行时值 = 最后对话层快照）
        if (dialogueLayer.varsSnapshot) {
          ERA.currentVars = dialogueLayer.varsSnapshot;
          ERA.cache.vars = dialogueLayer.varsSnapshot;
          ERA.cache.timestamp = Date.now();
          logWithTag('HIST', '已更新 ERA.currentVars 指向新对话层快照（当前运行时值 = 最后对话层快照）');
        }
        logWithTag('HIST', `记录对话层 ${currentDialogueLayer}:`, dialogueLayer);
      } catch (error) {
        errorWithTag('HIST', '记录对话层失败', error);
      }
    }

    // 记录玩家输入（偶数层，可选，用于完整历史记录）
    function recordPlayerInput(inputText) {
      // 确保玩家输入层永远是偶数（2, 4, 6, 8...）
      // 玩家输入层 = 当前对话层 + 1（因为对话层是奇数，+1后是偶数）
      let playerLayerNum = currentDialogueLayer + 1;

      // 验证层数是偶数（防御性检查）
      if (playerLayerNum % 2 !== 0) {
        errorWithTag('HIST', `警告：玩家输入层应该是偶数，但得到 ${playerLayerNum}，已修正`);
        playerLayerNum = playerLayerNum + 1; // 修正为偶数
      }

      const playerLayer = {
        id: crypto.randomUUID(),
        layer: playerLayerNum, // 偶数层
        timestamp: new Date().toISOString(),
        playerInput: inputText,
        type: 'player'
      };
      dialogueLayers.push(playerLayer);
      logWithTag('HIST', `记录玩家输入层 ${playerLayer.layer}:`, playerLayer);
    }

    // 获取最后对话层（最高奇数层）
    function getLastDialogueLayer() {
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

      // 验证返回的层是奇数（防御性检查）
      if (lastLayer && lastLayer.layer % 2 !== 1) {
        errorWithTag('HIST', `警告：最后对话层应该是奇数，但得到 ${lastLayer.layer}`);
      }

      return lastLayer;
    }

    // 处理接收到的消息内容
    async function processMessage(content) {
      // 在控制台输出解析信息（无论通过什么方式调用）
      console.log('═══════════════════════════════════════════════════════');
      console.log('📥 processMessage 被调用');
      console.log('═══════════════════════════════════════════════════════');
      console.log('原始内容:', content);
      console.log('───────────────────────────────────────────────────────');

      const parsed = parseTags(content);
      console.log('解析结果:', parsed);
      console.log('───────────────────────────────────────────────────────');

      // 如果正在读档，阻止 processMessage 覆盖读档对话
      if (window._isLoadingArchiveDialogue) {
        console.log('[LOAD] ⚠️ 阻止 processMessage 覆盖读档对话');
        return;
      }

      if (parsed.maintext) {
        const dialogues = parseTolinaDialogues(parsed.maintext);
        console.log(`✅ 解析到 ${dialogues.length} 段对话:`);
        dialogues.forEach((dialogue, index) => {
          console.log(`  对话 ${index + 1}:`, {
            角色: dialogue.character,
            表情: dialogue.expression,
            对话: dialogue.dialogue,
            背景: dialogue.background,
            立绘标签: dialogue.baseKey
          });
        });
      } else {
        console.log('⚠️ 没有对话文本 (maintext)');
      }

      if (parsed.branches) {
        console.log('✅ 分支选项:', parsed.branches);
      }

      if (parsed.variables) {
        console.log('✅ 变量更新:', parsed.variables);
      }

      if (parsed.snapshots) {
        console.log('✅ 快照:', parsed.snapshots);
      }

      console.log('═══════════════════════════════════════════════════════');

      // 捕获到AI回复后，检测并控制 UID
      await checkAndControlUIDs();

      // 更新正文
      if (parsed.maintext) {
        // 解析对话并处理CG
        const dialogues = parseTolinaDialogues(parsed.maintext);
        // 处理最后一个对话的CG（如果有）
        if (dialogues.length > 0) {
          const lastDialogue = dialogues[dialogues.length - 1];
          if (lastDialogue.cg) {
            if (lastDialogue.cg.isStop) {
              // 停止显示该CG组的CG
              hideCG(lastDialogue.cg.groupName);
            } else {
              // 显示指定CG组的CG
              showCG(lastDialogue.cg.groupName, lastDialogue.cg.cgName);
            }
          }
        }
        await updateMainText(parsed.maintext);
      }

      // 更新分支选项
      if (parsed.branches) {
        updateBranches(parsed.branches);
      } else {
        updateBranches('');
      }

      // 更新快照（添加时间信息）；支持竖线分隔格式（天数|星期几|小时:分钟|总结），会先规范为逗号分隔
      const normalizedSnapshots = normalizeSnapshotsText(parsed.snapshots || '');
      let snapshotsWithTime = normalizedSnapshots || '';
      if (normalizedSnapshots) {
        snapshotsWithTime = await updateSnapshots(normalizedSnapshots, true);
      } else {
        await updateSnapshots('', true);
      }

      // 更新变量
      if (parsed.variables) {
        await updateVariables(parsed.variables);
      } else {
        await updateVariables('');
      }

      // 记录对话层（用于存档，使用带时间的snapshots）
      const parsedWithTime = {
        ...parsed,
        snapshots: snapshotsWithTime
      };
      await recordDialogueLayer(parsedWithTime);

      // 自动存档（保存最后一个对话）
      try {
        await autoSaveCurrentDialogue();
      } catch (e) {
        errorWithTag('AUTOSAVE', '自动存档失败', e);
      }

      // 变量更新后，更新体力条和时间天气系统
      try {
        await updateStaminaBar();
        await updateTimeWeatherSystem();
      } catch (e) {
        errorWithTag('MSG', '更新体力条和时间系统失败', e);
      }

      updateOtherPovToggleVisibility();

      logWithTag('MSG', '✅ 消息处理完成');
    }

    // 构建变量说明文本（包含所有变量及其含义、当前值）
    function buildVariablesDescription() {
      const vars = ERA.currentVars || ERA.defaultVars;
      let description = '## 游戏变量说明\n\n';

      // 计算当前对话轮次
      const currentRound = dialogueLayers.length > 0 ? Math.floor((currentDialogueLayer + 1) / 2) : 0;
      description += `**当前对话轮次：第${currentRound}轮对话**\n\n`;

      // 系统变量
      description += '### 系统变量\n';
      const systemVars = [
        { path: 'stat_data.系统.时间.已经过天数', name: '已经过天数', desc: '游戏已进行的天数（数字）', value: getNestedValue(vars, '系统.时间.已经过天数') },
        { path: 'stat_data.系统.时间.当前时间', name: '当前时间', desc: '当前时间段（"早"、"中"、"晚"、"夜"、"午夜"）', value: getNestedValue(vars, '系统.时间.当前时间') },
        { path: 'stat_data.系统.时间.小时', name: '小时', desc: '当前小时（0-23）', value: getNestedValue(vars, '系统.时间.小时') },
        { path: 'stat_data.系统.时间.分钟', name: '分钟', desc: '当前分钟（0-59）', value: getNestedValue(vars, '系统.时间.分钟') },
        { path: 'stat_data.系统.时间.星期', name: '星期', desc: '当前星期（"星期一"到"星期日"）', value: getNestedValue(vars, '系统.时间.星期') },
        { path: 'stat_data.系统.体力.当前体力值', name: '当前体力值', desc: '当前体力值（0-100）', value: getNestedValue(vars, '系统.体力.当前体力值') }
      ];

      systemVars.forEach(v => {
        const valueStr = v.value !== null && v.value !== undefined ? String(v.value) : '未设置';
        description += `- \`${v.path}\` - ${v.desc} **当前值：${valueStr}**\n`;
      });
      description += '\n';

      // 托莉娜基础变量
      description += '### 托莉娜基础变量\n';
      const torinaBaseVars = [
        { path: 'stat_data.托莉娜.基础.性欲值', name: '性欲值', desc: '性欲值（0-100，超过100时溢出部分转换为堕落值）', value: getNestedValue(vars, '托莉娜.基础.性欲值') },
        { path: 'stat_data.托莉娜.基础.服装', name: '服装', desc: '当前服装（常服/暴露常服/魅魔常服/魔王服/女仆装/浴巾）', value: getNestedValue(vars, '托莉娜.基础.服装') }
      ];

      torinaBaseVars.forEach(v => {
        const valueStr = v.value !== null && v.value !== undefined ? String(v.value) : '未设置';
        description += `- \`${v.path}\` - ${v.desc} **当前值：${valueStr}**\n`;
      });
      description += '\n';

      // 托莉娜Hstate变量
      description += '### 托莉娜Hstate变量\n';
      const torinaHstateVars = [
        { path: 'stat_data.托莉娜.Hstate.表.总表.现时魔力', name: '现时魔力', desc: '当前魔力值（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.现时魔力') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.现时魔力需求', name: '现时魔力需求', desc: '当前魔力需求（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.现时魔力需求') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.从你吸取魔力次数', name: '从你吸取魔力次数', desc: '从玩家吸取魔力的次数（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.从你吸取魔力次数') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.从你吸取魔力总量', name: '从你吸取魔力总量', desc: '从玩家吸取的魔力总量（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.从你吸取魔力总量') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.与你高潮的次数', name: '与你高潮的次数', desc: '与玩家高潮的次数（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.与你高潮的次数') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.因为其他原因被你玩弄至高潮', name: '因为其他原因被你玩弄至高潮', desc: '除外：因你小穴/屁穴/胸部高潮等已有专项（不显示在 hstatus 主界面）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.因为其他原因被你玩弄至高潮') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.因为其他原因吸取你魔力', name: '因为其他原因吸取你魔力', desc: '除外：接吻/乳交/小穴/屁穴吸取等已有专项（不显示在 hstatus 主界面）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.因为其他原因吸取你魔力') },
        { path: 'stat_data.托莉娜.Hstate.表.总表.因为其他原因吸取你魔力次数', name: '因为其他原因吸取你魔力次数', desc: '除外：口交/足交/接吻/颜射/乳交/性交/肛交等已有专项（不显示在 hstatus 主界面）', value: getNestedValue(vars, '托莉娜.Hstate.表.总表.因为其他原因吸取你魔力次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.与你口交次数', name: '与你口交次数', desc: '与玩家口交次数（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.与你口交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.与你足交次数', name: '与你足交次数', desc: '与玩家足交次数（数字）', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.与你足交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.与你接吻获得的魔力量', name: '与你接吻获得的魔力量', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.与你接吻获得的魔力量') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.与你接吻次数', name: '与你接吻次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.与你接吻次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.被你深喉次数', name: '被你深喉次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.被你深喉次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.被你颜射次数', name: '被你颜射次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.被你颜射次数') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.口中你精液量', name: '口中你精液量', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.口中你精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.头部.吞下的你精液量', name: '吞下的你精液量', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.头部.吞下的你精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.胸部.与你乳交次数', name: '与你乳交次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.胸部.与你乳交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.胸部.胸部被你爱抚次数', name: '胸部被你爱抚次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.胸部.胸部被你爱抚次数') },
        { path: 'stat_data.托莉娜.Hstate.表.胸部.因为你胸部高潮次数', name: '因为你胸部高潮次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.胸部.因为你胸部高潮次数') },
        { path: 'stat_data.托莉娜.Hstate.表.胸部.为你乳夹口交次数', name: '为你乳夹口交次数', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.胸部.为你乳夹口交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.胸部.乳交吸取你魔力总量', name: '乳交吸取你魔力总量', desc: '', value: getNestedValue(vars, '托莉娜.Hstate.表.胸部.乳交吸取你魔力总量') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.与你性交次数', name: '与你性交次数', desc: '与玩家阴道性交次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.与你性交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.小穴被你爱抚次数', name: '小穴被你爱抚次数', desc: '小穴被玩家爱抚次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.小穴被你爱抚次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.因你小穴高潮次数', name: '因你小穴高潮次数', desc: '因玩家小穴高潮次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.因你小穴高潮次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.小穴吸取你的魔力总量', name: '小穴吸取你的魔力总量', desc: '小穴吸取玩家魔力总量', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.小穴吸取你的魔力总量') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.与你肛交次数', name: '与你肛交次数', desc: '与玩家肛交次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.与你肛交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.屁穴被你爱抚次数', name: '屁穴被你爱抚次数', desc: '屁穴被玩家爱抚次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.屁穴被你爱抚次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.因你屁穴高潮次数', name: '因你屁穴高潮次数', desc: '因玩家屁穴高潮次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.因你屁穴高潮次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.屁穴吸取你的魔力总量', name: '屁穴吸取你的魔力总量', desc: '屁穴吸取玩家魔力总量', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.屁穴吸取你的魔力总量') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.被你外射次数', name: '被你外射次数', desc: '被玩家外射次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.被你外射次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.被你内射次数', name: '被你内射次数', desc: '被玩家内射次数', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.被你内射次数') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.被你射入精液总量', name: '被你射入精液总量', desc: '被玩家射入精液总量', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.被你射入精液总量') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.子宫内你的精液量', name: '子宫内你的精液量', desc: '子宫内玩家精液量', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.子宫内你的精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.阴部.直肠内你的精液量', name: '直肠内你的精液量', desc: '直肠内玩家精液量', value: getNestedValue(vars, '托莉娜.Hstate.表.阴部.直肠内你的精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.足部.与你足交次数', name: '与你足交次数', desc: '与玩家足交次数', value: getNestedValue(vars, '托莉娜.Hstate.表.足部.与你足交次数') },
        { path: 'stat_data.托莉娜.Hstate.表.足部.被你足部射精次数', name: '被你足部射精次数', desc: '被玩家足部射精次数', value: getNestedValue(vars, '托莉娜.Hstate.表.足部.被你足部射精次数') },
        { path: 'stat_data.托莉娜.Hstate.表.足部.足部现时你的精液量', name: '足部现时你的精液量', desc: '足部当前玩家精液量', value: getNestedValue(vars, '托莉娜.Hstate.表.足部.足部现时你的精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.足部.总足部被你射精量', name: '总足部被你射精量', desc: '足部累计被玩家射精量', value: getNestedValue(vars, '托莉娜.Hstate.表.足部.总足部被你射精量') },
        { path: 'stat_data.托莉娜.Hstate.表.精液状态.当前胸部精液量', name: '当前胸部精液量', desc: '当前胸部精液量（不显示在 hstatus）', value: getNestedValue(vars, '托莉娜.Hstate.表.精液状态.当前胸部精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.精液状态.当前腹部精液量', name: '当前腹部精液量', desc: '当前腹部精液量（不显示在 hstatus）', value: getNestedValue(vars, '托莉娜.Hstate.表.精液状态.当前腹部精液量') },
        { path: 'stat_data.托莉娜.Hstate.表.精液状态.当前腿部精液量', name: '当前腿部精液量', desc: '当前腿部精液量（不显示在 hstatus）', value: getNestedValue(vars, '托莉娜.Hstate.表.精液状态.当前腿部精液量') }
      ];

      torinaHstateVars.forEach(v => {
        const valueStr = v.value !== null && v.value !== undefined ? String(v.value) : '未设置';
        description += `- \`${v.path}\` - ${v.desc} **当前值：${valueStr}**\n`;
      });
      description += '\n';

      // 变量更新格式说明
      description += '### 变量更新格式\n';
      description += '使用控制台指令格式更新变量：\n';
      description += '- `_.add(\'变量路径\', 数值)`: 用于数值增减（如性欲值、堕落值、体力值等）\n';
      description += '- `_.set(\'变量路径\', 值)`: 用于直接设置值（文本、布尔值、特定数值）\n';
      description += '示例：\n';
      description += '- `_.add(\'托莉娜.基础.性欲值\', 10)` - 性欲值增加10\n';
      description += '- `_.set(\'stat_data.系统.时间.当前时间\', \'早\')` - 设置时间为"早"\n\n';

      return description;
    }

    // 构建对话历史文本（按轮次倒序）
    function buildDialogueHistory() {
      if (dialogueLayers.length === 0) {
        return '## 对话历史\n\n暂无对话记录。\n\n';
      }

      // 计算当前对话轮次
      const currentRound = Math.floor((currentDialogueLayer + 1) / 2);

      let history = `## 对话历史\n\n`;
      history += `**当前对话轮次：第${currentRound}轮对话**\n\n`;
      history += '对话轮次说明：每轮对话包含AI回复（奇数层）和玩家输入（偶数层）。\n\n';

      // 按轮次分组对话层
      const rounds = {};
      dialogueLayers.forEach(layer => {
        const round = Math.floor((layer.layer + 1) / 2);
        if (!rounds[round]) {
          rounds[round] = [];
        }
        rounds[round].push(layer);
      });

      // 按轮次倒序排列（最新的在前）
      const sortedRounds = Object.keys(rounds).sort((a, b) => parseInt(b) - parseInt(a));

      sortedRounds.forEach(roundNum => {
        const round = parseInt(roundNum);
        const layers = rounds[roundNum].sort((a, b) => a.layer - b.layer); // 层内按顺序排列

        history += `### 第${round}轮对话\n\n`;

        // 先显示玩家输入，再显示AI回复
        layers.forEach(layer => {
          if (layer.type === 'player') {
            // 玩家输入
            history += `**玩家输入：**\n${layer.playerInput || '(无内容)'}\n\n`;
          }
        });

        layers.forEach(layer => {
          if (layer.type !== 'player') {
            // AI回复
            if (layer.maintext) {
              history += `**AI回复：**\n${layer.maintext}\n\n`;
            }
            // 分支选项不发送给AI
            // if (layer.branches) {
            //   history += `**分支选项：**\n${layer.branches}\n\n`;
            // }
            if (layer.snapshots) {
              history += `**快照：**\n${layer.snapshots}\n\n`;
            }
          }
        });

        history += '---\n\n';
      });

      return history;
    }

    // 从字符串中移除纯爱阶段 Request 标签，仅用于前端展示（不发给 AI 的内容可保留标签）
    function stripPureLoveRequestTag(text) {
      if (typeof text !== 'string') return text;
      return text.replace(/<Request:\s*托莉娜当前性欲为\d+，强制变身为阶段\d+>/g, '').trim();
    }

    // 纯爱模式：根据当前性欲与昼夜，返回要追加到 user 输入后的 <Request: 托莉娜当前性欲为X，强制变身为阶段Y>（或不追加）
    // 规则：性欲<25 强制阶段1；性欲>50 晚上有概率切阶段3/4；性欲>80 白天也有概率切阶段3/4；性欲越高切换概率与阶段4比例越大
    async function getPureLoveStageRequestSuffix() {
      if (!isLoveRouteStart) return '';
      try {
        const lust = await getvar('stat_data.托莉娜.基础.性欲值');
        const hour = await getvar('stat_data.系统.时间.小时');
        const lustNum = parseInt(lust, 10) || 0;
        const hourNum = parseInt(hour, 10) ?? 8;
        const isDaytime = hourNum >= 6 && hourNum < 18; // 6:00-17:59 为白天

        if (lustNum < 25) return `<Request: 托莉娜当前性欲为${lustNum}，强制变身为阶段1>`;
        if (lustNum >= 80 && isDaytime) {
          const pSwitch = ((lustNum - 80) / 20) * 0.6;
          if (Math.random() < pSwitch) {
            const p4 = (lustNum - 80) / 20;
            const stage = Math.random() < p4 ? 4 : 3;
            return `<Request: 托莉娜当前性欲为${lustNum}，强制变身为阶段${stage}>`;
          }
        }
        if (lustNum > 50 && !isDaytime) {
          const pSwitch = ((lustNum - 50) / 50) * 0.7;
          if (Math.random() < pSwitch) {
            const p4 = (lustNum - 50) / 50;
            const stage = Math.random() < p4 ? 4 : 3;
            return `<Request: 托莉娜当前性欲为${lustNum}，强制变身为阶段${stage}>`;
          }
        }
      } catch (e) {
        console.warn('[纯爱] 获取性欲/时间失败，不追加阶段请求', e);
      }
      return '';
    }

    // 构建完整的提示词（按照优先级顺序：user input -> 对话历史）
    // 变量说明已移除，不再在 RP 时注入提示词（避免把整块变量列表输出给 AI）
    function buildPromptPrefix(userInput = '') {
      const dialogueHistory = buildDialogueHistory();

      let prefix = '';

      // 1. 用户输入（D0位置，第一优先）
      if (userInput && userInput.trim()) {
        prefix += `## 用户输入（第一优先）\n\n${userInput}\n\n`;
      }

      // 2. 对话历史
      prefix += dialogueHistory + '\n';

      // 如果已经有用户输入，就不需要"请继续对话"提示
      if (!userInput || !userInput.trim()) {
        prefix += '## 请继续对话\n\n';
      }

      // 在控制台输出构建的提示词（用于调试；纯爱阶段 Request 不展示给用户，仅发给 AI）
      const displayUserInput = stripPureLoveRequestTag(userInput);
      const displayPrefix = prefix.replace(/<Request:\s*托莉娜当前性欲为\d+，强制变身为阶段\d+>/g, '');
      console.log('═══════════════════════════════════════════════════════');
      console.log('📤 buildPromptPrefix 被调用 - 构建发送给AI的提示词');
      console.log('═══════════════════════════════════════════════════════');
      if (displayUserInput) {
        console.log('【用户输入（第一优先，D0位置）】');
        console.log(displayUserInput);
        console.log('───────────────────────────────────────────────────────');
      }
      console.log('【对话历史】');
      console.log(dialogueHistory);
      console.log('───────────────────────────────────────────────────────');
      console.log('【完整提示词（发送给AI的完整内容，已隐藏阶段 Request）】');
      console.log(displayPrefix);
      console.log('═══════════════════════════════════════════════════════');

      return prefix;
    }

    // 监听来自SillyTavern的消息
    function setupMessageListener() {
      // 监听流式消息事件
      if (window.eventOn && typeof window.eventOn === 'function') {
        let accumulatedContent = '';

        window.eventOn('js_stream_token_received_incrementally', async (chunk) => {
          accumulatedContent += chunk;
          // 流式传输时不更新UI，只累积内容（等待完整消息）
        });

        // 监听消息完成事件（如果有）
        if (window.eventOn) {
          window.eventOn('js_message_complete', async (fullContent) => {
            accumulatedContent = fullContent || '';

            // 在控制台输出捕获到的AI回复（展开显示）
            console.log('═══════════════════════════════════════════════════════');
            console.log('📥 捕获到AI回复');
            console.log('═══════════════════════════════════════════════════════');
            console.log('原始内容:', accumulatedContent);
            console.log('───────────────────────────────────────────────────────');

            // 解析标签
            const parsed = parseTags(accumulatedContent);
            console.log('解析结果:', parsed);
            console.log('───────────────────────────────────────────────────────');

            if (parsed.maintext) {
              const dialogues = parseTolinaDialogues(parsed.maintext);
              console.log(`✅ 解析到 ${dialogues.length} 段对话:`);
              dialogues.forEach((dialogue, index) => {
                console.log(`  对话 ${index + 1}:`, {
                  角色: dialogue.character,
                  表情: dialogue.expression,
                  对话: dialogue.dialogue,
                  背景: dialogue.background,
                  立绘标签: dialogue.baseKey
                });
              });
            } else {
              console.log('⚠️ 没有对话文本 (maintext)');
            }

            if (parsed.branches) {
              console.log('✅ 分支选项:', parsed.branches);
            }

            if (parsed.variables) {
              console.log('✅ 变量更新:', parsed.variables);
            }

            if (parsed.snapshots) {
              console.log('✅ 快照:', parsed.snapshots);
            }

            console.log('═══════════════════════════════════════════════════════');

            try {
              // 使用processMessage处理完整消息（会输出详细的捕获信息）
              await processMessage(accumulatedContent);
            } catch (e) {
                errorWithTag('MSG', '处理完整消息失败', e);
            }
            accumulatedContent = ''; // 重置
          });
        }
      }

      // 如果可以直接访问父窗口的消息，也可以在这里监听
      if (checkIfInIframe() && checkTavernHelper()) {
        logWithTag('INIT', '✅ SillyTavern环境检测通过，已设置消息监听器');
      } else {
        warnWithTag('INIT', '⚠️ 警告：不在SillyTavern iframe环境中，消息监听器可能无法正常工作');
      }

      // 监听发送消息前的事件，注入变量说明和对话历史
      if (window.eventOn && typeof window.eventOn === 'function') {
        console.log('[INIT] 正在注册 js_before_send_message 事件监听器...');
        window.eventOn('js_before_send_message', async (message) => {
          console.log('[EVENT] ⚡ js_before_send_message 事件被触发！');
          console.log('[EVENT] 消息对象:', message);

          try {
            // 发送给AI之前，检测并控制 UID
            await checkAndControlUIDs();

            // 构建完整的提示词（按照优先级顺序：user input -> 变量说明 -> 对话历史）
            // user input 放在最前面（D0位置，第一优先）
            if (message && message.text) {
              const originalText = message.text;
              const promptPrefix = buildPromptPrefix(originalText);

              // promptPrefix 已经包含了 user input，直接使用
              message.text = promptPrefix;

              logWithTag('PROMPT', '已按照新顺序注入提示词：user input -> 变量说明 -> 对话历史');
            } else {
              console.warn('[EVENT] ⚠️ 消息对象中没有 text 字段:', message);
            }
          } catch (e) {
            console.error('[EVENT] ❌ 处理消息失败:', e);
            errorWithTag('PROMPT', '注入提示词前缀失败', e);
          }
          return message;
        });
        console.log('[INIT] ✅ js_before_send_message 事件监听器已注册');
      } else {
        console.warn('[INIT] ⚠️ window.eventOn 不可用，无法注册 js_before_send_message 事件监听器');
      }
    }

    // 设置对话点击区域监听器
    function setupDialogueClickListeners() {
      // 使用事件委托，监听整个文本区（包括背景图片）的点击
      document.addEventListener('click', (e) => {
        const dialogueBox = document.querySelector('.dialogue-box');
        if (!dialogueBox || !dialogueBox.contains(e.target)) return;

        // 检查是否点击在文本区域内（包括背景图片区域）
        const rect = dialogueBox.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // 检查点击是否在文本区域内
        if (clickX >= 0 && clickX <= rect.width && clickY >= 0 && clickY <= rect.height) {
          // 判断点击位置：左边30%回退上一句，右边70%进入下一句
          if (clickX < rect.width * 0.3) {
            // 左侧30%：上一句
            e.preventDefault();
            e.stopPropagation();
            (async () => {
              try {
                await prevDialogue();
              } catch (e) {
                errorWithTag('DIALOGUE', '切换到上一句对话失败', e);
              }
            })();
          } else {
            // 右侧70%：下一句
            e.preventDefault();
            e.stopPropagation();
            (async () => {
              try {
                await nextDialogue();
              } catch (e) {
                errorWithTag('DIALOGUE', '切换到下一句对话失败', e);
              }
            })();
          }
        }
      });
    }

    // 页面加载时初始化
    window.addEventListener('DOMContentLoaded', () => {
      console.log('[INIT] DOMContentLoaded 事件触发，开始初始化...');
      setupStreamListener();
      console.log('[INIT] setupStreamListener 完成');
      setupMessageListener();
      console.log('[INIT] setupMessageListener 完成');
      setupDialogueClickListeners();
      console.log('[INIT] setupDialogueClickListeners 完成');
      setupSaveFunctionality();
      console.log('[INIT] setupSaveFunctionality 完成');

      // 延迟检查环境
      setTimeout(() => {
        if (checkIfInIframe()) {
          logWithTag('INIT', '✅ 检测到在iframe中运行');
          if (checkTavernHelper()) {
            logWithTag('INIT', '✅ TavernHelper可用');
          } else {
            warnWithTag('INIT', '⚠️ TavernHelper不可用');
          }
        } else {
          warnWithTag('INIT', '⚠️ 不在iframe中运行');
        }
      }, 500);
    });
