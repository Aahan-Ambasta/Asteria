(() => {
  // Scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('revealed'); }});
  },{threshold:0.08, rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('.reveal, .card, .token').forEach(el=>io.observe(el));

  // Audio toggle
  const audioToggle = document.querySelector('.audio-toggle');
  let audio;
  function initAudio() {
    if (!audio) {
      audio = new Audio('assets/ambient.mp3');
      audio.loop = true;
      audio.volume = 0.18;
    }
  }
  audioToggle?.addEventListener('click', () => {
    initAudio();
    if (audio.paused) {
      audio.play().then(() => { audioToggle.textContent = '🔈'; }).catch(()=>{ /* autoplay blocked; ignore */ });
    } else {
      audio.pause(); audioToggle.textContent = '🔊';
    }
  });
})();
