
let currentSpeed = 1;

function applySpeed() {
    const videos = document.querySelectorAll("video");

    videos.forEach(video => {
        if (video.playbackRate !== currentSpeed) {
            video.playbackRate = currentSpeed;
            video.defaultPlaybackRate = currentSpeed;
        }
    });
}

function loadSpeed() {
    chrome.storage.local.get("speed", (data) => {
        currentSpeed = data.speed ?? 1;
        applySpeed();
    });
}

// Detect changes from popup
chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.speed) {
        currentSpeed = changes.speed.newValue;
        applySpeed();
    }
});

// Detect newly created video elements
const observer = new MutationObserver(() => {
    applySpeed();
});

observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});

// Apply speed when video starts
document.addEventListener("play", applySpeed, true);

// Apply speed after YouTube navigation
document.addEventListener("yt-navigate-finish", loadSpeed);

// Keep playback speed enforced
setInterval(applySpeed, 500);

// Initial speed
loadSpeed();
