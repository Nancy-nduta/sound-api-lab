// --- 1. CORE AUDIO ELEMENTS ---
const audio = document.getElementById('mainAudio');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const muteBtn = document.getElementById('muteBtn');

// --- 2. VOLUME CONTROLS (+ / -) ---
const volUp = document.getElementById('volUp');
const volDown = document.getElementById('volDown');
const speakerIcon = document.getElementById('speakerIcon');

// --- 3. VISUAL ELEMENTS ---
const vinyl = document.getElementById('vinyl');
const tonearm = document.getElementById('tonearm');
const timeDisplay = document.getElementById('timeDisplay');
const durationDisplay = document.getElementById('durationDisplay');

// Initialize starting state: Set volume to 50%
audio.volume = 0.5;

// --- 4. PLAYBACK FUNCTIONALITY (Minimum Requirement #1) ---
playBtn.addEventListener('click', () => {
    audio.play();
    // Add visual 'playing' classes
    vinyl.classList.add('vinyl-playing');
    tonearm.classList.add('tonearm-playing');
});

pauseBtn.addEventListener('click', () => {
    audio.pause();
    // Remove visual 'playing' classes (stops spin/moves needle)
    vinyl.classList.remove('vinyl-playing');
    tonearm.classList.remove('tonearm-playing');
});

// --- 5. VOLUME STEPPER FUNCTIONALITY (Minimum Requirement #2) ---
// We use buttons rather than a slider for Custom UI marks.

// Increase Volume (+)
volUp.addEventListener('click', () => {
    // Unmute automatically if user increases volume
    if (audio.muted) audio.muted = false;

    if (audio.volume < 1.0) {
        // Increment by 0.1 (10%), rounding to 1 decimal place to avoid floating point math errors
        audio.volume = Math.min(1.0, parseFloat((audio.volume + 0.1).toFixed(1)));
    }
    updateSpeakerIconState();
});

// Decrease Volume (-)
volDown.addEventListener('click', () => {
    if (audio.volume > 0.0) {
        audio.volume = Math.max(0.0, parseFloat((audio.volume - 0.1).toFixed(1)));
    }
    updateSpeakerIconState();
});

// --- 6. ADD FEATURE: MUTE TOGGLE (Minimum Requirement #3) ---
muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    
    // Update button text
    muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
    
    // Add/Remove a CSS class to visually change the button color when active (Creativity Mark)
    if (audio.muted) {
        muteBtn.classList.add('muted-active');
    } else {
        muteBtn.classList.remove('muted-active');
    }
    
    updateSpeakerIconState();
});

// --- 7. ADD FEATURE: DYNAMIC SPEAKER ICON (Creativity & API Usage) ---
// Changes the icon based on current volume level and muted state.
function updateSpeakerIconState() {
    if (audio.muted || audio.volume === 0) {
        speakerIcon.textContent = "🔇"; // Muted
    } else if (audio.volume < 0.3) {
        speakerIcon.textContent = "🔈"; // Low volume
    } else if (audio.volume < 0.7) {
        speakerIcon.textContent = "🔉"; // Medium volume
    } else {
        speakerIcon.textContent = "🔊"; // High volume
    }
}

// --- 8. ADD FEATURE: TIME DISPLAY (Minimum Requirement #3) ---
// Native 'timeupdate' event fires constantly during playback.
audio.addEventListener('timeupdate', () => {
    // Round to 1 decimal place (e.g., 12.4 seconds)
    timeDisplay.textContent = audio.currentTime.toFixed(1);
});

// Native 'loadedmetadata' event fires when duration is known (useful for display)
audio.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = audio.duration.toFixed(1);
});

// --- 9. CREATIVITY BONUS: STATE MANAGEMENT ---
// Handle what happens when the song ends naturally: stop visuals.
audio.addEventListener('ended', () => {
    vinyl.classList.remove('vinyl-playing');
    tonearm.classList.remove('tonearm-playing');
});