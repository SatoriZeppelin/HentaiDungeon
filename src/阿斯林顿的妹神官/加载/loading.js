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
    });
