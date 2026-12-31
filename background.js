
chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-speed") {
    chrome.storage.local.get("speed", (data) => {
      const newSpeed = (data.speed ?? 1) === 3 ? 1 : 3;
      chrome.storage.local.set({ speed: newSpeed });
    });
  }
});
