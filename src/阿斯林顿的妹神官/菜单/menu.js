      // ==================== Hstatus表界面 ====================
      // 界面状态管理：纯爱头部界面 / 纯爱主界面 / 纯爱胸部界面 / 纯爱足部界面
      let hstatusViewMode = 'main'; // 'head' = 纯爱头部界面, 'main' = 纯爱主界面, 'chest' = 纯爱胸部界面, 'crotch' = 阴部界面, 'foot' = 纯爱足部界面
      let hstatusResizeHandler = null; // 用于关闭时移除 resize 监听
      let hstatusPositionIntervalId = null; // 用于关闭时清除每秒监听

      // 根据屏幕宽高比更新左右文字面板边距：16:9 或更宽为 30%，9:16 为 10%，中间线性插值；死线 10% 不超出屏幕
      function updateHstatusTextPanelPosition() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const ratio = w / h;
        const RATIO_WIDE = 16 / 9;
        const RATIO_NARROW = 9 / 16;
        const INSET_WIDE = 30;
        const INSET_NARROW = 10;
        let percent = INSET_WIDE;
        if (ratio <= RATIO_NARROW) {
          percent = INSET_NARROW;
        } else if (ratio < RATIO_WIDE) {
          percent = INSET_NARROW + (INSET_WIDE - INSET_NARROW) * (ratio - RATIO_NARROW) / (RATIO_WIDE - RATIO_NARROW);
        }
        container.style.setProperty('--hstatus-text-inset-percent', percent + '%');
      }

      // 打开Hstatus表界面
      function openHstatusTable() {
      // 检查是否已存在界面，如果存在则先移除
      let overlay = document.getElementById('hstatus-table-overlay');
      if (overlay) {
        overlay.remove();
      }

      // 创建全屏遮罩层
      overlay = document.createElement('div');
      overlay.className = 'hstatus-table-overlay';
      overlay.id = 'hstatus-table-overlay';

      // 创建容器
      const container = document.createElement('div');
      container.className = 'hstatus-table-container';

      // 创建Hstatus表组（包含三张图片的容器）
      const tableGroup = document.createElement('div');
      tableGroup.className = 'hstatus-table-group';
      tableGroup.id = 'hstatus-table-group';

      // 创建底图（最底层）
      const bgImage = document.createElement('img');
      bgImage.className = 'hstatus-table-bg';
      bgImage.id = 'hstatus-table-bg';
      bgImage.src = 'https://files.catbox.moe/3jrv5v.png';
      bgImage.alt = 'Hstatus表底图';

      // 创建表图（中间层）
      const mainImage = document.createElement('img');
      mainImage.className = 'hstatus-table-main';
      mainImage.id = 'hstatus-table-main';
      mainImage.src = 'https://files.catbox.moe/iaar1p.png';
      mainImage.alt = 'Hstatus表表图';

      // 创建高光（最上层）
      const highlightImage = document.createElement('img');
      highlightImage.className = 'hstatus-table-highlight';
      highlightImage.id = 'hstatus-table-highlight';
      highlightImage.src = 'https://files.catbox.moe/e7e84g.png';
      highlightImage.alt = 'Hstatus表高光';

      // 创建退出按钮（右上角）
      const exitBtn = document.createElement('img');
      exitBtn.className = 'hstatus-table-exit-btn';
      exitBtn.id = 'hstatus-table-exit-btn';
      exitBtn.src = 'https://files.catbox.moe/fcyjir.png'; // 使用通用退出按钮图片
      exitBtn.alt = '退出';
      exitBtn.title = '退出';

      // 退出按钮点击事件：关闭Hstatus表界面
      exitBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHstatusTable();
      });

      // 点击遮罩层（非图片区域）也可以关闭界面
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target === tableGroup) {
          closeHstatusTable();
        }
      });

      // 组装结构：将三张图片添加到Hstatus表组中
      tableGroup.appendChild(bgImage);
      tableGroup.appendChild(mainImage);
      tableGroup.appendChild(highlightImage);

      // 创建Hstatus立绘遮罩容器（外层固定遮罩，负责裁剪）
      const maskWrapper = document.createElement('div');
      maskWrapper.className = 'mask-wrapper';
      maskWrapper.id = 'hstatus-mask-wrapper';

      // 创建Hstatus立绘抖动容器（内层，应用抖动动画）
      const characterShake = document.createElement('div');
      characterShake.className = 'character-shake';
      characterShake.id = 'hstatus-character-shake';

      // 创建立绘图片容器（用于叠加body和clothes）
      const spriteImages = document.createElement('div');
      spriteImages.className = 'hstatus-sprite-images';
      spriteImages.id = 'hstatus-sprite-images';

      // 创建角色立绘（Body，最底层）
      const spriteBody = document.createElement('img');
      spriteBody.className = 'hstatus-sprite-body';
      spriteBody.id = 'hstatus-sprite-body';
      spriteBody.alt = 'Hstatus角色立绘';

      // 精液叠加层（在立绘之上、服装之下，不参与服装遮罩）
      const spriteCumChest = document.createElement('img');
      spriteCumChest.className = 'hstatus-sprite-cum hstatus-sprite-cum-chest';
      spriteCumChest.id = 'hstatus-sprite-cum-chest';
      spriteCumChest.alt = '胸部精液';
      const spriteCumBelly = document.createElement('img');
      spriteCumBelly.className = 'hstatus-sprite-cum hstatus-sprite-cum-belly';
      spriteCumBelly.id = 'hstatus-sprite-cum-belly';
      spriteCumBelly.alt = '腹部精液';
      const spriteCumLeg = document.createElement('img');
      spriteCumLeg.className = 'hstatus-sprite-cum hstatus-sprite-cum-leg';
      spriteCumLeg.id = 'hstatus-sprite-cum-leg';
      spriteCumLeg.alt = '腿部精液';

      // 创建角色服装（Clothes，叠加在立绘与精液层之上）
      const spriteClothes = document.createElement('img');
      spriteClothes.className = 'hstatus-sprite-clothes';
      spriteClothes.id = 'hstatus-sprite-clothes';
      spriteClothes.alt = 'Hstatus角色服装';

      // 将立绘与精液层、服装添加到图片容器中（顺序：body → cum → clothes，层级由 z-index 控制）
      spriteImages.appendChild(spriteBody);
      spriteImages.appendChild(spriteCumChest);
      spriteImages.appendChild(spriteCumBelly);
      spriteImages.appendChild(spriteCumLeg);
      spriteImages.appendChild(spriteClothes);

      // 立绘遮罩层（仅包裹立绘，子宫弹窗在抖动容器内但不在此层内，故不受最外层遮罩影响）
      const spriteMaskWrap = document.createElement('div');
      spriteMaskWrap.className = 'hstatus-sprite-mask-wrap';
      spriteMaskWrap.id = 'hstatus-sprite-mask-wrap';
      spriteMaskWrap.appendChild(spriteImages);
      characterShake.appendChild(spriteMaskWrap);
      // 子宫精液弹窗（与立绘同属 characterShake，抖动完全一致；不在 sprite-mask-wrap 内故不受径向遮罩影响）
      const wombPopup = document.createElement('img');
      wombPopup.className = 'hstatus-womb-popup';
      wombPopup.id = 'hstatus-womb-popup';
      wombPopup.alt = '子宫精液';
      characterShake.appendChild(wombPopup);

      // 将抖动容器添加到遮罩容器中
      maskWrapper.appendChild(characterShake);

      // 创建文字面板容器
      const textPanelsContainer = document.createElement('div');
      textPanelsContainer.className = 'hstatus-text-panels';
      textPanelsContainer.id = 'hstatus-text-panels';

      // 创建左侧文字面板
      const leftPanel = document.createElement('div');
      leftPanel.className = 'hstatus-text-panel-left';
      leftPanel.id = 'hstatus-text-panel-left';
      const leftContent = document.createElement('div');
      leftContent.className = 'hstatus-text-content';
      leftContent.id = 'hstatus-text-content-left';
      leftPanel.appendChild(leftContent);

      // 创建右侧文字面板
      const rightPanel = document.createElement('div');
      rightPanel.className = 'hstatus-text-panel-right';
      rightPanel.id = 'hstatus-text-panel-right';
      const rightContent = document.createElement('div');
      rightContent.className = 'hstatus-text-content';
      rightContent.id = 'hstatus-text-content-right';
      rightPanel.appendChild(rightContent);

      textPanelsContainer.appendChild(leftPanel);
      textPanelsContainer.appendChild(rightPanel);

      // 创建外层高光层（平行四边形遮罩从左往右移动）
      const outerHighlight = document.createElement('img');
      outerHighlight.className = 'hstatus-outer-highlight';
      outerHighlight.id = 'hstatus-outer-highlight';
      outerHighlight.src = 'https://files.catbox.moe/e7e84g.png';
        outerHighlight.alt = 'Hstatus外层高光';

        // 重置界面状态为纯爱主界面
        hstatusViewMode = 'main';

        // 创建指向箭头（上方正中，旋转180度）- 纯爱主界面
      const cursorUpMain = document.createElement('img');
      cursorUpMain.className = 'hstatus-cursor-up';
      cursorUpMain.id = 'hstatus-cursor-up-main';
      cursorUpMain.src = 'https://files.catbox.moe/dgdqmk.png';
      cursorUpMain.alt = '指向箭头（向上）';

      // 创建指向箭头（下方正中）- 纯爱主界面
      const cursorDown = document.createElement('img');
      cursorDown.className = 'hstatus-cursor-down';
      cursorDown.id = 'hstatus-cursor-down';
      cursorDown.src = 'https://files.catbox.moe/dgdqmk.png';
      cursorDown.alt = '指向箭头（下方）';

      // 创建指向箭头（右侧正中，逆时针旋转90度）- 纯爱主界面
      const cursorRight = document.createElement('img');
      cursorRight.className = 'hstatus-cursor-right';
      cursorRight.id = 'hstatus-cursor-right';
      cursorRight.src = 'https://files.catbox.moe/dgdqmk.png';
      cursorRight.alt = '指向箭头（右侧）';

      // 淡出文字和箭头的函数（立绘服装不消失）
      function fadeOutTextAndSprite() {
        const textPanels = document.getElementById('hstatus-text-panels');
        // 获取所有可能的箭头元素
        const cursorDownEl = document.getElementById('hstatus-cursor-down');
        const cursorRightEl = document.getElementById('hstatus-cursor-right');
        const cursorUpEl = document.getElementById('hstatus-cursor-up');
        const cursorUpMainEl = document.getElementById('hstatus-cursor-up-main');
        const cursorDownChestEl = document.getElementById('hstatus-cursor-down-chest');
        const cursorRightSubEl = document.getElementById('hstatus-cursor-right-sub');
        const cursorRightHeadEl = document.getElementById('hstatus-cursor-right-head');
        const cursorRightFootEl = document.getElementById('hstatus-cursor-right-foot');

        if (textPanels) {
          // 先移除所有淡入淡出类，重置状态，确保可以反复触发动画
          textPanels.classList.remove('hstatus-fade-out');
          textPanels.classList.remove('hstatus-fade-in');
          // 强制重排，确保状态重置
          void textPanels.offsetHeight;
          // 重新添加淡出类，触发动画
          textPanels.classList.add('hstatus-fade-out');
        }
        // 不淡出立绘（maskWrapper），保持立绘和服装显示
        // 淡出所有箭头（箭头也需要重置才能反复触发）
        const arrows = [cursorDownEl, cursorRightEl, cursorUpEl, cursorUpMainEl, cursorDownChestEl, cursorRightSubEl, cursorRightHeadEl, cursorRightFootEl];
        arrows.forEach(arrow => {
          if (arrow) {
            arrow.classList.remove('hstatus-fade-out');
            void arrow.offsetHeight; // 强制重排
            arrow.classList.add('hstatus-fade-out');
          }
        });
      }

      // 只淡出文字的函数（不淡出箭头）
      function fadeOutTextOnly() {
        const textPanels = document.getElementById('hstatus-text-panels');
        if (textPanels) {
          // 先移除所有淡入淡出类，重置状态，确保可以反复触发动画
          textPanels.classList.remove('hstatus-fade-out');
          textPanels.classList.remove('hstatus-fade-in');
          // 强制重排，确保状态重置
          void textPanels.offsetHeight;
          // 重新添加淡出类，触发动画
          textPanels.classList.add('hstatus-fade-out');
        }
      }

      // 淡入文字的函数（反向执行淡出）
      function fadeInText() {
        const textPanels = document.getElementById('hstatus-text-panels');
        if (textPanels) {
          // 先移除所有淡入淡出类，重置状态，确保可以反复触发动画
          textPanels.classList.remove('hstatus-fade-out');
          textPanels.classList.remove('hstatus-fade-in');
          // 设置透明度为0作为起始状态
          textPanels.style.opacity = '0';
          // 强制重排，确保状态重置
          void textPanels.offsetHeight;
          // 重新添加淡入类，触发动画
          textPanels.classList.add('hstatus-fade-in');
        }
      }

      // 创建纯爱主界面的箭头（向上、向右、向下）
      function createMainViewCursors() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;

        // 创建向上箭头（上方正中，旋转180度）- 进入纯爱头部界面
        const cursorUpMain = document.createElement('img');
        cursorUpMain.className = 'hstatus-cursor-up';
        cursorUpMain.id = 'hstatus-cursor-up-main';
        cursorUpMain.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorUpMain.alt = '指向箭头（向上）';

        // 创建向下箭头（下方正中）- 进入纯爱胸部界面
        const cursorDown = document.createElement('img');
        cursorDown.className = 'hstatus-cursor-down';
        cursorDown.id = 'hstatus-cursor-down';
        cursorDown.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorDown.alt = '指向箭头（下方）';

        // 创建向右箭头（右侧正中，逆时针旋转90度）
        const cursorRight = document.createElement('img');
        cursorRight.className = 'hstatus-cursor-right';
        cursorRight.id = 'hstatus-cursor-right';
        cursorRight.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorRight.alt = '指向箭头（右侧）';

        // 触摸滑动处理（手机端）
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        const minSwipeDistance = 50;

        // 向上箭头：点击或向下滑动触发 - 进入纯爱头部界面
        cursorUpMain.addEventListener('click', (e) => {
          e.stopPropagation();
          // 0s: 清空所有箭头
          removeAllCursors();
          // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
          requestAnimationFrame(() => {
            // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
            fadeOutTextOnly();
            hstatusViewMode = 'head';
            console.log('[Hstatus] 进入纯爱头部界面');
            const maskWrapper = document.getElementById('hstatus-mask-wrapper');
            if (maskWrapper) {
              maskWrapper.classList.add('head-view');
              // 移除遮罩层的反向移动类，让遮罩层回到头部界面状态（67%位置）
              maskWrapper.classList.remove('sprite-main-view');
            }
            // 移除立绘的反向移动类，让立绘回到头部界面状态
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) spriteImages.classList.remove('sprite-main-view');
            if (spriteBody) spriteBody.classList.remove('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
            // 0s: 添加向右和向下的箭头（在动画开始后立即添加）
            createHeadViewCursors();
            // 等待动画完成后更新文字并淡入
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 500);
          });
        });

        cursorUpMain.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorUpMain.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            // 0s: 清空所有箭头
            removeAllCursors();
            // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
            requestAnimationFrame(() => {
              // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
              fadeOutTextOnly();
              hstatusViewMode = 'head';
              console.log('[Hstatus] 进入纯爱头部界面（滑动）');
              const maskWrapper = document.getElementById('hstatus-mask-wrapper');
              if (maskWrapper) {
                maskWrapper.classList.add('head-view');
                // 移除遮罩层的反向移动类，让遮罩层回到头部界面状态（67%位置）
                maskWrapper.classList.remove('sprite-main-view');
              }
              // 移除立绘的反向移动类，让立绘回到头部界面状态
              const spriteImages = document.getElementById('hstatus-sprite-images');
              const spriteBody = document.getElementById('hstatus-sprite-body');
              const spriteClothes = document.getElementById('hstatus-sprite-clothes');
              if (spriteImages) spriteImages.classList.remove('sprite-main-view');
              if (spriteBody) spriteBody.classList.remove('sprite-main-view');
              if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
              // 0s: 添加向右和向下的箭头（在动画开始后立即添加）
              createHeadViewCursors();
              // 等待动画完成后更新文字并淡入
              setTimeout(async () => {
                await updateHstatusText();
                fadeInText();
              }, 500);
            });
          }
        });

        // 下方箭头：点击或向上滑动触发 - 进入纯爱胸部界面
        cursorDown.addEventListener('click', (e) => {
          e.stopPropagation();
          // 0s: 清空所有箭头
          removeAllCursors();
          // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
          requestAnimationFrame(() => {
            // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
            fadeOutTextOnly();
            hstatusViewMode = 'chest';
            console.log('[Hstatus] 进入纯爱胸部界面');
            // 确保左侧文本可见（右侧隐藏），以便后续淡入动画正常工作
            const leftContent = document.getElementById('hstatus-text-content-left');
            const rightContent = document.getElementById('hstatus-text-content-right');
            if (leftContent) {
              leftContent.style.display = '';
              // 重置淡入淡出类，确保可以反复触发
              const textPanels = document.getElementById('hstatus-text-panels');
              if (textPanels) {
                textPanels.classList.remove('hstatus-fade-out');
                textPanels.classList.remove('hstatus-fade-in');
                textPanels.style.opacity = '0';
                void textPanels.offsetHeight; // 强制重排
              }
            }
            if (rightContent) {
              rightContent.textContent = '';
              rightContent.style.display = 'none';
            }
            // 遮罩不变化，只改变立绘内容的位置和大小（同步执行顶部和底部缩放）
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) {
              spriteImages.classList.add('chest-view');
              spriteImages.classList.remove('sprite-main-view');
            }
            if (spriteBody) spriteBody.classList.remove('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
            // 0s: 添加箭头（在动画开始后立即添加）
            createChestViewCursors();
            // 等待动画完成后更新文字并淡入
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 500);
          });
        });

        cursorDown.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorDown.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY < 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            // 0s: 清空所有箭头
            removeAllCursors();
            // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
            requestAnimationFrame(() => {
              // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
              fadeOutTextOnly();
              hstatusViewMode = 'chest';
              console.log('[Hstatus] 进入纯爱胸部界面（滑动）');
              // 确保左侧文本可见（右侧隐藏），以便后续淡入动画正常工作
              const leftContent = document.getElementById('hstatus-text-content-left');
              const rightContent = document.getElementById('hstatus-text-content-right');
              if (leftContent) {
                leftContent.style.display = '';
                // 重置淡入淡出类，确保可以反复触发
                const textPanels = document.getElementById('hstatus-text-panels');
                if (textPanels) {
                  textPanels.classList.remove('hstatus-fade-out');
                  textPanels.classList.remove('hstatus-fade-in');
                  textPanels.style.opacity = '0';
                  void textPanels.offsetHeight; // 强制重排
                }
              }
              if (rightContent) {
                rightContent.textContent = '';
                rightContent.style.display = 'none';
              }
              // 遮罩不变化，只改变立绘内容的位置和大小（同步执行顶部和底部缩放）
              const spriteImages = document.getElementById('hstatus-sprite-images');
              const spriteBody = document.getElementById('hstatus-sprite-body');
              const spriteClothes = document.getElementById('hstatus-sprite-clothes');
              if (spriteImages) {
                spriteImages.classList.add('chest-view');
                spriteImages.classList.remove('sprite-main-view');
              }
              if (spriteBody) spriteBody.classList.remove('sprite-main-view');
              if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
              // 0s: 添加箭头（在动画开始后立即添加）
              createChestViewCursors();
              // 等待动画完成后更新文字并淡入
              setTimeout(async () => {
                await updateHstatusText();
                fadeInText();
              }, 500);
            });
          }
        });

        // 右侧箭头：已设为无效，不响应点击或滑动
        cursorRight.addEventListener('click', (e) => {
          e.stopPropagation();
        });
        cursorRight.addEventListener('touchstart', () => {});
        cursorRight.addEventListener('touchend', () => {});

        container.appendChild(cursorUpMain);
        container.appendChild(cursorDown);
        container.appendChild(cursorRight);
      }

      // 删除所有箭头的辅助函数
      function removeAllCursors() {
        const cursorIds = [
          'hstatus-cursor-down',
          'hstatus-cursor-right',
          'hstatus-cursor-up',
          'hstatus-cursor-up-main',
          'hstatus-cursor-down-chest',
          'hstatus-cursor-right-sub',
          'hstatus-cursor-right-head',
          'hstatus-cursor-right-foot',
          'hstatus-cursor-up-crotch',
          'hstatus-cursor-right-crotch'
        ];
        cursorIds.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.remove();
        });
      }

      // 返回纯爱主界面的函数
      function returnToMainView() {
        removeAllCursors();
        hstatusViewMode = 'main';
        console.log('[Hstatus] 返回纯爱主界面');
        // 移除头部界面的立绘位置类，回到默认位置
        const maskWrapper = document.getElementById('hstatus-mask-wrapper');
        if (maskWrapper) {
          maskWrapper.classList.remove('head-view');
        }
        // 恢复左右两侧文本显示
        const leftContent = document.getElementById('hstatus-text-content-left');
        const rightContent = document.getElementById('hstatus-text-content-right');
        if (leftContent) {
          leftContent.style.display = '';
        }
        if (rightContent) {
          rightContent.style.display = '';
        }
        createMainViewCursors();
        // 更新文本内容并淡入
        setTimeout(async () => {
          await updateHstatusText();
          fadeInText();
        }, 100);
      }

      // 创建纯爱头部界面的箭头（向下和向右）- 复制纯爱胸部界面的代码
      function createHeadViewCursors() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;

        // 创建向下箭头（下方正中）- 进入纯爱主界面
        const cursorDown = document.createElement('img');
        cursorDown.className = 'hstatus-cursor-down';
        cursorDown.id = 'hstatus-cursor-down';
        cursorDown.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorDown.alt = '指向箭头（下方）';

        // 创建向右箭头（右侧正中，逆时针旋转90度）
        const cursorRightHead = document.createElement('img');
        cursorRightHead.className = 'hstatus-cursor-right';
        cursorRightHead.id = 'hstatus-cursor-right-head';
        cursorRightHead.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorRightHead.alt = '指向箭头（右侧）';

        // 触摸滑动处理（手机端）
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        const minSwipeDistance = 50;

        // 向下箭头：点击或向上滑动触发 - 进入纯爱主界面
        cursorDown.addEventListener('click', (e) => {
          e.stopPropagation();
          fadeOutTextAndSprite();
            setTimeout(() => {
              removeAllCursors();
              hstatusViewMode = 'main';
              console.log('[Hstatus] 进入纯爱主界面');
              // 遮罩层和立绘都添加反向移动类，让它们回到主界面状态（50%位置）
              const maskWrapper = document.getElementById('hstatus-mask-wrapper');
              const spriteImages = document.getElementById('hstatus-sprite-images');
              const spriteBody = document.getElementById('hstatus-sprite-body');
              const spriteClothes = document.getElementById('hstatus-sprite-clothes');
              if (maskWrapper) maskWrapper.classList.add('sprite-main-view');
              if (spriteImages) spriteImages.classList.add('sprite-main-view');
              if (spriteBody) spriteBody.classList.add('sprite-main-view');
              if (spriteClothes) spriteClothes.classList.add('sprite-main-view');
              // 恢复左右两侧文本显示
              const leftContent = document.getElementById('hstatus-text-content-left');
              const rightContent = document.getElementById('hstatus-text-content-right');
              if (leftContent) {
                leftContent.style.display = '';
              }
              if (rightContent) {
                rightContent.style.display = '';
              }
              createMainViewCursors();
              // 更新文本内容并淡入
              setTimeout(async () => {
                await updateHstatusText();
                fadeInText();
              }, 100);
            }, 500);
        });

        cursorDown.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorDown.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY < 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            fadeOutTextAndSprite();
            setTimeout(() => {
              removeAllCursors();
              hstatusViewMode = 'main';
              console.log('[Hstatus] 进入纯爱主界面（滑动）');
              // 遮罩层和立绘都添加反向移动类，让它们回到主界面状态（50%位置）
              const maskWrapper = document.getElementById('hstatus-mask-wrapper');
              const spriteImages = document.getElementById('hstatus-sprite-images');
              const spriteBody = document.getElementById('hstatus-sprite-body');
              const spriteClothes = document.getElementById('hstatus-sprite-clothes');
              if (maskWrapper) maskWrapper.classList.add('sprite-main-view');
              if (spriteImages) spriteImages.classList.add('sprite-main-view');
              if (spriteBody) spriteBody.classList.add('sprite-main-view');
              if (spriteClothes) spriteClothes.classList.add('sprite-main-view');
              // 恢复左右两侧文本显示
              const leftContent = document.getElementById('hstatus-text-content-left');
              const rightContent = document.getElementById('hstatus-text-content-right');
              if (leftContent) {
                leftContent.style.display = '';
              }
              if (rightContent) {
                rightContent.style.display = '';
              }
              createMainViewCursors();
              // 更新文本内容并淡入
              setTimeout(async () => {
                await updateHstatusText();
                fadeInText();
              }, 100);
            }, 500);
          }
        });

        // 向右箭头：已设为无效
        cursorRightHead.addEventListener('click', (e) => { e.stopPropagation(); });
        cursorRightHead.addEventListener('touchstart', () => {});
        cursorRightHead.addEventListener('touchend', () => {});

        container.appendChild(cursorDown);
        container.appendChild(cursorRightHead);
      }

      // 创建纯爱胸部界面的箭头（向上、向下、向右）
      function createChestViewCursors() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;

        // 创建向上箭头（上方正中，旋转180度）- 进入纯爱主界面
        const cursorUp = document.createElement('img');
        cursorUp.className = 'hstatus-cursor-up';
        cursorUp.id = 'hstatus-cursor-up';
        cursorUp.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorUp.alt = '指向箭头（向上）';

        // 创建向下箭头（下方正中）- 进入纯爱足部界面
        const cursorDownChest = document.createElement('img');
        cursorDownChest.className = 'hstatus-cursor-down';
        cursorDownChest.id = 'hstatus-cursor-down-chest';
        cursorDownChest.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorDownChest.alt = '指向箭头（下方）';

        // 创建向右箭头（右侧正中，逆时针旋转90度）
        const cursorRightSub = document.createElement('img');
        cursorRightSub.className = 'hstatus-cursor-right';
        cursorRightSub.id = 'hstatus-cursor-right-sub';
        cursorRightSub.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorRightSub.alt = '指向箭头（右侧）';

        // 触摸滑动处理（手机端）
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        const minSwipeDistance = 50;

        // 向上箭头：点击或向下滑动触发 - 进入纯爱主界面
        cursorUp.addEventListener('click', (e) => {
          e.stopPropagation();
          // 0s: 清空所有箭头
          removeAllCursors();
          // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
          requestAnimationFrame(() => {
            // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始（反向动画）
            fadeOutTextOnly();
            hstatusViewMode = 'main';
            console.log('[Hstatus] 进入纯爱主界面');
            // 移除胸部界面的立绘位置类，触发反向动画（从300vh回到140vh，从translateY(-50vh)回到translateY(0)）
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) {
              spriteImages.classList.remove('chest-view');
              spriteImages.classList.add('sprite-main-view');
            }
            if (spriteBody) spriteBody.classList.add('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.add('sprite-main-view');
            // 移除头部界面的立绘位置类（如果存在）
            const maskWrapper = document.getElementById('hstatus-mask-wrapper');
            if (maskWrapper) {
              maskWrapper.classList.remove('head-view');
            }
            // 恢复左右两侧文本显示
            const leftContent = document.getElementById('hstatus-text-content-left');
            const rightContent = document.getElementById('hstatus-text-content-right');
            if (leftContent) {
              leftContent.style.display = '';
            }
            if (rightContent) {
              rightContent.style.display = '';
            }
            // 重置淡入淡出类，确保可以反复触发
            const textPanels = document.getElementById('hstatus-text-panels');
            if (textPanels) {
              textPanels.classList.remove('hstatus-fade-out');
              textPanels.classList.remove('hstatus-fade-in');
              textPanels.style.opacity = '0';
              void textPanels.offsetHeight; // 强制重排
            }
            // 0s: 添加箭头（在动画开始后立即添加）
            createMainViewCursors();
            // 等待动画完成后更新文本内容并淡入
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 500);
          });
        });

        cursorUp.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorUp.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            // 0s: 清空所有箭头
            removeAllCursors();
            // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
            requestAnimationFrame(() => {
              // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始（反向动画）
              fadeOutTextOnly();
              hstatusViewMode = 'main';
              console.log('[Hstatus] 进入纯爱主界面（滑动）');
              // 移除胸部界面的立绘位置类，触发反向动画（从300vh回到140vh，从translateY(-50vh)回到translateY(0)）
              const spriteImages = document.getElementById('hstatus-sprite-images');
              const spriteBody = document.getElementById('hstatus-sprite-body');
              const spriteClothes = document.getElementById('hstatus-sprite-clothes');
              if (spriteImages) {
                spriteImages.classList.remove('chest-view');
                spriteImages.classList.add('sprite-main-view');
              }
              if (spriteBody) spriteBody.classList.add('sprite-main-view');
              if (spriteClothes) spriteClothes.classList.add('sprite-main-view');
              // 移除头部界面的立绘位置类（如果存在）
              const maskWrapper = document.getElementById('hstatus-mask-wrapper');
              if (maskWrapper) {
                maskWrapper.classList.remove('head-view');
              }
              // 恢复左右两侧文本显示
              const leftContent = document.getElementById('hstatus-text-content-left');
              const rightContent = document.getElementById('hstatus-text-content-right');
              if (leftContent) {
                leftContent.style.display = '';
              }
              if (rightContent) {
                rightContent.style.display = '';
              }
              // 0s: 添加箭头（在动画开始后立即添加）
              createMainViewCursors();
              // 等待动画完成后更新文本内容并淡入
              setTimeout(async () => {
                await updateHstatusText();
                fadeInText();
              }, 500);
            });
          }
        });

        // 向下箭头：点击或向上滑动触发 - 进入阴部界面（由胸部位置变换，显示阴部界面左侧文段）
        cursorDownChest.addEventListener('click', (e) => {
          e.stopPropagation();
          removeAllCursors();
          fadeOutTextOnly();
          hstatusViewMode = 'crotch';
          console.log('[Hstatus] 进入阴部界面');
          const spriteImages = document.getElementById('hstatus-sprite-images');
          const spriteBody = document.getElementById('hstatus-sprite-body');
          const spriteClothes = document.getElementById('hstatus-sprite-clothes');
          if (spriteImages) {
            spriteImages.classList.remove('chest-view');
            spriteImages.classList.add('crotch-view');
          }
          if (spriteBody) spriteBody.classList.remove('sprite-main-view');
          if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
          createCrotchViewCursors();
          const leftContent = document.getElementById('hstatus-text-content-left');
          const rightContent = document.getElementById('hstatus-text-content-right');
          if (leftContent) leftContent.style.display = '';
          if (rightContent) rightContent.style.display = 'none';
          const textPanels = document.getElementById('hstatus-text-panels');
          if (textPanels) {
            textPanels.classList.remove('hstatus-fade-out');
            textPanels.classList.remove('hstatus-fade-in');
            textPanels.style.opacity = '0';
          }
          setTimeout(async () => {
            await updateHstatusText();
            fadeInText();
            const snap = (getLastDialogueLayer() && getLastDialogueLayer().varsSnapshot) ? getLastDialogueLayer().varsSnapshot : ERA.currentVars;
            updateWombPopup(snap);
          }, 500);
        });

        cursorDownChest.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorDownChest.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY < 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            removeAllCursors();
            fadeOutTextOnly();
            hstatusViewMode = 'crotch';
            console.log('[Hstatus] 进入阴部界面（滑动）');
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) {
              spriteImages.classList.remove('chest-view');
              spriteImages.classList.add('crotch-view');
            }
            if (spriteBody) spriteBody.classList.remove('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
            createCrotchViewCursors();
            const leftContent = document.getElementById('hstatus-text-content-left');
            const rightContent = document.getElementById('hstatus-text-content-right');
            if (leftContent) leftContent.style.display = '';
            if (rightContent) rightContent.style.display = 'none';
            const textPanels = document.getElementById('hstatus-text-panels');
            if (textPanels) {
              textPanels.classList.remove('hstatus-fade-out');
              textPanels.classList.remove('hstatus-fade-in');
              textPanels.style.opacity = '0';
            }
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
              const snap = (getLastDialogueLayer() && getLastDialogueLayer().varsSnapshot) ? getLastDialogueLayer().varsSnapshot : ERA.currentVars;
              updateWombPopup(snap);
            }, 500);
          }
        });

        // 向右箭头：已设为无效
        cursorRightSub.addEventListener('click', (e) => { e.stopPropagation(); });
        cursorRightSub.addEventListener('touchstart', () => {});
        cursorRightSub.addEventListener('touchend', () => {});

        container.appendChild(cursorUp);
        container.appendChild(cursorDownChest);
        container.appendChild(cursorRightSub);
      }

      // 创建阴部界面的箭头（向上返回胸部，向右已无效）
      function createCrotchViewCursors() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;

        const cursorUp = document.createElement('img');
        cursorUp.className = 'hstatus-cursor-up';
        cursorUp.id = 'hstatus-cursor-up-crotch';
        cursorUp.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorUp.alt = '指向箭头（向上）';

        const cursorRightCrotch = document.createElement('img');
        cursorRightCrotch.className = 'hstatus-cursor-right';
        cursorRightCrotch.id = 'hstatus-cursor-right-crotch';
        cursorRightCrotch.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorRightCrotch.alt = '指向箭头（右侧）';

        let touchStartX = 0, touchStartY = 0, touchEndX = 0, touchEndY = 0;
        const minSwipeDistance = 50;

        // 向上箭头：返回胸部界面，恢复显示胸部界面文字，隐藏子宫弹窗
        cursorUp.addEventListener('click', (e) => {
          e.stopPropagation();
          removeAllCursors();
          hstatusViewMode = 'chest';
          console.log('[Hstatus] 返回胸部界面');
          const wombEl = document.getElementById('hstatus-womb-popup');
          if (wombEl) wombEl.style.display = 'none';
          const spriteImages = document.getElementById('hstatus-sprite-images');
          const spriteBody = document.getElementById('hstatus-sprite-body');
          const spriteClothes = document.getElementById('hstatus-sprite-clothes');
          if (spriteImages) {
            spriteImages.classList.remove('crotch-view');
            spriteImages.classList.add('chest-view');
          }
          if (spriteBody) spriteBody.classList.remove('sprite-main-view');
          if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
          createChestViewCursors();
          // 恢复胸部界面文字：先确保左侧可见，再更新内容并淡入
          const leftContent = document.getElementById('hstatus-text-content-left');
          const rightContent = document.getElementById('hstatus-text-content-right');
          if (leftContent) leftContent.style.display = '';
          if (rightContent) rightContent.style.display = 'none';
          const textPanels = document.getElementById('hstatus-text-panels');
          if (textPanels) {
            textPanels.classList.remove('hstatus-fade-out');
            textPanels.classList.remove('hstatus-fade-in');
            textPanels.style.opacity = '0';
          }
          setTimeout(async () => {
            await updateHstatusText();
            fadeInText();
          }, 500);
        });

        cursorUp.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });
        cursorUp.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
          if (deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            removeAllCursors();
            hstatusViewMode = 'chest';
            console.log('[Hstatus] 返回胸部界面（滑动）');
            const wombEl = document.getElementById('hstatus-womb-popup');
            if (wombEl) wombEl.style.display = 'none';
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) {
              spriteImages.classList.remove('crotch-view');
              spriteImages.classList.add('chest-view');
            }
            if (spriteBody) spriteBody.classList.remove('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
            createChestViewCursors();
            const leftContent = document.getElementById('hstatus-text-content-left');
            const rightContent = document.getElementById('hstatus-text-content-right');
            if (leftContent) leftContent.style.display = '';
            if (rightContent) rightContent.style.display = 'none';
            const textPanels = document.getElementById('hstatus-text-panels');
            if (textPanels) {
              textPanels.classList.remove('hstatus-fade-out');
              textPanels.classList.remove('hstatus-fade-in');
              textPanels.style.opacity = '0';
            }
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 500);
          }
        });

        // 向右箭头：已设为无效
        cursorRightCrotch.addEventListener('click', (e) => { e.stopPropagation(); });
        cursorRightCrotch.addEventListener('touchstart', () => {});
        cursorRightCrotch.addEventListener('touchend', () => {});

        container.appendChild(cursorUp);
        container.appendChild(cursorRightCrotch);
      }

      // 创建纯爱足部界面的箭头（向上，向右已无效）
      function createFootViewCursors() {
        const container = document.querySelector('.hstatus-table-container');
        if (!container) return;

        // 创建向上箭头（上方正中，旋转180度）- 进入纯爱胸部界面
        const cursorUp = document.createElement('img');
        cursorUp.className = 'hstatus-cursor-up';
        cursorUp.id = 'hstatus-cursor-up';
        cursorUp.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorUp.alt = '指向箭头（向上）';

        // 创建向右箭头（右侧正中，逆时针旋转90度）
        const cursorRightFoot = document.createElement('img');
        cursorRightFoot.className = 'hstatus-cursor-right';
        cursorRightFoot.id = 'hstatus-cursor-right-foot';
        cursorRightFoot.src = 'https://files.catbox.moe/dgdqmk.png';
        cursorRightFoot.alt = '指向箭头（右侧）';

        // 触摸滑动处理（手机端）
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        const minSwipeDistance = 50;

        // 向上箭头：点击或向下滑动触发 - 进入纯爱胸部界面
        cursorUp.addEventListener('click', (e) => {
          e.stopPropagation();
          fadeOutTextAndSprite();
          setTimeout(() => {
            removeAllCursors();
            hstatusViewMode = 'chest';
            console.log('[Hstatus] 进入纯爱胸部界面');
            createChestViewCursors();
          }, 500);
        });

        cursorUp.addEventListener('touchstart', (e) => {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        });

        cursorUp.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].clientX;
          touchEndY = e.changedTouches[0].clientY;
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
            e.preventDefault();
            fadeOutTextAndSprite();
            setTimeout(() => {
              removeAllCursors();
              hstatusViewMode = 'chest';
              console.log('[Hstatus] 进入纯爱胸部界面（滑动）');
              createChestViewCursors();
            }, 500);
          }
        });

        // 向右箭头：已设为无效
        cursorRightFoot.addEventListener('click', (e) => { e.stopPropagation(); });
        cursorRightFoot.addEventListener('touchstart', () => {});
        cursorRightFoot.addEventListener('touchend', () => {});

        container.appendChild(cursorUp);
        container.appendChild(cursorRightFoot);
      }

      // 触摸滑动处理（手机端）- 纯爱主界面
      let touchStartX = 0;
      let touchStartY = 0;
      let touchEndX = 0;
      let touchEndY = 0;
      const minSwipeDistance = 50; // 最小滑动距离

      // 向上箭头：点击或向下滑动触发 - 进入纯爱头部界面
      cursorUpMain.addEventListener('click', (e) => {
        e.stopPropagation();
        fadeOutTextAndSprite();
        // 先文字消失，然后在文字淡出完成后添加人物缓动效果
        setTimeout(() => {
          removeAllCursors();
          hstatusViewMode = 'head';
          console.log('[Hstatus] 进入纯爱头部界面');
          // 添加头部界面的立绘位置类，触发缓动动画
          const maskWrapper = document.getElementById('hstatus-mask-wrapper');
          if (maskWrapper) {
            maskWrapper.classList.add('head-view');
          }
          createHeadViewCursors();
          // 更新文字并淡入
          setTimeout(async () => {
            await updateHstatusText();
            fadeInText();
          }, 100);
        }, 500);
      });

      cursorUpMain.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      });

      cursorUpMain.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        touchEndY = e.changedTouches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (deltaY > 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
          e.preventDefault();
          fadeOutTextAndSprite();
          // 先文字消失，然后在文字淡出完成后添加人物缓动效果
          setTimeout(() => {
            removeAllCursors();
            hstatusViewMode = 'head';
            console.log('[Hstatus] 进入纯爱头部界面（滑动）');
            // 添加头部界面的立绘位置类，触发缓动动画
            const maskWrapper = document.getElementById('hstatus-mask-wrapper');
            if (maskWrapper) {
              maskWrapper.classList.add('head-view');
            }
            createHeadViewCursors();
            // 更新文字并淡入
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 100);
          }, 500);
        }
      });

      // 下方箭头：点击或向上滑动触发 - 进入纯爱胸部界面
      cursorDown.addEventListener('click', (e) => {
        e.stopPropagation();
        // 0s: 清空所有箭头
        removeAllCursors();
        // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
        requestAnimationFrame(() => {
          // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
          fadeOutTextOnly();
          hstatusViewMode = 'chest';
          console.log('[Hstatus] 进入纯爱胸部界面');
          // 恢复左侧文本显示（右侧隐藏）
          const leftContent = document.getElementById('hstatus-text-content-left');
          const rightContent = document.getElementById('hstatus-text-content-right');
          if (leftContent) {
            leftContent.style.display = '';
          }
          if (rightContent) {
            rightContent.textContent = '';
            rightContent.style.display = 'none';
          }
          // 遮罩不变化，只改变立绘内容的位置和大小（同步执行顶部和底部缩放）
          const spriteImages = document.getElementById('hstatus-sprite-images');
          const spriteBody = document.getElementById('hstatus-sprite-body');
          const spriteClothes = document.getElementById('hstatus-sprite-clothes');
          if (spriteImages) {
            spriteImages.classList.add('chest-view');
            spriteImages.classList.remove('sprite-main-view');
          }
          if (spriteBody) spriteBody.classList.remove('sprite-main-view');
          if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
          // 0s: 添加箭头（在动画开始后立即添加）
          createChestViewCursors();
          // 等待动画完成后更新文字并淡入
          setTimeout(async () => {
            await updateHstatusText();
            fadeInText();
          }, 500);
        });
      });

      cursorDown.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      });

      cursorDown.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        touchEndY = e.changedTouches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        // 向上滑动（deltaY < 0）且距离足够
        if (deltaY < 0 && Math.abs(deltaY) > Math.abs(deltaX) && distance > minSwipeDistance) {
          e.preventDefault();
          // 0s: 清空所有箭头
          removeAllCursors();
          // 使用 requestAnimationFrame 确保文字和立绘动画在同一帧开始
          requestAnimationFrame(() => {
            // 0s开始: 淡出文字（0.5s）和改变立绘大小和位置（1.5s）同时开始
            fadeOutTextOnly();
            hstatusViewMode = 'chest';
            console.log('[Hstatus] 进入纯爱胸部界面（滑动）');
            // 恢复左侧文本显示（右侧隐藏）
            const leftContent = document.getElementById('hstatus-text-content-left');
            const rightContent = document.getElementById('hstatus-text-content-right');
            if (leftContent) {
              leftContent.style.display = '';
            }
            if (rightContent) {
              rightContent.textContent = '';
              rightContent.style.display = 'none';
            }
            // 遮罩不变化，只改变立绘内容的位置和大小（同步执行顶部和底部缩放）
            const spriteImages = document.getElementById('hstatus-sprite-images');
            const spriteBody = document.getElementById('hstatus-sprite-body');
            const spriteClothes = document.getElementById('hstatus-sprite-clothes');
            if (spriteImages) {
              spriteImages.classList.add('chest-view');
              spriteImages.classList.remove('sprite-main-view');
            }
            if (spriteBody) spriteBody.classList.remove('sprite-main-view');
            if (spriteClothes) spriteClothes.classList.remove('sprite-main-view');
            // 0s: 添加箭头（在动画开始后立即添加）
            createChestViewCursors();
            // 等待动画完成后更新文字并淡入
            setTimeout(async () => {
              await updateHstatusText();
              fadeInText();
            }, 500);
          });
        }
      });

      // 右侧箭头：点击或向左滑动触发 - 纯爱主界面
      cursorRight.addEventListener('click', (e) => {
        e.stopPropagation();
        fadeOutTextAndSprite();
      });

      cursorRight.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      });

      cursorRight.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        touchEndY = e.changedTouches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        // 向左滑动（deltaX < 0）且距离足够
        if (deltaX < 0 && Math.abs(deltaX) > Math.abs(deltaY) && distance > minSwipeDistance) {
          e.preventDefault();
          fadeOutTextAndSprite();
        }
      });

      // 将Hstatus表组、立绘遮罩容器、文字面板、外层高光层、指向箭头和退出按钮添加到容器中
      container.appendChild(tableGroup);
      container.appendChild(maskWrapper);
      container.appendChild(textPanelsContainer);
      container.appendChild(outerHighlight);
      container.appendChild(cursorUpMain);
      container.appendChild(cursorDown);
      container.appendChild(cursorRight);
      container.appendChild(exitBtn);
      overlay.appendChild(container);

      // 添加到页面
      document.body.appendChild(overlay);

      // 根据当前屏幕宽高比设置左右文字位置，监听 resize，并每秒再检测一次
      updateHstatusTextPanelPosition();
      hstatusResizeHandler = updateHstatusTextPanelPosition;
      window.addEventListener('resize', hstatusResizeHandler);
      hstatusPositionIntervalId = setInterval(updateHstatusTextPanelPosition, 1000);

      // 显示界面（添加show类触发动画）
      setTimeout(() => {
        overlay.classList.add('show');
        // 更新立绘（根据当前阶段和服装）
        updateHstatusSprite();
        // 更新文字内容
        updateHstatusText();
      }, 10);

      console.log('[Hstatus] Hstatus表界面已打开');
    }

    // 关闭Hstatus表界面
    function closeHstatusTable() {
      if (hstatusResizeHandler) {
        window.removeEventListener('resize', hstatusResizeHandler);
        hstatusResizeHandler = null;
      }
      if (hstatusPositionIntervalId !== null) {
        clearInterval(hstatusPositionIntervalId);
        hstatusPositionIntervalId = null;
      }
      const overlay = document.getElementById('hstatus-table-overlay');
      if (overlay) {
        overlay.classList.remove('show');
        // 等待动画完成后移除元素
        setTimeout(() => {
          if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        }, 300); // 与CSS动画时间一致
        console.log('[Hstatus] Hstatus表界面已关闭');
      }
    }

    // 根据精液状态变量更新 Hstatus 精液叠加层（阈值 5 和 30：<5 不显示，5-30 Little，>30 Much；层级低于服装，不参与服装遮罩）
    const CUM_URLS = {
      chestLittle: 'https://files.catbox.moe/htr1dh.png',
      chestMuch: 'https://files.catbox.moe/sct15g.png',
      bellyLittle: 'https://files.catbox.moe/1qk8mk.png',
      bellyMuch: 'https://files.catbox.moe/iznrta.png',
      legLittle: 'https://files.catbox.moe/j8g4g4.png',
      legMuch: 'https://files.catbox.moe/ay6ljp.png'
    };
    const WOMB_POPUP_URLS = [
      'https://files.catbox.moe/q6u20q.png',  // 0: 0-5
      'https://files.catbox.moe/9nv2qy.png',  // 1: 5-25
      'https://files.catbox.moe/d166xy.png',  // 2: 25-50
      'https://files.catbox.moe/8blqgc.png',  // 3: 50-75
      'https://files.catbox.moe/p9r91i.png'   // 4: 75+
    ];
    function updateHstatusCumOverlays(varsSnapshot) {
      const chestEl = document.getElementById('hstatus-sprite-cum-chest');
      const bellyEl = document.getElementById('hstatus-sprite-cum-belly');
      const legEl = document.getElementById('hstatus-sprite-cum-leg');
      if (!chestEl || !bellyEl || !legEl) return;
      const snap = varsSnapshot || ERA.currentVars || (typeof ERA !== 'undefined' && ERA.defaultVars) || {};
      // 支持嵌套路径与旧版扁平路径，无值时用 defaultVars 的 114
      const get = (nestedPath, flatPath) => {
        let v = getNestedValue(snap, nestedPath);
        if (v === undefined || v === null) v = getNestedValue(snap, flatPath);
        if ((v === undefined || v === null) && typeof ERA !== 'undefined' && ERA.defaultVars)
          v = getNestedValue(ERA.defaultVars, nestedPath);
        const n = parseInt(v, 10);
        return isNaN(n) ? 0 : n;
      };
      const chest = get('托莉娜.Hstate.表.精液状态.当前胸部精液量', '托莉娜.Hstate.表.当前胸部精液量');
      const belly = get('托莉娜.Hstate.表.精液状态.当前腹部精液量', '托莉娜.Hstate.表.当前腹部精液量');
      const leg = get('托莉娜.Hstate.表.精液状态.当前腿部精液量', '托莉娜.Hstate.表.当前腿部精液量');
      const setCum = (el, value, littleUrl, muchUrl) => {
        if (value < 5) {
          el.removeAttribute('src');
          el.style.display = 'none';
        } else {
          el.src = value <= 30 ? littleUrl : muchUrl;
          el.style.display = 'block'; /* 显式 block 确保在容器内显示 */
        }
      };
      setCum(chestEl, chest, CUM_URLS.chestLittle, CUM_URLS.chestMuch);
      setCum(bellyEl, belly, CUM_URLS.bellyLittle, CUM_URLS.bellyMuch);
      setCum(legEl, leg, CUM_URLS.legLittle, CUM_URLS.legMuch);
    }

    // 子宫精液弹窗：仅阴部界面显示，竖直居中、从右往左 33%，根据 子宫内你的精液量 选图（0-5→0，5-25→1，25-50→2，50-75→3，75+→4），层级高于服装且不受服装遮罩影响
    function updateWombPopup(varsSnapshot) {
      const el = document.getElementById('hstatus-womb-popup');
      if (!el) return;
      if (hstatusViewMode !== 'crotch') {
        el.style.display = 'none';
        return;
      }
      const snap = varsSnapshot || ERA.currentVars || (typeof ERA !== 'undefined' && ERA.defaultVars) || {};
      let v = getNestedValue(snap, '托莉娜.Hstate.表.阴部.子宫内你的精液量');
      if (v === undefined || v === null) v = getNestedValue(snap, '托莉娜.Hstate.表.子宫内你的精液量');
      if ((v === undefined || v === null) && typeof ERA !== 'undefined' && ERA.defaultVars)
        v = getNestedValue(ERA.defaultVars, '托莉娜.Hstate.表.阴部.子宫内你的精液量');
      const n = Math.max(0, parseInt(v, 10) || 0);
      let index = 0;
      if (n >= 75) index = 4;
      else if (n >= 50) index = 3;
      else if (n >= 25) index = 2;
      else if (n >= 5) index = 1;
      el.src = WOMB_POPUP_URLS[index];
      el.style.display = 'block';
    }

    // 更新Hstatus立绘（根据堕落阶段和服装，服装与堕落阶段分离）
    async function updateHstatusSprite() {
      const spriteBody = document.getElementById('hstatus-sprite-body');
      const spriteClothes = document.getElementById('hstatus-sprite-clothes');

      if (!spriteBody || !spriteClothes) {
        console.warn('[Hstatus] 立绘元素不存在');
        return;
      }

      try {
        // 获取当前运行时值（最后对话层快照）
        const lastLayer = getLastDialogueLayer();
        let varsSnapshot = null;

        if (lastLayer && lastLayer.varsSnapshot) {
          varsSnapshot = lastLayer.varsSnapshot;
        } else if (ERA.currentVars) {
          varsSnapshot = ERA.currentVars;
        } else {
          // 如果都没有，使用 getvar 获取
          const stage = await getvar('stat_data.托莉娜.基础.堕落阶段');
          const outfit = await getvar('stat_data.托莉娜.基础.服装');
          const stageNum = parseInt(stage, 10) || 1;
          const outfitValue = outfit || '常服';
          updateHstatusSpriteByStage(spriteBody, spriteClothes, stageNum, outfitValue);
          updateHstatusCumOverlays(ERA.currentVars);
          return;
        }

        // 从变量快照中获取阶段和服装
        const stage = getNestedValue(varsSnapshot, '托莉娜.基础.堕落阶段');
        const outfit = getNestedValue(varsSnapshot, '托莉娜.基础.服装');
        const stageNum = parseInt(stage, 10) || 1;
        const outfitValue = outfit || '常服';

        console.log('[Hstatus] 更新立绘 - 阶段:', stageNum, '服装:', outfitValue);

        updateHstatusSpriteByStage(spriteBody, spriteClothes, stageNum, outfitValue);
        updateHstatusCumOverlays(varsSnapshot);
      } catch (error) {
        console.warn('[Hstatus] 获取立绘信息失败，使用默认立绘:', error);
        // 使用默认阶段1的图片
        updateHstatusSpriteByStage(spriteBody, spriteClothes, 1, false);
        updateHstatusCumOverlays(ERA.currentVars);
      }
    }

    // 根据阶段和服装更新立绘图片（服装与堕落阶段分离）
    function updateHstatusSpriteByStage(bodyElement, clothesElement, stageNum, outfitValue) {
      let bodyUrl = '';
      let clothesUrl = '';

      // 根据服装值选择对应的立绘
      if (outfitValue === '女仆装') {
        // 女仆装模式：根据阶段选择
        if (stageNum === 1 || stageNum === 2) {
          bodyUrl = 'https://files.catbox.moe/hbwlvs.png';
          clothesUrl = 'https://files.catbox.moe/42fqqz.png';
        } else if (stageNum === 3 || stageNum === 4) {
          bodyUrl = 'https://files.catbox.moe/2nisdk.png';
          clothesUrl = 'https://files.catbox.moe/y8qk8b.png';
        } else {
          bodyUrl = 'https://files.catbox.moe/hbwlvs.png';
          clothesUrl = 'https://files.catbox.moe/42fqqz.png';
        }
      } else if (outfitValue === '常服') {
        // 常服：根据阶段选择Body，Clothes使用P1
        switch (stageNum) {
          case 1:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/8dussi.png';
            break;
          case 2:
            bodyUrl = 'https://files.catbox.moe/330l0g.png';
            clothesUrl = 'https://files.catbox.moe/8dussi.png';
            break;
          case 3:
            bodyUrl = 'https://files.catbox.moe/l9h2lz.png';
            clothesUrl = 'https://files.catbox.moe/8dussi.png';
            break;
          case 4:
            bodyUrl = 'https://files.catbox.moe/6qamux.png';
            clothesUrl = 'https://files.catbox.moe/8dussi.png';
            break;
          default:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/8dussi.png';
        }
      } else if (outfitValue === '暴露常服') {
        // 暴露常服：根据阶段选择Body，Clothes使用P2
        switch (stageNum) {
          case 1:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/ft5fz7.png';
            break;
          case 2:
            bodyUrl = 'https://files.catbox.moe/330l0g.png';
            clothesUrl = 'https://files.catbox.moe/ft5fz7.png';
            break;
          case 3:
            bodyUrl = 'https://files.catbox.moe/l9h2lz.png';
            clothesUrl = 'https://files.catbox.moe/ft5fz7.png';
            break;
          case 4:
            bodyUrl = 'https://files.catbox.moe/6qamux.png';
            clothesUrl = 'https://files.catbox.moe/ft5fz7.png';
            break;
          default:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/ft5fz7.png';
        }
      } else if (outfitValue === '魅魔常服') {
        // 魅魔常服：根据阶段选择Body，Clothes使用P3
        switch (stageNum) {
          case 1:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/4uv97f.png';
            break;
          case 2:
            bodyUrl = 'https://files.catbox.moe/330l0g.png';
            clothesUrl = 'https://files.catbox.moe/4uv97f.png';
            break;
          case 3:
            bodyUrl = 'https://files.catbox.moe/l9h2lz.png';
            clothesUrl = 'https://files.catbox.moe/4uv97f.png';
            break;
          case 4:
            bodyUrl = 'https://files.catbox.moe/6qamux.png';
            clothesUrl = 'https://files.catbox.moe/4uv97f.png';
            break;
          default:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/4uv97f.png';
        }
      } else if (outfitValue === '魔王服') {
        // 魔王服：根据阶段选择Body，Clothes使用P4
        switch (stageNum) {
          case 1:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/goz9h9.png';
            break;
          case 2:
            bodyUrl = 'https://files.catbox.moe/330l0g.png';
            clothesUrl = 'https://files.catbox.moe/goz9h9.png';
            break;
          case 3:
            bodyUrl = 'https://files.catbox.moe/l9h2lz.png';
            clothesUrl = 'https://files.catbox.moe/goz9h9.png';
            break;
          case 4:
            bodyUrl = 'https://files.catbox.moe/6qamux.png';
            clothesUrl = 'https://files.catbox.moe/goz9h9.png';
            break;
          default:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/goz9h9.png';
        }
      } else if (outfitValue === '浴巾') {
        // 浴巾：根据阶段选择Body，Clothes使用Bath
        switch (stageNum) {
          case 1:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/z5zas0.png';
            break;
          case 2:
            bodyUrl = 'https://files.catbox.moe/330l0g.png';
            clothesUrl = 'https://files.catbox.moe/z5zas0.png';
            break;
          case 3:
            bodyUrl = 'https://files.catbox.moe/l9h2lz.png';
            clothesUrl = 'https://files.catbox.moe/z5zas0.png';
            break;
          case 4:
            bodyUrl = 'https://files.catbox.moe/6qamux.png';
            clothesUrl = 'https://files.catbox.moe/z5zas0.png';
            break;
          default:
            bodyUrl = 'https://files.catbox.moe/9og146.png';
            clothesUrl = 'https://files.catbox.moe/z5zas0.png';
        }
      } else {
        // 默认使用常服
        bodyUrl = 'https://files.catbox.moe/9og146.png';
        clothesUrl = 'https://files.catbox.moe/8dussi.png';
      }

      console.log('[Hstatus] 设置立绘 - Body:', bodyUrl, 'Clothes:', clothesUrl, '服装:', outfitValue);

      // 设置图片src
      bodyElement.src = bodyUrl;
      clothesElement.src = clothesUrl;
    }

    // 更新Hstatus文字内容
    async function updateHstatusText() {
      const leftContent = document.getElementById('hstatus-text-content-left');
      const rightContent = document.getElementById('hstatus-text-content-right');

      if (!leftContent || !rightContent) {
        console.warn('[Hstatus] 文字面板元素不存在');
        return;
      }

      try {
        // 获取当前运行时值（最后对话层快照）
        const lastLayer = getLastDialogueLayer();
        let varsSnapshot = null;

        if (lastLayer && lastLayer.varsSnapshot) {
          varsSnapshot = lastLayer.varsSnapshot;
        } else if (ERA.currentVars) {
          varsSnapshot = ERA.currentVars;
        }

        // 获取左侧面板数据（游戏/角色统计）
        const getValue = (path) => {
          if (varsSnapshot) {
            const value = getNestedValue(varsSnapshot, path);
            return value !== null && value !== undefined ? value : 0;
          }
          return 0;
        };

        const currentMagic = getValue('托莉娜.Hstate.表.总表.现时魔力');
        const magicRequirement = getValue('托莉娜.Hstate.表.总表.现时魔力需求');
        const absorbCountFromUser = getValue('托莉娜.Hstate.表.总表.从你吸取魔力次数');
        const absorbTotalFromUser = getValue('托莉娜.Hstate.表.总表.从你吸取魔力总量');
        const orgasmCount = getValue('托莉娜.Hstate.表.总表.与你高潮的次数');

        // 根据当前界面模式显示不同内容
        leftContent.innerHTML = '';

        // 头部界面：显示接吻和口交相关统计
        if (hstatusViewMode === 'head') {
          const kissMagic = getValue('托莉娜.Hstate.表.头部.与你接吻获得的魔力量');
          const kissCount = getValue('托莉娜.Hstate.表.头部.与你接吻次数');
          const oralCount = getValue('托莉娜.Hstate.表.头部.与你口交次数');
          const deepThroatCount = getValue('托莉娜.Hstate.表.头部.被你深喉次数');
          const facialCount = getValue('托莉娜.Hstate.表.头部.被你颜射次数');
          const mouthSemen = getValue('托莉娜.Hstate.表.头部.口中你精液量');
          const swallowedSemen = getValue('托莉娜.Hstate.表.头部.吞下的你精液量');

          // 创建统计信息（按指定顺序和缩进）
          // （空两格）与你接吻次数:xxx
          const line1 = document.createElement('div');
          line1.className = 'hstatus-text-line';
          line1.style.textIndent = '1em'; // 空两格
          line1.textContent = `与你接吻次数:${kissCount}`;
          leftContent.appendChild(line1);

          // （空一格）与你通过嘴部获得的魔力量:xxx
          const line2 = document.createElement('div');
          line2.className = 'hstatus-text-line';
          line2.style.textIndent = '0.5em'; // 空一格
          line2.textContent = `通过嘴部获得你的魔力量:${kissMagic}`;
          leftContent.appendChild(line2);

          // 空行
          const empty1 = document.createElement('div');
          empty1.className = 'hstatus-text-line';
          empty1.style.height = '1.8em';
          leftContent.appendChild(empty1);

          // 与你口交次数:xxx
          const line3 = document.createElement('div');
          line3.className = 'hstatus-text-line';
          line3.style.textIndent = '0';
          line3.textContent = `与你口交次数:${oralCount}`;
          leftContent.appendChild(line3);

          // 被你深喉次数:xxx
          const line4 = document.createElement('div');
          line4.className = 'hstatus-text-line';
          line4.style.textIndent = '0';
          line4.textContent = `被你深喉次数:${deepThroatCount}`;
          leftContent.appendChild(line4);

          // 被你颜射次数:xxx
          const line5 = document.createElement('div');
          line5.className = 'hstatus-text-line';
          line5.style.textIndent = '0';
          line5.textContent = `被你颜射次数:${facialCount}`;
          leftContent.appendChild(line5);

          // 空行
          const empty2 = document.createElement('div');
          empty2.className = 'hstatus-text-line';
          empty2.style.height = '1.8em';
          leftContent.appendChild(empty2);

          // （空一格）口中你的精液量:xxx
          const line6 = document.createElement('div');
          line6.className = 'hstatus-text-line';
          line6.style.textIndent = '0.5em'; // 空一格
          line6.textContent = `现在口中你的精液量:${mouthSemen}`;
          leftContent.appendChild(line6);

          // （空两格）吞下的你的精液量:xxx
          const line7 = document.createElement('div');
          line7.className = 'hstatus-text-line';
          line7.style.textIndent = '1em'; // 空两格
          line7.textContent = `吞下你的精液量:${swallowedSemen}`;
          leftContent.appendChild(line7);

          // 隐藏右侧文本
          rightContent.textContent = '';
          rightContent.style.display = 'none';
        } else if (hstatusViewMode === 'chest') {
          // 胸部界面：显示胸部相关统计
          // 确保左侧文本可见
          leftContent.style.display = '';
          const breastSexCount = getValue('托莉娜.Hstate.表.胸部.与你乳交次数');
          const breastCaressCount = getValue('托莉娜.Hstate.表.胸部.胸部被你爱抚次数');
          const breastOrgasmCount = getValue('托莉娜.Hstate.表.胸部.因为你胸部高潮次数');
          const breastOralCount = getValue('托莉娜.Hstate.表.胸部.为你乳夹口交次数');
          const breastMagicTotal = getValue('托莉娜.Hstate.表.胸部.乳交吸取你魔力总量');

          // 创建统计信息（按指定顺序和缩进）
          // （缩进一格）与你乳交次数:xxx
          const line1 = document.createElement('div');
          line1.className = 'hstatus-text-line';
          line1.style.textIndent = '0.5em'; // 缩进一格
          line1.textContent = `与你乳交次数:${breastSexCount}`;
          leftContent.appendChild(line1);

          // 空行
          const empty1 = document.createElement('div');
          empty1.className = 'hstatus-text-line';
          empty1.style.height = '1.8em';
          leftContent.appendChild(empty1);

          // 胸部被你爱抚次数:xxx
          const line2 = document.createElement('div');
          line2.className = 'hstatus-text-line';
          line2.style.textIndent = '0';
          line2.textContent = `胸部被你爱抚次数:${breastCaressCount}`;
          leftContent.appendChild(line2);

          // 因为你胸部高潮次数:xxx
          const line3 = document.createElement('div');
          line3.className = 'hstatus-text-line';
          line3.style.textIndent = '0';
          line3.textContent = `因为你胸部高潮次数:${breastOrgasmCount}`;
          leftContent.appendChild(line3);

          // 空行
          const empty2 = document.createElement('div');
          empty2.className = 'hstatus-text-line';
          empty2.style.height = '1.8em';
          leftContent.appendChild(empty2);

          // （缩进一格）为你乳夹口交次数:xxx
          const line4 = document.createElement('div');
          line4.className = 'hstatus-text-line';
          line4.style.textIndent = '0.5em'; // 缩进一格
          line4.textContent = `为你乳夹口交次数:${breastOralCount}`;
          leftContent.appendChild(line4);

          // （缩进2格）乳交吸取你魔力总量:xxx
          const line5 = document.createElement('div');
          line5.className = 'hstatus-text-line';
          line5.style.textIndent = '1em'; // 缩进2格
          line5.textContent = `乳交吸取你魔力总量:${breastMagicTotal}`;
          leftContent.appendChild(line5);

          // 隐藏右侧文本
          rightContent.textContent = '';
          rightContent.style.display = 'none';
        } else if (hstatusViewMode === 'crotch') {
          // 阴部界面：左侧显示小穴/肛交/射精相关统计（按指定顺序与缩进：空N格 = 0.5em×N）
          leftContent.style.display = '';
          const vaginalSexCount = getValue('托莉娜.Hstate.表.阴部.与你性交次数');
          const vaginalCaressCount = getValue('托莉娜.Hstate.表.阴部.小穴被你爱抚次数');
          const vaginalOrgasmCount = getValue('托莉娜.Hstate.表.阴部.因你小穴高潮次数');
          const vaginalMagicTotal = getValue('托莉娜.Hstate.表.阴部.小穴吸取你的魔力总量');
          const analSexCount = getValue('托莉娜.Hstate.表.阴部.与你肛交次数');
          const analCaressCount = getValue('托莉娜.Hstate.表.阴部.屁穴被你爱抚次数');
          const analOrgasmCount = getValue('托莉娜.Hstate.表.阴部.因你屁穴高潮次数');
          const analMagicTotal = getValue('托莉娜.Hstate.表.阴部.屁穴吸取你的魔力总量');
          const externalEjacCount = getValue('托莉娜.Hstate.表.阴部.被你外射次数');
          const internalEjacCount = getValue('托莉娜.Hstate.表.阴部.被你内射次数');
          const totalSemenAmount = getValue('托莉娜.Hstate.表.阴部.被你射入精液总量');
          const uterusSemenAmount = getValue('托莉娜.Hstate.表.阴部.子宫内你的精液量');
          const rectalSemenAmount = getValue('托莉娜.Hstate.表.阴部.直肠内你的精液量');

          const emptyLine = () => {
            const el = document.createElement('div');
            el.className = 'hstatus-text-line';
            el.style.height = '1.8em';
            leftContent.appendChild(el);
          };
          const addLine = (indentEm, text, value) => {
            const line = document.createElement('div');
            line.className = 'hstatus-text-line';
            line.style.textIndent = indentEm;
            line.textContent = `${text}:${value !== undefined && value !== null ? value : 0}`;
            leftContent.appendChild(line);
          };
          // 第一组：小穴（空5格～空2格）→ 2.5em, 2em, 1.5em, 1em
          addLine('2.5em', '与你性交次数', vaginalSexCount);
          addLine('2em', '小穴被你爱抚次数', vaginalCaressCount);
          addLine('1.5em', '因你小穴高潮次数', vaginalOrgasmCount);
          addLine('1em', '小穴吸取你的魔力总量', vaginalMagicTotal);
          emptyLine();
          // 第二组：肛交（空1格、无、无、空1格）→ 0.5em, 0, 0, 0.5em
          addLine('0.5em', '与你肛交次数', analSexCount);
          addLine('0', '屁穴被你爱抚次数', analCaressCount);
          addLine('0', '因你屁穴高潮次数', analOrgasmCount);
          addLine('0.5em', '屁穴吸取你的魔力总量', analMagicTotal);
          emptyLine();
          // 第三组：射精（空2～空6格）→ 1em, 1.5em, 2em, 2.5em, 3em
          addLine('1em', '被你外射次数', externalEjacCount);
          addLine('1.5em', '被你内射次数', internalEjacCount);
          addLine('2em', '被你射入精液总量', totalSemenAmount);
          addLine('2.5em', '子宫内你的精液量', uterusSemenAmount);
          addLine('3em', '直肠内你的精液量', rectalSemenAmount);

          // 阴部界面右侧：足部四行（空2格、空2格、空1格、无缩进）；前两行整体以中轴线放在横中轴上
          const footSexCount = getValue('托莉娜.Hstate.表.足部.与你足交次数');
          const footEjacCount = getValue('托莉娜.Hstate.表.足部.被你足部射精次数');
          const footSemenNow = getValue('托莉娜.Hstate.表.足部.足部现时你的精液量');
          const footSemenTotal = getValue('托莉娜.Hstate.表.足部.总足部被你射精量');
          rightContent.innerHTML = '';
          rightContent.style.display = '';
          const rightPanel = document.getElementById('hstatus-text-panel-right');
          if (rightPanel) rightPanel.classList.add('hstatus-right-crotch-mode');
          const centerWrap = document.createElement('div');
          centerWrap.className = 'hstatus-crotch-right-center';
          const addRightLine = (indentEm, label, val) => {
            const line = document.createElement('div');
            line.className = 'hstatus-text-line';
            line.style.textIndent = indentEm;
            line.textContent = `${label}:${val !== undefined && val !== null ? val : 0}`;
            return line;
          };
          centerWrap.appendChild(addRightLine('1em', '与你足交次数', footSexCount));
          centerWrap.appendChild(addRightLine('1em', '被你足部射精次数', footEjacCount));
          rightContent.appendChild(centerWrap);
          const belowWrap = document.createElement('div');
          belowWrap.className = 'hstatus-crotch-right-below';
          belowWrap.appendChild(addRightLine('0.5em', '足部现时你的精液量', footSemenNow));
          belowWrap.appendChild(addRightLine('0', '总足部被你射精量', footSemenTotal));
          rightContent.appendChild(belowWrap);
        } else {
          // 其他界面（主界面）：左侧行1～10，缩进按设定
          const line1 = document.createElement('div');
          line1.className = 'hstatus-text-line';
          line1.style.textIndent = '1.5em';
          line1.textContent = '『魔血的神官』';
          leftContent.appendChild(line1);

          const line2 = document.createElement('div');
          line2.className = 'hstatus-text-line';
          line2.style.textIndent = '1em';
          line2.textContent = `名字:托莉娜`;
          leftContent.appendChild(line2);

          const empty1 = document.createElement('div');
          empty1.className = 'hstatus-text-line';
          empty1.style.height = '1.8em';
          leftContent.appendChild(empty1);

          const line3 = document.createElement('div');
          line3.className = 'hstatus-text-line';
          line3.style.textIndent = '0.5em';
          line3.textContent = `现时魔力:${currentMagic}`;
          leftContent.appendChild(line3);

          const line4 = document.createElement('div');
          line4.className = 'hstatus-text-line';
          line4.style.textIndent = '0';
          line4.textContent = `现时魔力需求:${magicRequirement}`;
          leftContent.appendChild(line4);

          const empty2 = document.createElement('div');
          empty2.className = 'hstatus-text-line';
          empty2.style.height = '1.8em';
          leftContent.appendChild(empty2);

          const line5 = document.createElement('div');
          line5.className = 'hstatus-text-line';
          line5.style.textIndent = '0';
          line5.textContent = `从你吸取魔力次数:${absorbCountFromUser}`;
          leftContent.appendChild(line5);

          const line6 = document.createElement('div');
          line6.className = 'hstatus-text-line';
          line6.style.textIndent = '0.5em';
          line6.textContent = `从你吸取魔力总量:${absorbTotalFromUser}`;
          leftContent.appendChild(line6);

          const empty3 = document.createElement('div');
          empty3.className = 'hstatus-text-line';
          empty3.style.height = '1.8em';
          leftContent.appendChild(empty3);

          const line9 = document.createElement('div');
          line9.className = 'hstatus-text-line';
          line9.style.textIndent = '1em';
          line9.textContent = `与你高潮的次数:${orgasmCount}`;
          leftContent.appendChild(line9);
        }

        // 头部、胸部界面时隐藏右侧文本；阴部界面右侧已在上面填充足部四行
        if (hstatusViewMode === 'head' || hstatusViewMode === 'chest') {
          rightContent.textContent = '';
          rightContent.style.display = 'none';
          const rightPanel = document.getElementById('hstatus-text-panel-right');
          if (rightPanel) rightPanel.classList.remove('hstatus-right-crotch-mode');
        } else if (hstatusViewMode !== 'crotch') {
          const rightPanelEl = document.getElementById('hstatus-text-panel-right');
          if (rightPanelEl) rightPanelEl.classList.remove('hstatus-right-crotch-mode');
          rightContent.textContent = '';
          rightContent.style.display = 'none';
        }

        console.log('[Hstatus] 文字内容已更新');
      } catch (error) {
        console.warn('[Hstatus] 获取文字数据失败，使用默认值:', error);
        // 使用默认值
        if (leftContent) {
          leftContent.innerHTML = '';

          // 使用相同的格式和缩进
          const defaultLines = [
            { indent: '1.5em', text: '『魔血的神官』' },
            { indent: '1em', text: '名字:托莉娜' },
            { indent: '0', text: '', empty: true },
            { indent: '0.5em', text: '现时魔力:0' },
            { indent: '0', text: '现时魔力需求:0' },
            { indent: '0', text: '', empty: true },
            { indent: '0', text: '从你吸取魔力次数:0' },
            { indent: '0.5em', text: '从你吸取魔力总量:0' },
            { indent: '0', text: '', empty: true },
            { indent: '1em', text: '与你高潮的次数:0' }
          ];

          defaultLines.forEach(item => {
            const line = document.createElement('div');
            line.className = 'hstatus-text-line';
            if (item.empty) {
              line.style.height = '1.8em';
            } else {
              line.style.textIndent = item.indent;
              line.textContent = item.text;
            }
            leftContent.appendChild(line);
          });
        }
        if (rightContent) {
          rightContent.textContent = '';
          rightContent.style.display = 'none';
        }
      }
    }

    // 更新堕落条位置（使其位于性欲条上方5px）
    function updateCorruptionBarPosition() {
      const corruptionBarContainer = document.getElementById('corruption-status-bar-container');
      const lustBarContainer = document.getElementById('lust-status-bar-container');

      if (!corruptionBarContainer || !lustBarContainer) {
        return;
      }

      // 获取性欲条容器的高度
      const lustBarHeight = lustBarContainer.offsetHeight || 0;
      const lustBarBottom = 20; // 性欲条容器的bottom值

      // 计算堕落条容器的bottom值：性欲条的bottom + 性欲条高度 + 5px间距
      const corruptionBarBottom = lustBarBottom + lustBarHeight + 5;

      corruptionBarContainer.style.bottom = `${corruptionBarBottom}px`;
    }

    // 更新堕落值变量条显示
    async function updateCorruptionValueBar() {
      const corruptionValueBar = document.getElementById('corruption-value-bar');
      if (!corruptionValueBar) {
        console.warn('[菜单] 堕落值变量条元素不存在');
        return;
      }

      try {
        let currentCorruption = null;
        let maxCorruption = 100; // 默认上限100

        // 当前运行时值就是最后对话层快照，优先从最后对话层快照或 ERA.currentVars 获取
        const lastLayer = getLastDialogueLayer();
        let varsSnapshot = null;

        if (lastLayer && lastLayer.varsSnapshot) {
          // 优先使用最后对话层的快照（它应该就是 ERA.currentVars）
          varsSnapshot = lastLayer.varsSnapshot;
          console.log('[菜单] 使用最后对话层快照（当前运行时值）获取堕落值');
        } else if (ERA.currentVars) {
          // 如果没有对话层，使用 ERA.currentVars
          varsSnapshot = ERA.currentVars;
          console.log('[菜单] 使用 ERA.currentVars（当前运行时值）获取堕落值');
        }

        if (varsSnapshot) {
          currentCorruption = getNestedValue(varsSnapshot, '托莉娜.基础.堕落值');
          if (currentCorruption !== undefined && currentCorruption !== null) {
            console.log('[菜单] 从当前运行时值获取堕落值:', currentCorruption);
          }
        }

        // 如果还是没有，使用 getvar 获取（会尝试从 ERA 查询）
        if (currentCorruption === undefined || currentCorruption === null) {
          currentCorruption = await getvar('stat_data.托莉娜.基础.堕落值');
          if (currentCorruption !== undefined && currentCorruption !== null) {
            console.log('[菜单] 从 getvar 获取堕落值:', currentCorruption);
          }
        }

        // 转换为数字
        currentCorruption = parseFloat(currentCorruption) || 0;
        maxCorruption = parseFloat(maxCorruption) || 100;

        // 计算百分比（0-100）
        const percentage = maxCorruption > 0 ? (currentCorruption / maxCorruption) * 100 : 0;
        const clampedPercentage = Math.max(0, Math.min(100, percentage)); // 限制在0-100之间

        console.log('[菜单] 堕落值:', currentCorruption, '/', maxCorruption, '=', clampedPercentage + '%');

        // 使用clip-path来控制显示百分比
        // clip-path: inset(0 right 0 0) 表示从右边裁剪，显示左边的百分比
        const rightClip = 100 - clampedPercentage;
        corruptionValueBar.style.clipPath = `inset(0 ${rightClip}% 0 0)`;

      } catch (error) {
        console.warn('[菜单] 获取堕落值失败:', error);
        // 默认显示0%
        corruptionValueBar.style.clipPath = 'inset(0 100% 0 0)';
      }
    }

    // 更新性欲值变量条显示
    async function updateLustValueBar() {
      const lustValueBar = document.getElementById('lust-value-bar');
      if (!lustValueBar) {
        console.warn('[菜单] 性欲值变量条元素不存在');
        return;
      }

      try {
        let currentLust = null;
        let maxLust = 100; // 默认上限100

        // 当前运行时值就是最后对话层快照，优先从最后对话层快照或 ERA.currentVars 获取
        const lastLayer = getLastDialogueLayer();
        let varsSnapshot = null;

        if (lastLayer && lastLayer.varsSnapshot) {
          // 优先使用最后对话层的快照（它应该就是 ERA.currentVars）
          varsSnapshot = lastLayer.varsSnapshot;
          console.log('[菜单] 使用最后对话层快照（当前运行时值）获取性欲值');
        } else if (ERA.currentVars) {
          // 如果没有对话层，使用 ERA.currentVars
          varsSnapshot = ERA.currentVars;
          console.log('[菜单] 使用 ERA.currentVars（当前运行时值）获取性欲值');
        }

        if (varsSnapshot) {
          currentLust = getNestedValue(varsSnapshot, '托莉娜.基础.性欲值');
          if (currentLust !== undefined && currentLust !== null) {
            console.log('[菜单] 从当前运行时值获取性欲值:', currentLust);
          }
        }

        // 如果还是没有，使用 getvar 获取（会尝试从 ERA 查询）
        if (currentLust === undefined || currentLust === null) {
          currentLust = await getvar('stat_data.托莉娜.基础.性欲值');
          if (currentLust !== undefined && currentLust !== null) {
            console.log('[菜单] 从 getvar 获取性欲值:', currentLust);
          }
        }

        // 转换为数字
        currentLust = parseFloat(currentLust) || 0;
        maxLust = parseFloat(maxLust) || 100;

        // 计算百分比（0-100）
        const percentage = maxLust > 0 ? (currentLust / maxLust) * 100 : 0;
        const clampedPercentage = Math.max(0, Math.min(100, percentage)); // 限制在0-100之间

        console.log('[菜单] 性欲值:', currentLust, '/', maxLust, '=', clampedPercentage + '%');

        // 使用clip-path来控制显示百分比
        // clip-path: inset(0 right 0 0) 表示从右边裁剪，显示左边的百分比
        const rightClip = 100 - clampedPercentage;
        lustValueBar.style.clipPath = `inset(0 ${rightClip}% 0 0)`;

      } catch (error) {
        console.warn('[菜单] 获取性欲值失败:', error);
        // 默认显示0%
        lustValueBar.style.clipPath = 'inset(0 100% 0 0)';
      }
    }

    // 根据阶段更新立绘图片
    function updateTorinaSpriteByStage(spriteElement, stageNum) {
      let spriteUrl = '';
      if (stageNum === 1) {
        spriteUrl = 'https://files.catbox.moe/xrfvzg.png';
      } else if (stageNum === 2) {
        spriteUrl = 'https://files.catbox.moe/md0p61.png';
      } else if (stageNum === 3) {
        spriteUrl = 'https://files.catbox.moe/5utwfz.png';
      } else if (stageNum === 4) {
        spriteUrl = 'https://files.catbox.moe/4ro2io.png';
      } else {
        // 默认使用阶段1
        spriteUrl = 'https://files.catbox.moe/xrfvzg.png';
      }

      console.log('[菜单] 设置托莉娜立绘:', spriteUrl, '阶段:', stageNum);
      spriteElement.style.backgroundImage = `url('${spriteUrl}')`;
      spriteElement.style.display = 'block'; // 确保元素可见

      // 当堕落阶段为3或4时，向下移动20px（基础值向下移动，底部仍然贴底）
      if (stageNum === 3 || stageNum === 4) {
        // 使用 top 和 bottom 实现向下移动，保持底部贴底
        // top: 20px 使顶部向下移动20px，bottom: -20px 使底部仍然贴底
        spriteElement.style.top = '40px';
        spriteElement.style.bottom = '-40px'; // 负值使底部仍然贴底
        console.log('[菜单] 阶段', stageNum, '：立绘向下移动40px（基础值）');
      } else {
        // 阶段1或2时，恢复原始位置
        spriteElement.style.top = '0';
        spriteElement.style.bottom = '0';
        console.log('[菜单] 阶段', stageNum, '：立绘恢复原始位置');
      }

      // 验证背景图片是否设置成功
      const computedStyle = window.getComputedStyle(spriteElement);
      console.log('[菜单] 立绘元素样式:', {
        backgroundImage: computedStyle.backgroundImage,
        width: computedStyle.width,
        height: computedStyle.height,
        top: computedStyle.top,
        display: computedStyle.display,
        zIndex: computedStyle.zIndex
      });
    }

    // 更新菜单容器宽度和背景图片尺寸（根据背景图片的宽高比）
    // 设计逻辑：
    // 1. 保持长宽比例不变
    // 2. 上部锁定贴着设备上边缘，下部锁定贴着下边缘
    // 3. 当左右宽度小于容器宽度的时候允许拉长左右到完全占满
    // 4. 当左右宽度大于容器宽度的时候，不允许缩小左右宽度，而是以中轴线为基准，允许左右超出屏幕范围
    function updateMenuContainerWidth() {
      const menuContainer = document.getElementById('game-menu-container');
      if (!menuContainer) return;

      const menuImageUrl = 'https://files.catbox.moe/ogteua.png';
      const borderImageUrl = 'https://files.catbox.moe/gdyovq.png';
      const img = new Image();
      const borderImg = new Image();

      // 加载背景图片
      img.onload = function() {
        const imageAspectRatio = img.width / img.height;
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;

        // 根据高度100vh计算保持比例时的宽度
        const calculatedWidth = viewportHeight * imageAspectRatio;

        if (calculatedWidth <= viewportWidth) {
          // 情况1：计算出的宽度小于等于屏幕宽度
          // 允许拉长左右到完全占满容器宽度，但保持高度为100vh
          // 这里需要拉伸宽度，但保持高度不变，所以会稍微变形
          // 但用户要求"允许拉长左右到完全占满"，所以使用100vw宽度（确保至少是屏幕宽度，避免裁剪立绘）
          menuContainer.style.width = '100vw';
          menuContainer.style.minWidth = '100vw'; // 确保最小宽度为视口宽度，防止立绘被裁剪
          menuContainer.style.backgroundSize = '100% 100%'; // 拉伸到完全占满
          menuContainer.style.backgroundPosition = 'center center';
        } else {
          // 情况2：计算出的宽度大于屏幕宽度
          // 不允许缩小左右宽度，以中轴线为基准，允许左右超出屏幕范围
          // 但最小宽度仍为100vw，确保立绘不被裁剪
          menuContainer.style.width = `${calculatedWidth}px`;
          menuContainer.style.minWidth = '100vw'; // 确保最小宽度为视口宽度，防止立绘被裁剪
          menuContainer.style.backgroundSize = 'auto 100%'; // 保持比例，高度填满
          menuContainer.style.backgroundPosition = 'center center'; // 以中轴线为基准
        }

        // 加载前景边框图片并应用相同的逻辑
        borderImg.onload = function() {
          const borderAspectRatio = borderImg.width / borderImg.height;
          const borderCalculatedWidth = viewportHeight * borderAspectRatio;

          // 使用CSS变量来设置前景边框的尺寸
          if (borderCalculatedWidth <= viewportWidth) {
            // 宽度小于等于屏幕宽度，拉伸到100%宽度
            menuContainer.style.setProperty('--border-bg-size', '100% 100%');
          } else {
            // 宽度大于屏幕宽度，保持比例，高度填满
            menuContainer.style.setProperty('--border-bg-size', 'auto 100%');
          }
        };
        borderImg.onerror = function() {
          console.warn('[MENU] 前景边框图片加载失败');
        };
        borderImg.src = borderImageUrl;

        // 更新退出按钮位置
        updateMenuExitBtnPosition();
      };
      img.onerror = function() {
        // 如果图片加载失败，使用默认宽度，确保至少是屏幕宽度
        menuContainer.style.width = '100vw';
        menuContainer.style.minWidth = '100vw'; // 确保最小宽度为视口宽度，防止立绘被裁剪
        updateMenuExitBtnPosition();
      };
      img.src = menuImageUrl;
    }

    // 初始化游戏界面（相当于在纯爱路线点击了开始游戏）
    async function initGameInterface() {
      // 初始化默认MVU变量（开局时使用，不捕获酒馆变量）
      await initializeDefaultMvu();

      // 隐藏加载界面
      const loadingScreen = document.getElementById('loading-screen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }

      // 隐藏开始界面
      const introMask = document.getElementById('intro-mask');
      if (introMask) {
        introMask.style.display = 'none';
      }

      // 隐藏路线选择界面
      const routeSelectionOverlay = document.getElementById('route-selection-overlay');
      if (routeSelectionOverlay) {
        routeSelectionOverlay.style.display = 'none';
      }

      // 隐藏灰色蒙版
      const routeOverlayMask = document.getElementById('route-overlay-mask');
      if (routeOverlayMask) {
        routeOverlayMask.style.display = 'none';
      }

      // 隐藏错误和设置界面（如果显示）
      const errorOverlay = document.getElementById('error-overlay');
      const settingsOverlay = document.getElementById('settings-overlay');
      const resourcesOverlay = document.getElementById('resources-overlay');
      if (errorOverlay) errorOverlay.classList.add('hidden');
      if (settingsOverlay) settingsOverlay.classList.add('hidden');
      if (resourcesOverlay) resourcesOverlay.classList.add('hidden');

      // 显示游戏内容区域
      const frame = document.querySelector('.frame');
      if (frame) {
        // 检查是否已经存在parchment，如果不存在则创建
        let parchment = frame.querySelector('.parchment');
        if (!parchment) {
          parchment = document.createElement('div');
          parchment.className = 'parchment';
          parchment.id = 'game-parchment';

          // 创建立绘区
          const stage = document.createElement('div');
          stage.className = 'stage';
          const sprite = document.createElement('div');
          sprite.className = 'sprite';
          stage.appendChild(sprite);

          // 创建CG层
          const cgLayer = document.createElement('div');
          cgLayer.className = 'cg-layer';
          cgLayer.id = 'cg-layer';
          const cgImage = document.createElement('img');
          cgImage.className = 'cg-image';
          cgImage.id = 'cg-image';
          cgImage.alt = 'CG';
          cgLayer.appendChild(cgImage);
          stage.appendChild(cgLayer);

          // 创建对话区
          const dialogue = document.createElement('div');
          dialogue.className = 'dialogue';

          // 创建名字区（独立于文本区，位于页面正中间）
          const dialogueNameArea = document.createElement('div');
          dialogueNameArea.className = 'dialogue-name-area';
          const dialogueNameplate = document.createElement('div');
          dialogueNameplate.className = 'nameplate';
          dialogueNameplate.innerHTML = '<div class="np-top"></div><div class="np-bottom"></div>';
          dialogueNameArea.appendChild(dialogueNameplate);

          // 创建文本区
          const dialogueBox = document.createElement('div');
          dialogueBox.className = 'dialogue-box';
          const dialogueText = document.createElement('div');
          dialogueText.className = 'dialogue-text';
          dialogueText.id = 'dialogue-text';

          // 创建点击区域
          const dialogueClickArea = document.createElement('div');
          dialogueClickArea.className = 'dialogue-click-area';
          const dialogueClickLeft = document.createElement('div');
          dialogueClickLeft.className = 'dialogue-click-left';
          const dialogueClickRight = document.createElement('div');
          dialogueClickRight.className = 'dialogue-click-right';
          dialogueClickArea.appendChild(dialogueClickLeft);
          dialogueClickArea.appendChild(dialogueClickRight);

          dialogueBox.appendChild(dialogueText);
          // 将点击区域附加到 dialogueBox，覆盖整个文本区背景图片
          dialogueBox.appendChild(dialogueClickArea);

          // 创建分支选项容器
          const branchesContainer = document.createElement('div');
          branchesContainer.className = 'branches-container';
          branchesContainer.id = 'branches-container';
          const branchesChoices = document.createElement('div');
          branchesChoices.className = 'branches-choices';
          branchesChoices.id = 'branches-choices';
          branchesContainer.appendChild(branchesChoices);

          dialogueBox.appendChild(branchesContainer);

          // 创建对话框右上角快捷按钮容器
          const dialogueQuickBtns = document.createElement('div');
          dialogueQuickBtns.className = 'dialogue-quick-btns';
          dialogueQuickBtns.id = 'dialogue-quick-btns';

          // 创建分支选项快捷按钮（分支树图标）
          const questQuickBtn = document.createElement('button');
          questQuickBtn.className = 'dialogue-quick-btn';
          questQuickBtn.id = 'quest-quick-btn';
          questQuickBtn.title = '历史对话';
          questQuickBtn.innerHTML = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <!-- 主干 -->
            <line x1="12" y1="2" x2="12" y2="8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <!-- 左分支 -->
            <line x1="12" y1="8" x2="6" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <!-- 右分支 -->
            <line x1="12" y1="8" x2="18" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <!-- 左分支延伸+箭头 -->
            <line x1="6" y1="12" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M3 15 L6 18 L9 15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- 右分支延伸+箭头 -->
            <line x1="18" y1="12" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M15 15 L18 18 L21 15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;

          // 创建Hstatus快捷按钮（心型图标）
          const hstatusQuickBtn = document.createElement('button');
          hstatusQuickBtn.className = 'dialogue-quick-btn';
          hstatusQuickBtn.id = 'hstatus-quick-btn';
          hstatusQuickBtn.title = 'H状态';
          hstatusQuickBtn.innerHTML = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>`;

          // 添加快捷按钮点击事件
          questQuickBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showCurrentDialogueLayer();
          });

          hstatusQuickBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openHstatusTable();
          });

          dialogueQuickBtns.appendChild(questQuickBtn);
          dialogueQuickBtns.appendChild(hstatusQuickBtn);
          dialogueBox.appendChild(dialogueQuickBtns);

          dialogue.appendChild(dialogueBox);

          // 创建全屏按钮
          const gameFullscreenBtn = document.createElement('img');
          gameFullscreenBtn.className = 'game-fullscreen-btn';
          gameFullscreenBtn.id = 'game-fullscreen-btn';
          gameFullscreenBtn.src = 'https://files.catbox.moe/wj2c68.png';
          gameFullscreenBtn.alt = '全屏';
          gameFullscreenBtn.title = '全屏';

          // 创建菜单按钮
          const gameMenuBtn = document.createElement('img');
          gameMenuBtn.className = 'game-menu-btn';
          gameMenuBtn.id = 'game-menu-btn';
          gameMenuBtn.src = 'https://files.catbox.moe/fcyjir.png';
          gameMenuBtn.alt = '菜单';
          gameMenuBtn.title = '菜单';

          // 创建菜单界面
          const gameMenuOverlay = document.createElement('div');
          gameMenuOverlay.className = 'game-menu-overlay';
          gameMenuOverlay.id = 'game-menu-overlay';
          const gameMenuContainer = document.createElement('div');
          gameMenuContainer.className = 'game-menu-container';
          gameMenuContainer.id = 'game-menu-container';

          // 创建退出按钮（使用通用返回按钮）
          const gameMenuExitBtn = document.createElement('img');
          gameMenuExitBtn.className = 'game-menu-exit-btn';
          gameMenuExitBtn.id = 'game-menu-exit-btn';
          gameMenuExitBtn.src = 'https://files.catbox.moe/hkgfil.png';
          gameMenuExitBtn.alt = '退出';
          gameMenuExitBtn.title = '退出';

          // 创建设置UI容器
          const gameMenuSettingsUIContainer = document.createElement('div');
          gameMenuSettingsUIContainer.className = 'game-menu-settings-ui-container';
          gameMenuSettingsUIContainer.id = 'game-menu-settings-ui-container';

          // 创建设置UI
          const gameMenuSettingsUI = document.createElement('img');
          gameMenuSettingsUI.className = 'game-menu-settings-ui';
          gameMenuSettingsUI.id = 'game-menu-settings-ui';
          gameMenuSettingsUI.src = 'https://files.catbox.moe/dykagy.png';
          gameMenuSettingsUI.alt = '设置';
          gameMenuSettingsUI.title = '设置';

          // 创建设定字样
          const settingsLabel = document.createElement('img');
          settingsLabel.className = 'settings-label';
          settingsLabel.id = 'settings-label';
          settingsLabel.src = 'https://files.catbox.moe/3fc4yw.png';
          settingsLabel.alt = '设定';

          // 创建Hstatus UI（在设置按钮左边）
          const gameMenuHstatusUI = document.createElement('img');
          gameMenuHstatusUI.className = 'game-menu-hstatus-ui';
          gameMenuHstatusUI.id = 'game-menu-hstatus-ui';
          gameMenuHstatusUI.src = 'https://files.catbox.moe/yayh3o.png';
          gameMenuHstatusUI.alt = 'Hstatus';
          gameMenuHstatusUI.title = 'Hstatus';

          // 创建Hstatus字样
          const hstatusLabel = document.createElement('img');
          hstatusLabel.className = 'hstatus-label';
          hstatusLabel.id = 'hstatus-label';
          hstatusLabel.src = 'https://files.catbox.moe/zj7251.png'; // Hstatus标签图片
          hstatusLabel.alt = 'Hstatus';

          // 创建历史消息UI
          const gameMenuHistoryUI = document.createElement('img');
          gameMenuHistoryUI.className = 'game-menu-history-ui';
          gameMenuHistoryUI.id = 'game-menu-history-ui';
          gameMenuHistoryUI.src = 'https://files.catbox.moe/v0cbzh.png';
          gameMenuHistoryUI.alt = '历史消息';
          gameMenuHistoryUI.title = '历史消息';

          // 创建历史消息字样
          const historyLabel = document.createElement('img');
          historyLabel.className = 'history-label';
          historyLabel.id = 'history-label';
          historyLabel.src = 'https://files.catbox.moe/y9656v.png'; // 历史消息标签图片
          historyLabel.alt = '历史消息';

          // 创建保存UI
          const gameMenuSaveUI = document.createElement('img');
          gameMenuSaveUI.className = 'game-menu-save-ui';
          gameMenuSaveUI.id = 'game-menu-save-ui';
          gameMenuSaveUI.src = 'https://files.catbox.moe/l143y2.png';
          gameMenuSaveUI.alt = '保存';
          gameMenuSaveUI.title = '保存';

          // 创建保存字样
          const saveLabel = document.createElement('img');
          saveLabel.className = 'save-label';
          saveLabel.id = 'save-label';
          saveLabel.src = 'https://files.catbox.moe/aiw7z8.png';
          saveLabel.alt = '保存';

          // 设置UI点击事件：打开设置界面（和开始界面一样）
          gameMenuSettingsUI.addEventListener('click', (e) => {
            e.stopPropagation();
            const settingsOverlay = document.getElementById('settings-overlay');
            if (settingsOverlay) {
              settingsOverlay.classList.remove('hidden');
            }
          });

          // 历史消息UI点击事件：打开当前对话轮消息弹窗
          gameMenuHistoryUI.addEventListener('click', (e) => {
            e.stopPropagation();
            showCurrentDialogueLayer();
          });

          // 添加别名 QUEST
          window.QUEST = gameMenuHistoryUI;

          // 保存UI点击事件：打开存档界面
          gameMenuSaveUI.addEventListener('click', async (e) => {
            e.stopPropagation();
            const saveOverlay = document.getElementById('save-overlay');
            if (saveOverlay) {
              saveOverlay.classList.remove('hidden');
              // 打开时刷新存档列表
              await renderSaveArchiveList();
            }
          });

          // 将设置UI、Hstatus UI、历史消息UI、保存UI、字样添加到容器中
          // DOM顺序：先添加设置按钮，再添加Hstatus按钮，然后历史消息按钮，然后保存按钮，最后添加所有标签（这样CSS选择器~才能正确工作）
          gameMenuSettingsUIContainer.appendChild(gameMenuSettingsUI);
          gameMenuSettingsUIContainer.appendChild(gameMenuHstatusUI);
          gameMenuSettingsUIContainer.appendChild(gameMenuHistoryUI);
          gameMenuSettingsUIContainer.appendChild(gameMenuSaveUI);
          // 标签放在最后，使CSS选择器能正确匹配
          gameMenuSettingsUIContainer.appendChild(hstatusLabel);
          gameMenuSettingsUIContainer.appendChild(historyLabel);
          gameMenuSettingsUIContainer.appendChild(settingsLabel);
          gameMenuSettingsUIContainer.appendChild(saveLabel);

          // 动态计算按钮和标签位置，防止重叠（紧密挨着，边界距离为0）
          function updateButtonAndLabelPositions() {
            const historyUI = document.getElementById('game-menu-history-ui');
            const settingsUI = document.getElementById('game-menu-settings-ui');
            const saveUI = document.getElementById('game-menu-save-ui');
            const container = gameMenuSettingsUIContainer;

            if (!historyUI || !settingsUI || !saveUI || !container) return;

            // 获取容器位置
            const containerRect = container.getBoundingClientRect();

            // 先重置所有margin，避免累积错误
            settingsUI.style.marginTop = '';
            settingsUI.style.marginBottom = '';
            saveUI.style.marginTop = '';
            saveUI.style.marginBottom = '';

            // 获取每个按钮的实际尺寸
            const settingsRect = settingsUI.getBoundingClientRect();
            const saveRect = saveUI.getBoundingClientRect();

            // 计算按钮相对于容器的位置
            const settingsTop = settingsRect.top - containerRect.top;
            const settingsBottom = settingsTop + settingsRect.height;
            const saveTop = saveRect.top - containerRect.top;

            // 动态计算设置按钮和保存按钮之间的间距，确保不重叠（紧密挨着，边界距离为0）
            const currentSpacingSettingsSave = saveTop - settingsBottom;
            const minSpacingSettingsSave = 0; // 边界距离为0，紧密挨着

            if (currentSpacingSettingsSave !== minSpacingSettingsSave) {
              // 调整保存按钮位置，使其紧贴设置按钮
              const neededMargin = minSpacingSettingsSave - currentSpacingSettingsSave;
              saveUI.style.marginTop = `${neededMargin}px`;
            }

            // 重新获取设置按钮位置（因为可能调整了margin）
            const settingsRect2 = settingsUI.getBoundingClientRect();
            const settingsTop2 = settingsRect2.top - containerRect.top;

            // 计算标签位置：标签的下边框紧贴设置按钮的上边框
            // hover时标签会translateY(-10px)向下移动，所以初始位置需要向上偏移10px
            // 这样hover后标签的下边框正好在settingsTop2位置，紧贴设置按钮上边框
            // 标签往下移动总设备高度的5%
            const labelHoverOffset = 10; // hover时标签向下移动10px
            const viewportHeight = window.innerHeight;
            const labelDownOffset = viewportHeight * 0.05; // 标签往下移动总设备高度的5%
            const labelBottomTarget = settingsTop2 + labelDownOffset; // 标签下边框目标位置（紧贴设置按钮上边框，并往下移动5%）

            // 获取标签的实际高度
            let labelHeight = 60; // 默认最大高度
            if (settingsLabel) {
              const labelRect = settingsLabel.getBoundingClientRect();
              if (labelRect.height > 0) {
                labelHeight = labelRect.height;
              }
            }

            // 标签初始位置：下边框在(settingsTop2 + labelDownOffset - labelHoverOffset)，这样hover后正好在(settingsTop2 + labelDownOffset)
            const labelBottomInitial = labelBottomTarget - labelHoverOffset;
            const labelTop = labelBottomInitial - labelHeight;

            // 设置所有标签的位置（统一在设置按钮上方，标签下边框紧贴设置按钮上边框，并往下移动总设备高度的5%）
            const hstatusLabel = document.getElementById('hstatus-label');
            [hstatusLabel, historyLabel, settingsLabel, saveLabel].forEach(label => {
              if (label) {
                label.style.top = `${labelTop}px`;
              }
            });
          }

          // 初始设置位置
          setTimeout(() => {
            updateButtonAndLabelPositions();
            // 延迟再次更新，确保图片加载完成
            setTimeout(updateButtonAndLabelPositions, 300);
          }, 100);

          // 监听窗口大小变化
          window.addEventListener('resize', updateButtonAndLabelPositions);

          // 监听图片加载完成，重新计算位置
          [gameMenuHstatusUI, gameMenuHistoryUI, gameMenuSettingsUI, gameMenuSaveUI].forEach(btn => {
            if (btn) {
              btn.addEventListener('load', updateButtonAndLabelPositions);
            }
          });

          // Hstatus按钮点击事件：打开Hstatus表界面
          gameMenuHstatusUI.addEventListener('click', (e) => {
            e.stopPropagation();
            openHstatusTable();
          });

          // 创建托莉娜立绘元素
          const gameMenuTorinaSprite = document.createElement('div');
          gameMenuTorinaSprite.className = 'game-menu-torina-sprite';
          gameMenuTorinaSprite.id = 'game-menu-torina-sprite';

          // 创建堕落值显示条容器
          const corruptionBarContainer = document.createElement('div');
          corruptionBarContainer.className = 'corruption-status-bar-container';
          corruptionBarContainer.id = 'corruption-status-bar-container';

          // 创建堕落值显示条外框
          const corruptionBar = document.createElement('img');
          corruptionBar.className = 'corruption-status-bar';
          corruptionBar.id = 'corruption-status-bar';
          corruptionBar.src = 'https://files.catbox.moe/fc42vd.png';
          corruptionBar.alt = '堕落值';
          corruptionBar.onload = function() {
            // 保持原始图像像素尺寸，不允许变化
            if (this.naturalWidth && this.naturalHeight) {
              this.style.width = this.naturalWidth + 'px';
              this.style.height = this.naturalHeight + 'px';
              this.style.minWidth = this.naturalWidth + 'px';
              this.style.maxWidth = this.naturalWidth + 'px';
              this.style.minHeight = this.naturalHeight + 'px';
              this.style.maxHeight = this.naturalHeight + 'px';
            }
            // 更新堕落条位置（使其位于性欲条上方5px）
            setTimeout(updateCorruptionBarPosition, 10);
          };

          // 创建堕落值变量条（位于外框内，从左上角开始算，W60px H8px为左上角位置）
          const corruptionValueBar = document.createElement('div');
          corruptionValueBar.className = 'corruption-value-bar';
          corruptionValueBar.id = 'corruption-value-bar';

          // 将外框和变量条添加到容器中
          corruptionBarContainer.appendChild(corruptionBar);
          corruptionBarContainer.appendChild(corruptionValueBar);

          // 创建性欲值显示条容器
          const lustBarContainer = document.createElement('div');
          lustBarContainer.className = 'lust-status-bar-container';
          lustBarContainer.id = 'lust-status-bar-container';

          // 创建性欲值显示条外框
          const lustBar = document.createElement('img');
          lustBar.className = 'lust-status-bar';
          lustBar.id = 'lust-status-bar';
          lustBar.src = 'https://files.catbox.moe/g5wizu.png';
          lustBar.alt = '性欲值';
          lustBar.onload = function() {
            // 保持原始图像像素尺寸，不允许变化
            if (this.naturalWidth && this.naturalHeight) {
              this.style.width = this.naturalWidth + 'px';
              this.style.height = this.naturalHeight + 'px';
              this.style.minWidth = this.naturalWidth + 'px';
              this.style.maxWidth = this.naturalWidth + 'px';
              this.style.minHeight = this.naturalHeight + 'px';
              this.style.maxHeight = this.naturalHeight + 'px';
            }
            // 更新堕落条位置（使其位于性欲条上方5px）
            setTimeout(updateCorruptionBarPosition, 10);
          };

          // 创建性欲值变量条（位于外框内，从左上角开始算，W60px H8px为左上角位置）
          const lustValueBar = document.createElement('div');
          lustValueBar.className = 'lust-value-bar';
          lustValueBar.id = 'lust-value-bar';

          // 将外框和变量条添加到容器中
          lustBarContainer.appendChild(lustBar);
          lustBarContainer.appendChild(lustValueBar);

          gameMenuContainer.appendChild(gameMenuExitBtn);
          gameMenuContainer.appendChild(corruptionBarContainer);
          gameMenuContainer.appendChild(lustBarContainer);
          gameMenuOverlay.appendChild(gameMenuContainer);
          gameMenuOverlay.appendChild(gameMenuSettingsUIContainer);
          gameMenuOverlay.appendChild(gameMenuTorinaSprite);

          // 退出按钮点击事件：关闭菜单
          gameMenuExitBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const menuOverlay = document.getElementById('game-menu-overlay');
            if (menuOverlay) {
              menuOverlay.classList.remove('show');
            }
          });

          // 菜单按钮点击事件：打开/关闭菜单
          gameMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const menuOverlay = document.getElementById('game-menu-overlay');
            if (menuOverlay) {
                if (menuOverlay.classList.contains('show')) {
                  menuOverlay.classList.remove('show');
                } else {
                  menuOverlay.classList.add('show');
                  // 打开菜单时更新容器宽度和退出按钮位置
                  updateMenuContainerWidth();
                  // 更新托莉娜立绘（根据当前阶段）
                  updateMenuTorinaSprite();
                  // 更新性欲值变量条
                  updateLustValueBar();
                  // 更新堕落值变量条
                  updateCorruptionValueBar();
                  // 更新堕落条位置
                  setTimeout(updateCorruptionBarPosition, 100);
                  // 更新按钮和标签位置，防止重叠
                  setTimeout(updateButtonAndLabelPositions, 50);
                }
              }
            });

          // 窗口大小改变时也更新容器宽度和退出按钮位置
          window.addEventListener('resize', () => {
            const menuOverlay = document.getElementById('game-menu-overlay');
            if (menuOverlay && menuOverlay.classList.contains('show')) {
              updateMenuContainerWidth();
            }
          });

          // 点击菜单背景（容器）外部关闭菜单
          gameMenuOverlay.addEventListener('click', (e) => {
            if (e.target === gameMenuOverlay) {
              gameMenuOverlay.classList.remove('show');
            }
          });

          // 创建时间+天气系统显示区域
          const timeWeatherSystem = document.createElement('div');
          timeWeatherSystem.className = 'time-weather-system';
          timeWeatherSystem.id = 'time-weather-system';

          const timeBack = document.createElement('img');
          timeBack.className = 'time-back';
          timeBack.id = 'time-back';
          timeBack.src = 'https://files.catbox.moe/buwqmc.png';
          timeBack.alt = 'TimeBack';

          const timeImage = document.createElement('img');
          timeImage.className = 'time-image';
          timeImage.id = 'time-image';
          timeImage.alt = 'Time';

          timeWeatherSystem.appendChild(timeBack);
          timeWeatherSystem.appendChild(timeImage);

          // 创建 LeftCover（界面正中间，缩放比例跟随天气系统）
          const leftCover = document.createElement('img');
          leftCover.className = 'left-cover';
          leftCover.id = 'left-cover';
          leftCover.src = 'https://files.catbox.moe/t34ltk.png';
          leftCover.alt = 'LeftCover';

          // 创建体力进度条容器
          const staminaBarContainer = document.createElement('div');
          staminaBarContainer.className = 'stamina-bar-container';
          staminaBarContainer.id = 'stamina-bar-container';
          const staminaBar = document.createElement('div');
          staminaBar.className = 'stamina-bar';
          staminaBar.id = 'stamina-bar';
          staminaBarContainer.appendChild(staminaBar);

          // 创建体力数值显示
          const staminaText = document.createElement('div');
          staminaText.className = 'stamina-text';
          staminaText.id = 'stamina-text';
          staminaText.textContent = '100/100';

          // 创建时间信息显示
          const staminaTimeText = document.createElement('div');
          staminaTimeText.className = 'stamina-time-text';
          staminaTimeText.id = 'stamina-time-text';
          staminaTimeText.innerHTML = '<span id="stamina-time-day">第1天</span>  <span id="stamina-time-period">早晨</span>  <span id="stamina-time-weekday">星期一</span>';

          // 组装结构
          parchment.appendChild(stage);
          parchment.appendChild(dialogue);
          parchment.appendChild(dialogueNameArea); // 名字区独立于文本区
          // 其他视角切换键（仅当本层存在 otherpov 时显示）
          const otherpovToggleContainer = document.createElement('div');
          otherpovToggleContainer.className = 'otherpov-toggle-container';
          otherpovToggleContainer.id = 'otherpov-toggle-container';
          const otherpovToggleBtn = document.createElement('button');
          otherpovToggleBtn.className = 'otherpov-toggle-btn';
          otherpovToggleBtn.id = 'otherpov-toggle-btn';
          otherpovToggleBtn.textContent = '其他视角';
          otherpovToggleBtn.type = 'button';
          otherpovToggleBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (!currentLayerOtherPov) return;
            showingOtherPov = !showingOtherPov;
            await applyOtherPovSwitch();
            updateOtherPovToggleVisibility();
          });
          otherpovToggleContainer.appendChild(otherpovToggleBtn);
          parchment.appendChild(otherpovToggleContainer);
          parchment.appendChild(gameFullscreenBtn);
          parchment.appendChild(gameMenuBtn);
          parchment.appendChild(timeWeatherSystem);
          parchment.appendChild(leftCover);
          parchment.appendChild(staminaBarContainer);
          parchment.appendChild(staminaText);
          parchment.appendChild(staminaTimeText);

          // 插入到frame中
          frame.appendChild(parchment);

          // 将菜单界面添加到body（fixed定位需要添加到body）
          document.body.appendChild(gameMenuOverlay);

          // 绑定全屏按钮点击事件
          gameFullscreenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFullScreen();
          });

          // 更新全屏按钮标题
          const updateGameFullscreenTitle = () => {
            const isFs = !!document.fullscreenElement;
            if (isFs) {
              gameFullscreenBtn.title = '退出全屏';
            } else {
              gameFullscreenBtn.title = '全屏';
            }
          };

          // 监听全屏状态变化
          document.addEventListener('fullscreenchange', updateGameFullscreenTitle);

          // 初始化提示状态
          updateGameFullscreenTitle();
        }

        // 显示游戏界面（淡入动画）
        parchment.style.opacity = '0';
        parchment.classList.add('show');
        setTimeout(async () => {
          parchment.style.transition = 'opacity 0.5s ease-in';
          parchment.style.opacity = '1';

          // 注入纯爱路线的预设对话（使用processMessage处理所有标签，包括变量更新）
          // 如果正在读档，不显示预设对话
          if (!window._isLoadingArchive) {
            setTimeout(async () => {
              try {
                await processMessage(loveRoutePresetDialogues);
              } catch (e) {
                errorWithTag('GAME', '处理纯爱路线预设对话失败', e);
              }
            }, 600); // 等待淡入动画完成后再显示对话
          }

          // 初始化时间+天气系统
          try {
            await updateTimeWeatherSystem();
          } catch (e) {
            errorWithTag('TIME', '初始化时间天气系统失败', e);
          }

          // 定期更新时间+天气系统（每1秒检查一次）
          setInterval(async () => {
            try {
              await updateTimeWeatherSystem();
            } catch (e) {
              errorWithTag('TIME', '定期更新时间天气系统失败', e);
            }
          }, 1000);

          // 初始化体力进度条
          try {
            await updateStaminaBar();
          } catch (e) {
            errorWithTag('STAMINA', '初始化体力条失败', e);
          }

          // 定期更新体力进度条（每1秒检查一次）
          setInterval(async () => {
            try {
              await updateStaminaBar();
            } catch (e) {
              errorWithTag('STAMINA', '定期更新体力条失败', e);
            }
          }, 1000);

          // 监听窗口大小变化，更新偏移量
          window.addEventListener('resize', () => {
            updateTimeImageOffset();
            updateLeftCoverPosition();
          });

          // 初始化 LeftCover 位置
          updateLeftCoverPosition();
        }, 100);
      }
    }

    // 检查自动存档并更新加载图片（根据堕落阶段）
    async function checkAutoSaveAndUpdateLoadingImage() {
      try {
        const AUTO_SAVE_NAME = '自动存档';
        const archive = await storageUtils.archivesDB.loadArchive(AUTO_SAVE_NAME);

        if (archive && archive.data && archive.data.dialogueLayers && archive.data.dialogueLayers.length > 0) {
          // 获取最后一条对话层
          const dialogueLayers = archive.data.dialogueLayers;
          // 找到最后一条对话层（奇数层，非玩家输入）
          let lastLayer = null;
          let maxOddLayer = 0;

          for (let i = dialogueLayers.length - 1; i >= 0; i--) {
            const layer = dialogueLayers[i];
            if (layer.type !== 'player' && layer.layer % 2 === 1) {
              if (layer.layer > maxOddLayer) {
                maxOddLayer = layer.layer;
                lastLayer = layer;
              }
            }
          }

          if (lastLayer && lastLayer.varsSnapshot) {
            // 获取堕落阶段
            const corruptionStage = getNestedValue(lastLayer.varsSnapshot, '托莉娜.基础.堕落阶段');
            const stageNum = parseInt(corruptionStage, 10);

            // 如果堕落阶段为3或4，替换加载图片
            if (stageNum === 3 || stageNum === 4) {
              const loadingLogo = document.querySelector('.loading-logo');
              if (loadingLogo) {
                loadingLogo.src = 'https://files.catbox.moe/39yn6v.png';
                console.log('[LOADING] 根据自动存档的堕落阶段，已更新加载图片');
              }
            }
          }
        }
      } catch (error) {
        // 如果检查失败，不影响正常加载流程
        console.warn('[LOADING] 检查自动存档失败，使用默认加载图片:', error);
      }
    }

    // 页面加载完成后：先显示加载界面并加载资源，加载完成后再进入开始界面（新游戏/继续/选项）
    window.addEventListener('DOMContentLoaded', async () => {
      // 初始化资源列表（用于设置界面）
      initializeResourceList();

      // 检查自动存档并更新加载图片
      await checkAutoSaveAndUpdateLoadingImage();

      // 先显示加载界面并等待所有资源加载完成（加载条与进度由 loadAllAssets 内部更新，完成后会自动隐藏加载界面）
      try {
        await loadAllAssets();
        console.log('所有资源加载完成，进入开始界面');
      } catch (err) {
        console.error('资源加载出错:', err);
      }

      // 加载完成后不隐藏开始界面、不自动进入游戏；开始界面（intro-mask）保持显示，由用户点击「新游戏」「继续」「选项」再进入后续流程
