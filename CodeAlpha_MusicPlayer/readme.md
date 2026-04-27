# 🎵 Music Player Web App

A sleek and responsive **music player** built using **HTML, CSS, and JavaScript**.
This project allows users to play, pause, skip tracks, control volume, and track playback progress in a modern UI inspired by streaming platforms.

---

## 🚀 Features

* ▶️ Play / Pause functionality
* ⏭️ Next & Previous track navigation
* 📊 Real-time progress bar
* ⏱️ Current time & total duration display
* 🔊 Volume control slider
* 🔁 Auto-play next song when current ends
* 🎧 Dynamic song loading (title, artist, image, audio)
* 📱 Responsive and clean UI design

---

## 🛠️ Technologies Used

* **HTML5** – Structure
* **CSS3** – Styling and layout
* **JavaScript (Vanilla JS)** – Functionality and interactivity
* **Font Awesome** – Icons

---

## 📂 Project Structure

```
music-player/
│── index.html
│── style.css
│── script.js
│── songs/
│    ├── Touch Of Heaven.mp3
│    ├── Who You Say I Am.mp3
│    ├── Holy Forever.mp3
│    └── If I Got Jesus.mp3
│── img/
│    ├── Touch Of Heaven.jpg
│    ├── Who You Say I Am.jpg
│    ├── Holy Forever.jpg
│    └── If I Got Jesus.jpg
│── README.md
```

---

## ⚙️ How It Works

* Songs are stored in a JavaScript array (`songs`)
* Each song contains:

  * `songTitle`
  * `artist`
  * `songName` (used for file paths)
* The `loadSong()` function dynamically updates:

  * Audio source
  * Song title
  * Artist name
  * Cover image
* Playback is controlled using the HTML `<audio>` element
* Progress bar updates in real-time using the `timeupdate` event

---

## 🎮 Controls

### 🖱️ Mouse Controls

* Click **Play/Pause** to toggle music
* Click **Next/Previous** to change tracks
* Click on the **progress bar** to seek
* Adjust **volume slider**

### ⌨️ Keyboard (Optional Enhancement)

You can extend functionality to support keyboard shortcuts

---

## 🔁 Example Flow

1. App loads first song automatically
2. User clicks ▶️ Play
3. Music starts playing
4. Progress bar updates in real-time
5. Song ends → next track plays automatically

---

## ⚠️ Known Limitations

* Playlist UI is present but not fully functional (no click-to-play logic yet)
* No shuffle or repeat modes
* No persistent state (refresh resets player)
* File names must match exactly with JavaScript references

---



---

## 🧠 Key Concepts Practiced

* DOM manipulation
* Event handling
* Audio API usage
* State management in JavaScript
* Dynamic UI updates

---

## 👨‍💻 Author

Developed by **Gideon Appianing**

---

## 📄 License

This project is open-source and free to use for learning and personal projects.
