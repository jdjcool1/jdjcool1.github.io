const player = document.getElementById("player");

// Restore playback settings
player.addEventListener("loadedmetadata", () => {
    player.currentTime = Number(sessionStorage.getItem("audioTime")) || 0;
    player.volume = Number(sessionStorage.getItem("audioVolume") ?? 1);

    if (sessionStorage.getItem("audioPaused") === "true") {
        player.pause();
    } else {
        player.play().catch(() => {});
    }
});

// Save playback settings
function saveAudio() {
    sessionStorage.setItem("audioTime", player.currentTime);
    sessionStorage.setItem("audioVolume", player.volume);
    sessionStorage.setItem("audioPaused", player.paused);
}

player.addEventListener("timeupdate", saveAudio);
player.addEventListener("volumechange", saveAudio);
player.addEventListener("pause", saveAudio);
player.addEventListener("play", saveAudio);

window.addEventListener("pagehide", saveAudio);