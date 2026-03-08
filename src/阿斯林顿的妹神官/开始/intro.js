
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
