    // ========== 设置界面功能 ==========

    // 当前菜单状态
    let currentMenuLevel = 'main'; // main, category, resource
    let currentCategory = null;
    let selectAllState = false; // false=未全选, true=已全选

    // 显示指定菜单（在资源列表界面内）
    function showResourceMenu(level) {
      const categoryMenu = document.getElementById('settings-category-menu');
      const resourceMenu = document.getElementById('settings-resource-menu');
      const actions = document.getElementById('settings-actions');

      // 隐藏所有菜单
      if (categoryMenu) categoryMenu.classList.add('hidden');
      if (resourceMenu) resourceMenu.classList.add('hidden');
      if (actions) actions.classList.add('hidden');

      // 显示指定菜单
      currentMenuLevel = level;
      if (level === 'category' && categoryMenu) {
        categoryMenu.classList.remove('hidden');
      } else if (level === 'resource' && resourceMenu) {
        resourceMenu.classList.remove('hidden');
        if (actions) actions.classList.remove('hidden');
      }
    }

    // 渲染指定分类的资源列表
    function renderCategoryResourceList(category) {
      const resourceList = document.getElementById('settings-resource-list');
      const menuTitle = document.getElementById('settings-resource-menu-title');
      if (!resourceList) return;

      resourceList.innerHTML = '';
      currentCategory = category;

      if (menuTitle) {
        menuTitle.textContent = `${category} 资源`;
      }

      const categoryResources = allResources.filter(r => r.category === category);
      console.log(`渲染 ${category} 资源列表:`, categoryResources.length, '个资源'); // 调试信息

      if (categoryResources.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.color = '#ccc';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.padding = '20px';
        emptyMsg.textContent = '该分类暂无资源';
        resourceList.appendChild(emptyMsg);
        return;
      }

      const itemsContainer = document.createElement('div');
      itemsContainer.className = 'settings-resource-items';

      categoryResources.forEach(resource => {
        const item = document.createElement('div');
        item.className = 'settings-resource-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = resource.id;
        checkbox.checked = false;

        const label = document.createElement('label');
        label.htmlFor = resource.id;
        label.textContent = resource.name;
        if (resource.failed) {
          label.style.color = '#ff6b6b';
          label.textContent += ' (加载失败)';
        } else if (resource.loaded) {
          label.style.color = '#4ade80';
          label.textContent += ' (已加载)';
        }

        item.appendChild(checkbox);
        item.appendChild(label);
        itemsContainer.appendChild(item);
      });

      resourceList.appendChild(itemsContainer);
      selectAllState = false;
      updateSelectAllButtonState();

      // 确保在资源列表项上时也可以通过鼠标滚轮滚动
      // 在滚动容器和所有子元素上添加滚轮事件监听器
      const handleWheel = (e) => {
        // 检查是否到达边界
        const atTop = itemsContainer.scrollTop <= 0;
        const atBottom = itemsContainer.scrollTop + itemsContainer.clientHeight >= itemsContainer.scrollHeight - 1;

        // 如果到达边界且继续向边界方向滚动，阻止默认行为以避免页面滚动
        if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
          e.preventDefault();
        }
        // 否则允许滚动（默认行为）
      };

      // 增强滚轮滚动功能（替换原来的handleWheel）
      itemsContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        // 增强滚轮滚动，滚动更多距离
        const scrollAmount = e.deltaY * 2; // 增加滚动速度
        itemsContainer.scrollTop += scrollAmount;
      }, { passive: false });

      // 添加拖拽滚动功能
      let isDragging = false;
      let startY = 0;
      let startScrollTop = 0;

      // 开始拖拽
      const startDrag = (e) => {
        // 只有在空区域点击时才允许拖拽（避免干扰checkbox）
        if (e.target.closest('.settings-resource-item input[type="checkbox"], .settings-resource-item label')) {
          return; // 避免拖拽checkbox和label
        }

        isDragging = true;
        startY = e.clientY;
        startScrollTop = itemsContainer.scrollTop;

        // 设置拖拽样式
        itemsContainer.classList.add('dragging');
        document.body.style.userSelect = 'none';

        // 更新滚动指示器
        scrollIndicator.textContent = '拖拽中...';
        scrollIndicator.style.opacity = '1';

        console.log('开始拖拽:', { startY, startScrollTop }); // 调试信息
        e.preventDefault();
      };

      // 拖拽移动
      const drag = (e) => {
        if (!isDragging) return;

        const deltaY = e.clientY - startY;
        const newScrollTop = startScrollTop - deltaY;

        // 边界检查
        const maxScroll = itemsContainer.scrollHeight - itemsContainer.clientHeight;
        console.log('拖拽中:', {
          deltaY,
          newScrollTop,
          currentScrollTop: itemsContainer.scrollTop,
          maxScroll,
          containerHeight: itemsContainer.clientHeight,
          contentHeight: itemsContainer.scrollHeight,
          canScroll: maxScroll > 0
        }); // 调试信息

        if (newScrollTop >= 0 && newScrollTop <= maxScroll) {
          itemsContainer.scrollTop = newScrollTop;
        }

        e.preventDefault();
      };

      // 结束拖拽
      const endDrag = () => {
        if (!isDragging) return;

        isDragging = false;
        itemsContainer.classList.remove('dragging');
        document.body.style.userSelect = '';

        // 更新滚动指示器
        scrollIndicator.textContent = '可拖拽滚动';
        clearTimeout(scrollIndicator.hideTimer);
        scrollIndicator.hideTimer = setTimeout(() => {
          scrollIndicator.style.opacity = '0';
        }, 2000);
      };

      // 添加事件监听器
      itemsContainer.addEventListener('mousedown', startDrag);
      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', endDrag);

      // 触摸事件支持（简化版）
      let touchStartY = 0;
      let touchStartScrollTop = 0;

      itemsContainer.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          const touch = e.touches[0];
          touchStartY = touch.clientY;
          touchStartScrollTop = itemsContainer.scrollTop;
        }
      }, { passive: true });

      itemsContainer.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1) {
          const touch = e.touches[0];
          const deltaY = touch.clientY - touchStartY;
          const newScrollTop = touchStartScrollTop - deltaY;

          // 边界检查
          if (newScrollTop >= 0 && newScrollTop <= itemsContainer.scrollHeight - itemsContainer.clientHeight) {
            itemsContainer.scrollTop = newScrollTop;
          }
        }
      }, { passive: true });

      // 设置默认样式
      itemsContainer.classList.add('grabbable');

      // 根据内容高度动态调整容器高度
      const adjustContainerHeight = () => {
        const contentHeight = itemsContainer.scrollHeight;
        const maxAllowedHeight = Math.min(400, window.innerHeight * 0.6);

        console.log('调整容器高度:', {
          contentHeight,
          maxAllowedHeight,
          containerHeight: itemsContainer.clientHeight,
          scrollHeight: itemsContainer.scrollHeight
        });

        if (contentHeight <= maxAllowedHeight) {
          // 内容不超出限制，设置为auto高度
          itemsContainer.style.maxHeight = 'none';
          itemsContainer.style.height = 'auto';
          console.log('内容高度正常，无需滚动，设置为auto高度');
        } else {
          // 内容超出，限制高度并启用滚动
          itemsContainer.style.maxHeight = `${maxAllowedHeight}px`;
          itemsContainer.style.height = `${maxAllowedHeight}px`;
          console.log('内容超出，限制高度并启用滚动:', maxAllowedHeight);
        }
      };

      // 初始调整（延迟执行，确保内容已渲染）
      setTimeout(adjustContainerHeight, 200);

      // 窗口大小改变时重新调整
      const handleResize = () => {
        setTimeout(adjustContainerHeight, 100);
      };
      window.addEventListener('resize', handleResize);

      // 添加视觉反馈，显示滚动状态
      const scrollIndicator = document.createElement('div');
      scrollIndicator.className = 'scroll-indicator';
      scrollIndicator.textContent = '可拖拽滚动';
      itemsContainer.style.position = 'relative';
      itemsContainer.appendChild(scrollIndicator);

      // 显示/隐藏滚动指示器
      const showScrollIndicator = () => {
        scrollIndicator.style.opacity = '1';
        clearTimeout(scrollIndicator.hideTimer);
        scrollIndicator.hideTimer = setTimeout(() => {
          scrollIndicator.style.opacity = '0';
        }, 2000);
      };

      const hideScrollIndicator = () => {
        clearTimeout(scrollIndicator.hideTimer);
        scrollIndicator.hideTimer = setTimeout(() => {
          scrollIndicator.style.opacity = '0';
        }, 500);
      };

      itemsContainer.addEventListener('mouseenter', showScrollIndicator);
      itemsContainer.addEventListener('mouseleave', hideScrollIndicator);
      itemsContainer.addEventListener('mousedown', showScrollIndicator);
      itemsContainer.addEventListener('wheel', showScrollIndicator);
    }

    // 显示/隐藏资源统计（切换功能）
    function toggleResourceStats() {
      const statsInfo = document.getElementById('settings-stats-info');
      const statsBtn = document.getElementById('settings-stats-btn');
      if (!statsInfo || !statsBtn) return;

      // 如果当前是隐藏状态，显示并更新内容
      if (statsInfo.classList.contains('hidden')) {
        const total = allResources.length;
        const loaded = allResources.filter(r => r.loaded).length;
        const failed = allResources.filter(r => r.failed).length;
        const successRate = total > 0 ? ((loaded / total) * 100).toFixed(2) : 0;
        const failRate = total > 0 ? ((failed / total) * 100).toFixed(2) : 0;

        // 计算存储大小
        const storageSize = storageUtils.getStorageSize();
        const storageSizeMB = (storageSize / 1024 / 1024).toFixed(2);
        const storageSizeKB = (storageSize / 1024).toFixed(2);
        const storageSizeText = storageSize > 1024 * 1024 ? `${storageSizeMB} MB` : `${storageSizeKB} KB`;

        statsInfo.innerHTML = `
          <div class="settings-stats-info-item"><strong>总资源数：</strong>${total}</div>
          <div class="settings-stats-info-item"><strong>已加载：</strong>${loaded} (${successRate}%)</div>
          <div class="settings-stats-info-item"><strong>加载失败：</strong>${failed} (${failRate}%)</div>
          <div class="settings-stats-info-item"><strong>浏览器缓存：</strong>${storageSizeText}</div>
        `;

        statsInfo.classList.remove('hidden');
        statsBtn.textContent = '隐藏资源统计';
      } else {
        // 如果当前是显示状态，隐藏
        statsInfo.classList.add('hidden');
        statsBtn.textContent = '查看资源统计';
      }
    }

    // 显示资源统计（仅更新内容，不切换显示状态）
    function updateResourceStats() {
      const statsInfo = document.getElementById('settings-stats-info');
      if (!statsInfo || statsInfo.classList.contains('hidden')) return;

      const total = allResources.length;
      const loaded = allResources.filter(r => r.loaded).length;
      const failed = allResources.filter(r => r.failed).length;
      const successRate = total > 0 ? ((loaded / total) * 100).toFixed(2) : 0;
      const failRate = total > 0 ? ((failed / total) * 100).toFixed(2) : 0;

      // 计算存储大小
      const storageSize = storageUtils.getStorageSize();
      const storageSizeMB = (storageSize / 1024 / 1024).toFixed(2);
      const storageSizeKB = (storageSize / 1024).toFixed(2);
      const storageSizeText = storageSize > 1024 * 1024 ? `${storageSizeMB} MB` : `${storageSizeKB} KB`;

      statsInfo.innerHTML = `
        <div class="settings-stats-info-item"><strong>总资源数：</strong>${total}</div>
        <div class="settings-stats-info-item"><strong>已加载：</strong>${loaded} (${successRate}%)</div>
        <div class="settings-stats-info-item"><strong>加载失败：</strong>${failed} (${failRate}%)</div>
        <div class="settings-stats-info-item"><strong>浏览器缓存：</strong>${storageSizeText}</div>
      `;
    }

    // 获取选中的资源
    function getSelectedResources() {
      const checkboxes = document.querySelectorAll('#settings-resource-list input[type="checkbox"]:checked');
      return Array.from(checkboxes).map(cb => {
        return allResources.find(r => r.id === cb.id);
      }).filter(r => r);
    }

    // 重载一次选中资源
    async function reloadSelectedOnce() {
      const selected = getSelectedResources();
      if (selected.length === 0) {
        alert('请先选择要重载的资源');
        return;
      }

      for (const resource of selected) {
        const storageKey = `img_${resource.id}`;
        // 删除缓存
        storageUtils.removeFromStorage(storageKey);
        resource.loaded = false;
        resource.failed = false;

        // 重新加载
        if (resource.type === 'image') {
          await loadImageGlobal(resource.url, resource.name, resource.id);
        }
      }

      if (currentCategory) {
        renderCategoryResourceList(currentCategory);
      }
      updateResourceStats(); // 更新统计信息
      alert(`已重载 ${selected.length} 个资源`);
    }

    // 重载选中直到载入完毕
    async function reloadSelectedUntilComplete() {
      const selected = getSelectedResources();
      if (selected.length === 0) {
        alert('请先选择要重载的资源');
        return;
      }

      let attempts = 0;
      const maxAttempts = 5;

      while (attempts < maxAttempts) {
        let allLoaded = true;

        for (const resource of selected) {
          if (!resource.loaded && !resource.failed) {
            const storageKey = `img_${resource.id}`;
            storageUtils.removeFromStorage(storageKey);

            if (resource.type === 'image') {
              const success = await loadImageGlobal(resource.url, resource.name, resource.id);
              if (!success) allLoaded = false;
            }
          } else if (resource.failed) {
            allLoaded = false;
          }
        }

        if (allLoaded) break;
        attempts++;
      }

      if (currentCategory) {
        renderCategoryResourceList(currentCategory);
      }
      updateResourceStats(); // 更新统计信息
      alert(`重载完成，尝试了 ${attempts} 次`);
    }

    // 删除选中资源
    function deleteSelectedResources() {
      const selected = getSelectedResources();
      if (selected.length === 0) {
        alert('请先选择要删除的资源');
        return;
      }

      if (!confirm(`确定要删除 ${selected.length} 个资源的缓存吗？`)) {
        return;
      }

      selected.forEach(resource => {
        const storageKey = `img_${resource.id}`;
        storageUtils.removeFromStorage(storageKey);
        resource.loaded = false;
      });

      if (currentCategory) {
        renderCategoryResourceList(currentCategory);
      }
      updateResourceStats(); // 更新统计信息
      alert(`已删除 ${selected.length} 个资源的缓存`);
    }

    // 全选/全不选功能
    function toggleSelectAll() {
      const checkboxes = document.querySelectorAll('#settings-resource-list input[type="checkbox"]');
      selectAllState = !selectAllState;

      checkboxes.forEach(cb => {
        cb.checked = selectAllState;
      });

      const selectAllBtn = document.getElementById('settings-select-all-btn');
      if (selectAllBtn) {
        selectAllBtn.textContent = selectAllState ? '全不选' : '全选';
      }
    }

    // 反转选择
    function invertSelection() {
      const checkboxes = document.querySelectorAll('#settings-resource-list input[type="checkbox"]');
      checkboxes.forEach(cb => {
        cb.checked = !cb.checked;
      });
      updateSelectAllButtonState();
    }

    // 更新全选按钮状态
    function updateSelectAllButtonState() {
      const checkboxes = document.querySelectorAll('#settings-resource-list input[type="checkbox"]');
      const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
      const selectAllBtn = document.getElementById('settings-select-all-btn');

      if (checkboxes.length === 0) {
        selectAllState = false;
      } else {
        selectAllState = checkedCount === checkboxes.length;
      }

      if (selectAllBtn) {
        selectAllBtn.textContent = selectAllState ? '全不选' : '全选';
      }
    }

    // Option按钮点击事件（打开设置菜单，原设置按钮功能）
    const optionBtn = document.getElementById('btn-option');
    if (optionBtn) {
      optionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const settingsOverlay = document.getElementById('settings-overlay');
        if (settingsOverlay) {
          settingsOverlay.classList.remove('hidden');
        }
      });
    }

    // 资源列表按钮（打开资源列表界面）
    const resourceListBtn = document.getElementById('settings-resource-list-btn');
    if (resourceListBtn) {
      resourceListBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const resourcesOverlay = document.getElementById('resources-overlay');
        if (settingsOverlay && resourcesOverlay) {
          settingsOverlay.classList.add('hidden');
          resourcesOverlay.classList.remove('hidden');
          showResourceMenu('category');
        }
      });
    }

    // 资源列表界面关闭按钮（返回设置菜单）
    const resourcesCloseBtn = document.getElementById('resources-close-btn');
    if (resourcesCloseBtn) {
      resourcesCloseBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const resourcesOverlay = document.getElementById('resources-overlay');
        if (settingsOverlay && resourcesOverlay) {
          resourcesOverlay.classList.add('hidden');
          settingsOverlay.classList.remove('hidden');
        }
      });
    }

    // ========== 正文格式设置功能 ==========

    // 正文格式按钮（打开正文格式设置界面）
    const textFormatBtn = document.getElementById('settings-text-format-btn');
    if (textFormatBtn) {
      textFormatBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const textFormatOverlay = document.getElementById('text-format-overlay');
        if (settingsOverlay && textFormatOverlay) {
          settingsOverlay.classList.add('hidden');
          textFormatOverlay.classList.remove('hidden');
          // 初始化控件并启动测试
          initTextFormatControls();
          const typewriterEffectCheckbox = document.getElementById('typewriter-effect-checkbox');
          if (typewriterEffectCheckbox && typewriterEffectCheckbox.checked) {
            startTypewriterTest();
          }
        }
      });
    }

    // ========== 数据存储设置功能 ==========

    // 数据存储按钮（打开数据存储界面）
    const dataStorageBtn = document.getElementById('settings-data-storage-btn');
    if (dataStorageBtn) {
      dataStorageBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const dataStorageOverlay = document.getElementById('data-storage-overlay');
        if (settingsOverlay && dataStorageOverlay) {
          settingsOverlay.classList.add('hidden');
          dataStorageOverlay.classList.remove('hidden');
        }
      });
    }

    // 数据存储界面关闭按钮（返回设置菜单）
    const dataStorageCloseBtn = document.getElementById('data-storage-close-btn');
    if (dataStorageCloseBtn) {
      dataStorageCloseBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const dataStorageOverlay = document.getElementById('data-storage-overlay');
        if (settingsOverlay && dataStorageOverlay) {
          dataStorageOverlay.classList.add('hidden');
          settingsOverlay.classList.remove('hidden');
        }
      });
    }

    // 导出所有存档数据
    const dataStorageExportBtn = document.getElementById('data-storage-export-btn');
    if (dataStorageExportBtn) {
      dataStorageExportBtn.addEventListener('click', async () => {
        try {
          const archives = await storageUtils.archivesDB.getAllArchives();
          if (archives.length === 0) {
            showArchiveNotification('没有存档数据可导出', 'error');
            return;
          }

          // 创建导出数据对象
          const exportData = {
            version: '1.0',
            exportDate: new Date().toISOString(),
            totalArchives: archives.length,
            archives: archives.map(archive => ({
              name: archive.name,
              timestamp: archive.timestamp,
              data: archive.data
            }))
          };

          // 转换为JSON字符串
          const jsonString = JSON.stringify(exportData, null, 2);

          // 创建Blob对象
          const blob = new Blob([jsonString], { type: 'application/json' });

          // 创建下载链接
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `存档数据_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          showArchiveNotification(`成功导出 ${archives.length} 个存档数据`, 'success');
        } catch (error) {
          errorWithTag('EXPORT', '导出存档数据失败', error);
          showArchiveNotification('导出存档数据失败，请查看控制台错误信息。', 'error');
        }
      });
    }

    // 显示删除所有存档确认对话框
    function showDeleteAllArchivesConfirmDialog(archiveCount, onConfirm) {
      const overlay = createDialogOverlay('delete-all-confirm-overlay', 20001);
      const dialog = createDialog();
      const closeBtn = createCloseButton();
      const textBg = createTextBackground();
      const textContent = createTextContent(
        `确定要删除所有 ${archiveCount} 个存档数据吗？\n此操作不可恢复！`,
        '#ff4444',
        '24px',
        '0 0 10px rgba(255, 68, 68, 0.5)'
      );
      textContent.style.marginBottom = '30px';
      const buttonContainer = createButtonContainer();
      const closeDialog = createCloseDialogFunction(overlay, dialog);
      const confirmBtn = createWoodButton('确认删除', () => {
        closeDialog();
        onConfirm();
      });
      const cancelBtn = createWoodButton('取消', closeDialog);

      closeBtn.addEventListener('click', closeDialog);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeDialog();
        }
      });

      buttonContainer.appendChild(confirmBtn);
      buttonContainer.appendChild(cancelBtn);
      dialog.appendChild(closeBtn);
      dialog.appendChild(textBg);
      dialog.appendChild(textContent);
      dialog.appendChild(buttonContainer);
      overlay.appendChild(dialog);
      document.body.appendChild(overlay);
    }

    // 删除所有存档数据
    const dataStorageDeleteBtn = document.getElementById('data-storage-delete-btn');
    if (dataStorageDeleteBtn) {
      dataStorageDeleteBtn.addEventListener('click', async () => {
        try {
          const archives = await storageUtils.archivesDB.getAllArchives();
          if (archives.length === 0) {
            showArchiveNotification('没有存档数据可删除', 'error');
            return;
          }

          // 显示确认对话框
          showDeleteAllArchivesConfirmDialog(archives.length, async () => {
            try {
              // 删除所有存档
              let deletedCount = 0;
              for (const archive of archives) {
                try {
                  await storageUtils.archivesDB.deleteArchive(archive.name);
                  deletedCount++;
                } catch (error) {
                  errorWithTag('DELETE', `删除存档 ${archive.name} 失败`, error);
                }
              }

              // 清除当前选中状态
              currentArchiveName = null;

              // 刷新存档列表
              await renderSaveArchiveList();

              showArchiveNotification(`成功删除 ${deletedCount} 个存档数据`, 'success');
            } catch (error) {
              errorWithTag('DELETE', '删除所有存档数据失败', error);
              showArchiveNotification('删除存档数据失败，请查看控制台错误信息。', 'error');
            }
          });
        } catch (error) {
          errorWithTag('DELETE', '获取存档列表失败', error);
          showArchiveNotification('获取存档列表失败，请查看控制台错误信息。', 'error');
        }
      });
    }

    // 正文格式界面关闭按钮（返回设置菜单）
    const textFormatCloseBtn = document.getElementById('text-format-close-btn');
    if (textFormatCloseBtn) {
      textFormatCloseBtn.addEventListener('click', () => {
        const settingsOverlay = document.getElementById('settings-overlay');
        const textFormatOverlay = document.getElementById('text-format-overlay');
        if (settingsOverlay && textFormatOverlay) {
          textFormatOverlay.classList.add('hidden');
          settingsOverlay.classList.remove('hidden');
        }
      });
    }

    // 存储文本格式设置
    let textFormatSettings = {
      aiFontSize: 16,
      aiFontColor: '#ffffff',
      chatFont: 'Microsoft YaHei, 微软雅黑',
      typewriterEffect: false,
      typewriterSpeed: 10,
      lineHeight: 1.6,
      letterSpacing: 0,
      textShadow: true,
      textAlign: 'left',
      minSummaryFloor: 10,
      quickBtnSize: 48
    };

    // 从localStorage加载设置
    function loadTextFormatSettings() {
      const saved = localStorage.getItem('textFormatSettings');
      if (saved) {
        try {
          textFormatSettings = { ...textFormatSettings, ...JSON.parse(saved) };
        } catch (e) {
          console.warn('加载文本格式设置失败:', e);
        }
      }
      applyTextFormatSettings();
    }

    // 保存设置到localStorage
    function saveTextFormatSettings() {
      localStorage.setItem('textFormatSettings', JSON.stringify(textFormatSettings));
      applyTextFormatSettings();
    }

    // 应用设置到GAL界面
    function applyTextFormatSettings() {
      const dialogueText = document.querySelector('.dialogue-text');
      if (!dialogueText) return;

      dialogueText.style.fontSize = `${textFormatSettings.aiFontSize}px`;
      dialogueText.style.color = textFormatSettings.aiFontColor;
      dialogueText.style.fontFamily = textFormatSettings.chatFont;
      dialogueText.style.lineHeight = textFormatSettings.lineHeight;
      dialogueText.style.letterSpacing = `${textFormatSettings.letterSpacing}px`;
      dialogueText.style.textAlign = textFormatSettings.textAlign;

      if (textFormatSettings.textShadow) {
        dialogueText.style.textShadow = `
          -1px -1px 0 #000,
          1px -1px 0 #000,
          -1px 1px 0 #000,
          1px 1px 0 #000,
          0 0 2px #000
        `;
      } else {
        dialogueText.style.textShadow = 'none';
      }

      // 应用快捷按钮大小
      const quickBtns = document.querySelectorAll('.dialogue-quick-btn');
      const btnSize = textFormatSettings.quickBtnSize || 48;
      quickBtns.forEach(btn => {
        btn.style.width = `${btnSize}px`;
        btn.style.height = `${btnSize}px`;
        // 根据按钮大小调整SVG图标大小（保持比例）
        const svg = btn.querySelector('svg');
        if (svg) {
          const iconSize = Math.round(btnSize * 0.583); // 48px时图标是28px，比例约为0.583
          svg.style.width = `${iconSize}px`;
          svg.style.height = `${iconSize}px`;
        }
      });
    }

    // 初始化控件值
    function initTextFormatControls() {
      const aiFontSizeSlider = document.getElementById('ai-font-size-slider');
      const aiFontSizeInput = document.getElementById('ai-font-size-input');
      const aiFontColorPicker = document.getElementById('ai-font-color-picker');
      const aiColorR = document.getElementById('ai-color-r');
      const aiColorG = document.getElementById('ai-color-g');
      const aiColorB = document.getElementById('ai-color-b');
      const chatFontSelect = document.getElementById('chat-font-select');
      const typewriterEffectCheckbox = document.getElementById('typewriter-effect-checkbox');
      const typewriterSpeedSlider = document.getElementById('typewriter-speed-slider');
      const typewriterSpeedInput = document.getElementById('typewriter-speed-input');
      const lineHeightSlider = document.getElementById('line-height-slider');
      const lineHeightInput = document.getElementById('line-height-input');
      const letterSpacingSlider = document.getElementById('letter-spacing-slider');
      const letterSpacingInput = document.getElementById('letter-spacing-input');
      const textShadowCheckbox = document.getElementById('text-shadow-checkbox');
      const textAlignSelect = document.getElementById('text-align-select');
      const minSummaryFloorInput = document.getElementById('min-summary-floor-input');
      const quickBtnSizeSlider = document.getElementById('quick-btn-size-slider');
      const quickBtnSizeInput = document.getElementById('quick-btn-size-input');

      // 设置初始值
      if (aiFontSizeSlider) aiFontSizeSlider.value = textFormatSettings.aiFontSize;
      if (aiFontSizeInput) aiFontSizeInput.value = textFormatSettings.aiFontSize;
      if (aiFontColorPicker) aiFontColorPicker.value = textFormatSettings.aiFontColor;
      if (chatFontSelect) chatFontSelect.value = textFormatSettings.chatFont;
      if (typewriterEffectCheckbox) typewriterEffectCheckbox.checked = textFormatSettings.typewriterEffect;
      if (typewriterSpeedSlider) typewriterSpeedSlider.value = textFormatSettings.typewriterSpeed;
      if (typewriterSpeedInput) typewriterSpeedInput.value = textFormatSettings.typewriterSpeed;
      if (lineHeightSlider) lineHeightSlider.value = textFormatSettings.lineHeight;
      if (lineHeightInput) lineHeightInput.value = textFormatSettings.lineHeight;
      if (letterSpacingSlider) letterSpacingSlider.value = textFormatSettings.letterSpacing;
      if (letterSpacingInput) letterSpacingInput.value = textFormatSettings.letterSpacing;
      if (textShadowCheckbox) textShadowCheckbox.checked = textFormatSettings.textShadow;
      if (textAlignSelect) textAlignSelect.value = textFormatSettings.textAlign;
      if (quickBtnSizeSlider) quickBtnSizeSlider.value = textFormatSettings.quickBtnSize || 48;
      if (quickBtnSizeInput) quickBtnSizeInput.value = textFormatSettings.quickBtnSize || 48;
      if (minSummaryFloorInput) minSummaryFloorInput.value = textFormatSettings.minSummaryFloor;

      // 显示/隐藏条件项
      updateConditionalItems();
    }

    // 更新条件显示项
    function updateConditionalItems() {
      const typewriterEffectCheckbox = document.getElementById('typewriter-effect-checkbox');
      const typewriterSpeedItem = document.getElementById('typewriter-speed-item');
      const typewriterTestItem = document.getElementById('typewriter-test-item');

      if (typewriterEffectCheckbox && typewriterSpeedItem && typewriterTestItem) {
        if (typewriterEffectCheckbox.checked) {
          typewriterSpeedItem.style.display = 'flex';
          typewriterTestItem.style.display = 'flex';
        } else {
          typewriterSpeedItem.style.display = 'none';
          typewriterTestItem.style.display = 'none';
        }
      }
    }

    // 打印机效果测试
    let typewriterTestTimer = null;
    function startTypewriterTest() {
      const testBox = document.getElementById('typewriter-test-box');
      const speedInput = document.getElementById('typewriter-speed-input');
      if (!testBox || !speedInput) return;

      const testText = '原作为BBQ大好き，如有能力请支持原作者';
      const speed = parseInt(speedInput.value) || 10;

      testBox.textContent = '';
      testBox.classList.add('typewriter-active');

      if (typewriterTestTimer) {
        clearInterval(typewriterTestTimer);
      }

      let index = 0;
      typewriterTestTimer = setInterval(() => {
        if (index < testText.length) {
          testBox.textContent = testText.substring(0, index + 1);
          index++;
        } else {
          clearInterval(typewriterTestTimer);
          typewriterTestTimer = null;
          testBox.classList.remove('typewriter-active'); // 移除光标效果
        }
      }, speed);
    }

    // 对话文本的打印机效果定时器
    let dialogueTypewriterTimer = null;

    // 应用打印机效果到对话文本
    function applyTypewriterToDialogue(text, targetElement) {
      if (!targetElement) return;

      // 清除之前的定时器
      if (dialogueTypewriterTimer) {
        clearInterval(dialogueTypewriterTimer);
        dialogueTypewriterTimer = null;
      }

      // 检查是否启用打印机效果
      if (!textFormatSettings.typewriterEffect) {
        // 未启用，直接显示完整文本
        targetElement.textContent = text;
        return;
      }

      // 启用打印机效果
      const speed = textFormatSettings.typewriterSpeed || 10;
      targetElement.textContent = '';
      targetElement.classList.add('typewriter-active');

      let index = 0;
      dialogueTypewriterTimer = setInterval(() => {
        if (index < text.length) {
          targetElement.textContent = text.substring(0, index + 1);
          index++;
        } else {
          clearInterval(dialogueTypewriterTimer);
          dialogueTypewriterTimer = null;
          targetElement.classList.remove('typewriter-active'); // 移除光标效果
        }
      }, speed);
    }

    // 绑定事件监听器
    function bindTextFormatEvents() {
      // AI字体大小
      const aiFontSizeSlider = document.getElementById('ai-font-size-slider');
      const aiFontSizeInput = document.getElementById('ai-font-size-input');
      if (aiFontSizeSlider && aiFontSizeInput) {
        aiFontSizeSlider.addEventListener('input', (e) => {
          const value = parseInt(e.target.value);
          aiFontSizeInput.value = value;
          textFormatSettings.aiFontSize = value;
          saveTextFormatSettings();
        });
        aiFontSizeInput.addEventListener('input', (e) => {
          const value = Math.max(10, Math.min(30, parseInt(e.target.value) || 16));
          aiFontSizeSlider.value = value;
          aiFontSizeInput.value = value;
          textFormatSettings.aiFontSize = value;
          saveTextFormatSettings();
        });
      }

      // AI字体颜色
      const aiFontColorPicker = document.getElementById('ai-font-color-picker');
      if (aiFontColorPicker) {
        aiFontColorPicker.addEventListener('input', (e) => {
          textFormatSettings.aiFontColor = e.target.value;
          saveTextFormatSettings();
        });
      }

      // 聊天字体
      const chatFontSelect = document.getElementById('chat-font-select');
      if (chatFontSelect) {
        chatFontSelect.addEventListener('change', (e) => {
          textFormatSettings.chatFont = e.target.value;
          saveTextFormatSettings();
        });
      }

      // 打印机效果
      const typewriterEffectCheckbox = document.getElementById('typewriter-effect-checkbox');
      if (typewriterEffectCheckbox) {
        typewriterEffectCheckbox.addEventListener('change', (e) => {
          textFormatSettings.typewriterEffect = e.target.checked;
          updateConditionalItems();
          saveTextFormatSettings();
        });
      }

      // 打印机效果速度
      const typewriterSpeedSlider = document.getElementById('typewriter-speed-slider');
      const typewriterSpeedInput = document.getElementById('typewriter-speed-input');
      if (typewriterSpeedSlider && typewriterSpeedInput) {
        typewriterSpeedSlider.addEventListener('input', (e) => {
          const value = parseInt(e.target.value);
          typewriterSpeedInput.value = value;
          textFormatSettings.typewriterSpeed = value;
          saveTextFormatSettings();
          startTypewriterTest();
        });
        typewriterSpeedInput.addEventListener('input', (e) => {
          const value = Math.max(0, Math.min(25, parseInt(e.target.value) || 10));
          typewriterSpeedSlider.value = value;
          typewriterSpeedInput.value = value;
          textFormatSettings.typewriterSpeed = value;
          saveTextFormatSettings();
          startTypewriterTest();
        });
      }

      // 行间距
      const lineHeightSlider = document.getElementById('line-height-slider');
      const lineHeightInput = document.getElementById('line-height-input');
      if (lineHeightSlider && lineHeightInput) {
        lineHeightSlider.addEventListener('input', (e) => {
          const value = parseFloat(e.target.value);
          lineHeightInput.value = value;
          textFormatSettings.lineHeight = value;
          saveTextFormatSettings();
        });
        lineHeightInput.addEventListener('input', (e) => {
          const value = Math.max(1.0, Math.min(3.0, parseFloat(e.target.value) || 1.6));
          lineHeightSlider.value = value;
          lineHeightInput.value = value;
          textFormatSettings.lineHeight = value;
          saveTextFormatSettings();
        });
      }

      // 字间距
      const letterSpacingSlider = document.getElementById('letter-spacing-slider');
      const letterSpacingInput = document.getElementById('letter-spacing-input');
      if (letterSpacingSlider && letterSpacingInput) {
        letterSpacingSlider.addEventListener('input', (e) => {
          const value = parseFloat(e.target.value);
          letterSpacingInput.value = value;
          textFormatSettings.letterSpacing = value;
          saveTextFormatSettings();
        });
        letterSpacingInput.addEventListener('input', (e) => {
          const value = Math.max(-2, Math.min(5, parseFloat(e.target.value) || 0));
          letterSpacingSlider.value = value;
          letterSpacingInput.value = value;
          textFormatSettings.letterSpacing = value;
          saveTextFormatSettings();
        });
      }

      // 文本阴影
      const textShadowCheckbox = document.getElementById('text-shadow-checkbox');
      if (textShadowCheckbox) {
        textShadowCheckbox.addEventListener('change', (e) => {
          textFormatSettings.textShadow = e.target.checked;
          saveTextFormatSettings();
        });
      }

      // 文本对齐
      const textAlignSelect = document.getElementById('text-align-select');
      if (textAlignSelect) {
        textAlignSelect.addEventListener('change', (e) => {
          textFormatSettings.textAlign = e.target.value;
          saveTextFormatSettings();
        });
      }

      // 最低总结楼层
      const minSummaryFloorInput = document.getElementById('min-summary-floor-input');
      if (minSummaryFloorInput) {
        minSummaryFloorInput.addEventListener('input', (e) => {
          const value = Math.max(1, parseInt(e.target.value) || 10);
          minSummaryFloorInput.value = value;
          textFormatSettings.minSummaryFloor = value;
          saveTextFormatSettings();
        });
      }

      // 快捷按钮大小
      const quickBtnSizeSlider = document.getElementById('quick-btn-size-slider');
      const quickBtnSizeInput = document.getElementById('quick-btn-size-input');
      if (quickBtnSizeSlider && quickBtnSizeInput) {
        quickBtnSizeSlider.addEventListener('input', (e) => {
          const value = parseInt(e.target.value);
          quickBtnSizeInput.value = value;
          textFormatSettings.quickBtnSize = value;
          saveTextFormatSettings();
        });
        quickBtnSizeInput.addEventListener('input', (e) => {
          const value = Math.max(24, Math.min(80, parseInt(e.target.value) || 48));
          quickBtnSizeSlider.value = value;
          quickBtnSizeInput.value = value;
          textFormatSettings.quickBtnSize = value;
          saveTextFormatSettings();
        });
      }
    }

    // 初始化正文格式设置
    loadTextFormatSettings();
    bindTextFormatEvents();
    initTextFormatControls();

    // 分类按钮
    const categoryBtns = document.querySelectorAll('.settings-category-btn');
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        renderCategoryResourceList(category);
        showResourceMenu('resource');
      });
    });

    // 返回分类菜单按钮
    const backToCategoryBtn = document.getElementById('settings-back-to-category-btn');
    if (backToCategoryBtn) {
      backToCategoryBtn.addEventListener('click', () => {
        showResourceMenu('category');
      });
    }

    // 全选按钮
    const selectAllBtn = document.getElementById('settings-select-all-btn');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', toggleSelectAll);
    }

    // 反转按钮
    const invertBtn = document.getElementById('settings-invert-btn');
    if (invertBtn) {
      invertBtn.addEventListener('click', invertSelection);
    }

    // 监听复选框变化，更新全选按钮状态
    document.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox' && e.target.closest('#settings-resource-list')) {
        updateSelectAllButtonState();
      }
    });

    // 设置界面关闭按钮
    const settingsCloseBtn = document.getElementById('settings-close-btn');
    if (settingsCloseBtn) {
      settingsCloseBtn.addEventListener('click', () => {