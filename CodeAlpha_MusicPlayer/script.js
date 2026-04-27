

const image = document.querySelector("img");

const volumeControl = document.querySelector("#volume-control");

const title = document.getElementById("music-title");

const artist = document.getElementById("artist");

const music = document.querySelector("audio");
const prevBtn = document.querySelector("#prev");
const playBtn = document.querySelector("#play");
const nextBtn = document.querySelector("#next");

const progressContainer = document.querySelector(".progress-container");
const progress = document.querySelector(".progress");

const currentTimeEl = document.querySelector("#current-time");
const durationEl = document.querySelector("#duration");

const songs = [
    {
        songTitle: "Touch Of Heaven",
        artist: "Hillsong Worship",
        songName: "Touch Of Heaven",
    },
    {
        songTitle: "Who You Say I Am",
        artist: "Hillsong Worship",
        songName: "Who You Say I Am",
    },
    {
        songTitle: "Holy Forever",
        artist: "Cece Winans",
        songName: "Holy Forever",
    },
    {
        songTitle: "If I Got Jesus",
        artist: "Ben Fuller",
        songName: "If I Got Jesus",
    },
];

let isPlaying = false;

function playSong() {
    isPlaying = true;
    playBtn.setAttribute("title", "Pause");
    playBtn.classList.replace("fa-play", "fa-pause");
    music.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.classList.replace("fa-pause", "fa-play");
    playBtn.setAttribute("title", "Play");
    music.pause();
}

playBtn.addEventListener("click", () => (isPlaying ? pauseSong() : playSong()));

function loadSong(song) {
    title.innerText = song.songTitle;
    artist.innerText = song.artist;
    music.src = `songs/${song.songName}.mp3`;
    image.src = `img/${song.songName}.jpg`;
}

let currentIndex = 0;

function nextSong() {
    currentIndex++;
    if (currentIndex > songs.length - 1) {
        currentIndex = 0;
    }
    loadSong(songs[currentIndex]);
    playSong();
}
function prevSong() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = songs.length - 1;
    }

    loadSong(songs[currentIndex]);
    playSong();
}
// Load first song
loadSong(songs[currentIndex]);

function updateProgressBar(e) {
    if (isPlaying) {
        const { currentTime, duration } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        const durationMins = Math.floor(duration / 60);
        let durationSecs = Math.floor(duration % 60);
        if (durationSecs < 10) {
            durationSecs = `0${durationSecs}`;
        }
        if (durationSecs) {
            durationEl.innerText = `${durationMins} : ${durationSecs}`;
        }
        const currentTimeMins = Math.floor(currentTime / 60);
        let currentTimeSecs = Math.floor(currentTime % 60);
        if (currentTimeSecs < 10) {
            currentTimeSecs = `0${currentTimeSecs}`;
        }
        if (currentTimeSecs) {
            currentTimeEl.innerText = `${currentTimeMins} : ${currentTimeSecs}`;
        }
    }
}

function setProgressBar(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const { duration } = music;
    music.currentTime = (clickX / width) * duration;
}

volumeControl.addEventListener("input", e => {
    music.volume = e.target.value;
});
music.addEventListener("timeupdate", updateProgressBar);
progressContainer.addEventListener("click", setProgressBar);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
// AutoPlay event handler
music.addEventListener("ended", nextSong);
