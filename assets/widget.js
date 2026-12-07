/* 外部ウィジェット初期化処理 - コメントは翻訳されないこと */
(function () {
  const widgetConfig = {
    originBaseUrl: "https://lanlt6782.github.io/my-website",
    imageUrl: "https://lanlt6782.github.io/my-website/images/about.png"
  };

  function getWidgetInfo() {
    // デバッグ用コメント：翻訳されないことを確認する
    return widgetConfig;
  }

  window.DemoWidget = {
    getWidgetInfo: getWidgetInfo
  };
})();
