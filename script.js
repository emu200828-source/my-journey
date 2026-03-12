const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

let isPlaying = false;

// volume default (aman buat user)
music.volume = 0.3;

btn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        btn.classList.remove("active");
    } else {
        music.play();
        btn.classList.add("active");
    }
    isPlaying = !isPlaying;
});

function openMenu() {
document.getElementById("sidebar").style.left = "0";
document.getElementById("overlay").style.display = "block";
}

function closeMenu() {
document.getElementById("sidebar").style.left = "-260px";
document.getElementById("overlay").style.display = "none";
}