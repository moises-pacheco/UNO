const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const volumeSlider = document.getElementById('volume-slider');

// 2. VOLUMEN INICIAL
// Forzamos al audio a tomar el valor que tenga la barra deslizante por defecto al cargar la página


// 3. LÓGICA DEL BOTÓN PLAY/PAUSE
musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    bgMusic.volume = 0.3;
    musicBtn.textContent = '🔊';
    musicBtn.setAttribute('aria-pressed', 'true');
  } else {
    bgMusic.pause();
    musicBtn.textContent = '🔇';
    musicBtn.setAttribute('aria-pressed', 'false');
  }
});



// 2. Guardar constantemente el segundo actual mientras suena
audio.addEventListener('timeupdate', () => {
  localStorage.setItem('musicCurrentTime', audio.currentTime);
});




  