
const status = document.getElementById("status");

function updateStatus() {
  chrome.storage.local.get("speed", (data) => {
    const speed = data.speed ?? 1;
    status.textContent = `Current speed: ${speed}X`;
  });
}

document.getElementById("speed3").addEventListener("click", () => {
  chrome.storage.local.set({ speed: 3 }, updateStatus);
});

document.getElementById("speed1").addEventListener("click", () => {
  chrome.storage.local.set({ speed: 1 }, updateStatus);
});

updateStatus();
