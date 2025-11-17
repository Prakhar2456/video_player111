const video = document.getElementById("video");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const timeLabel = document.getElementById("time");
const volume = document.getElementById("volume");
const fullscreenBtn = document.getElementById("fullscreenBtn");

// Play / Pause
playBtn.addEventListener("click", () => {
    if (video.paused) {
        video.play();
        playBtn.textContent = "⏸️";
    } else {
        video.pause();
        playBtn.textContent = "▶️";
    }
});

// Update progress bar + time
video.addEventListener("timeupdate", () => {
    progress.value = (video.currentTime / video.duration) * 100;
    timeLabel.textContent = `${format(video.currentTime)} / ${format(video.duration)}`;
});

// Seek on slider drag
progress.addEventListener("input", () => {
    video.currentTime = (progress.value * video.duration) / 100;
});

// Volume
volume.addEventListener("input", () => {
    video.volume = volume.value;
});

// Fullscreen mode
fullscreenBtn.addEventListener("click", () => {
    if (video.requestFullscreen) {
        video.requestFullscreen();
    }
});

// Format time function
function format(sec) {
    if (isNaN(sec)) return "0:00";
    let min = Math.floor(sec / 60);
    let s = Math.floor(sec % 60);
    return `${min}:${s < 10 ? "0" + s : s}`;
}
