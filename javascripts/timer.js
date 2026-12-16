function startCountdown(selector, endTime) {
  const el = document.querySelector(selector);
  if (!el) return;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function update() {
    const diff = endTime - Date.now();

    if (diff <= 0) {
      el.textContent = "00:00:00";
      clearInterval(interval);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    el.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  update();
  const interval = setInterval(update, 1000);
}

startCountdown("#timer", Date.now() + 31 * 24 * 60 * 60 * 1000);