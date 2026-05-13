const container = document.querySelector('.container');
const image = document.querySelector('#music-image');
const title = document.querySelector('#music-details .title');
const singer = document.querySelector('#music-details .singer');
const prev = document.querySelector('#controls #prev');
const play = document.querySelector('#controls #play');
const next = document.querySelector('#controls #next');
const audio = document.querySelector('#audio');
const duration = document.querySelector('#duration');
const currentTime = document.querySelector('#current-time');
const progressBar = document.querySelector('#progress-bar');
const volume = document.querySelector('#volume');
const volumeBar = document.querySelector('#volume-bar');
const ul = document.querySelector('ul');

const player = new MusicPlayer(musicList);


window.addEventListener('load', () => {
    let music = player.getMusic();
    displayMusic(music);
    displayMusicList(player.musicList);
    isPlayingNow();
});

function displayMusic(music) {
    
    title.innerText = music.getName();
    singer.innerText = music.singer;
    image.src = "img/" + music.img;
    audio.src = "mp3/" + music.file;
}
play.addEventListener('click', () => {
    const isMusicPlaying = container.classList.contains('playing');
    isMusicPlaying ? pauseMusic() : playMusic();
});
prev.addEventListener('click', () => { prevMusic(); });
next.addEventListener('click', () => { nextMusic(); });

function nextMusic() {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}
function prevMusic() {
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}

function pauseMusic() {
    container.classList.remove('playing');
    play.querySelector("i").classList = "fa-solid fa-play";
    audio.pause();
}
function playMusic() {
    container.classList.add('playing');
    play.querySelector("i").classList = "fa-solid fa-pause";
    audio.play();
}
const calculateTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${minutes}:${returnedSeconds}`;
}

audio.addEventListener('loadedmetadata', () => {
    duration.textContent = calculateTime(audio.duration);
    progressBar.max = Math.floor(audio.duration);
});
audio.addEventListener('timeupdate', () => {
    progressBar.value = Math.floor(audio.currentTime);
    currentTime.textContent = calculateTime(audio.currentTime);
});
progressBar.addEventListener('input', () => {
    currentTime.textContent = calculateTime(progressBar.value);
    audio.currentTime = progressBar.value;
});

let soundStatus = "on";

volumeBar.addEventListener('input', (e) => {
    const value = e.target.value;
    audio.volume = value / 100;
    if (value == 0) {
        audio.muted = true;     
        volume.classList = "fa-solid fa-volume-xmark";
        soundStatus = "off";
    }
    else {
        volume.classList = "fa-solid fa-volume-high";
        soundStatus = "on";
        audio.muted = false;
    }
});
volume.addEventListener('click', () => {
    if (soundStatus === "on") {
        audio.muted = true;
        volume.classList = "fa-solid fa-volume-xmark";
        soundStatus = "off";
        volumeBar.value = 0;
    }
    else {
        volume.classList = "fa-solid fa-volume-high";
        audio.muted = false;
        soundStatus = "on";
        volumeBar.value = 100;
    }
});
const displayMusicList = (list) => {
    for (let i = 0; i < list.length; i++) {
        let liTag=`
            <li li-index='${i}' onclick="selectedMusic(this)" class="list-group-item d-flex justify-content-between align-items-center">
                <span>${list[i].getName()}</span>
                <span id="music-${i}" class="badge bg-primary rounded-pill">3:40</span>
                <audio class="music-${i}" src="mp3/${list[i].file}"></audio >
            </li>
        `;
        ul.insertAdjacentHTML("beforeend", liTag); 

        let liAudioDuration = ul.querySelector(`#music-${i}`);
        let liAudioTag = ul.querySelector(`.music-${i}`);

        liAudioTag.addEventListener('loadeddata', () => {
            liAudioDuration.innerText = calculateTime(liAudioTag.duration);
        }); 
    }
}

const selectedMusic = (li) => {
    player.currentIndex = li.getAttribute('li-index');
    displayMusic(player.getMusic());
    playMusic();
    isPlayingNow();
}

const isPlayingNow = () => {
    for (let li of ul.querySelectorAll('li')) {
        if (li.classList.contains('playing')) {
            li.classList.remove('playing');
        }
        if (li.getAttribute('li-index') == player.currentIndex) {
            li.classList.add('playing');
        }
    }
}
audio.addEventListener('ended', () => {
    nextMusic();
});


