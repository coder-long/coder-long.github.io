(function () {
  const footer = document.querySelector('.footer_custom_text');
  if (!footer) return;

  const start = new Date(2022, 5, 15).getTime();
  let timer;

  function render() {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const days = Math.floor(elapsed / 86400);
    const hours = Math.floor(elapsed / 3600) % 24;
    const minutes = Math.floor(elapsed / 60) % 60;
    footer.textContent = `已运行 ${Math.floor(days / 365)} 年 ${days % 365} 天 ${hours} 时 ${minutes} 分 ${elapsed % 60} 秒`;
  }

  function sync() {
    clearInterval(timer);
    if (document.hidden) return;
    render();
    timer = setInterval(render, 1000);
  }

  document.addEventListener('visibilitychange', sync);
  sync();
})();
