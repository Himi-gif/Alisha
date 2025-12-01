(function(){
    const envelope = document.getElementById('envelope');
    const seal = document.getElementById('seal');
    const bgMusic = document.getElementById('bgMusic');

    envelope.addEventListener('click', (e)=>{
      if (e.target === seal) return;
      envelope.classList.toggle('open');
      envelope.classList.toggle('closed', !envelope.classList.contains('open'));
    });

    // floating hearts generator
    function spawnHeart() {
      const h = document.createElement('div');
      h.className = 'heart';
      h.textContent = '❤';
      h.style.left = Math.random()*95 + 'vw';
      h.style.fontSize = (14 + Math.random()*26) + 'px';
      h.style.animationDuration = (4 + Math.random()*6) + 's';
      document.body.appendChild(h);
      setTimeout(()=>h.remove(), 10000);
    }
    setInterval(spawnHeart, 600);

    // overlay opening
    seal.addEventListener('click', async (e)=>{
      e.stopPropagation();
      const rect = envelope.getBoundingClientRect();
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      overlay.style.left = rect.left + 'px';
      overlay.style.top = rect.top + 'px';
      overlay.style.width = rect.width + 'px';
      overlay.style.height = rect.height + 'px';
      overlay.style.borderRadius = getComputedStyle(envelope).borderRadius || '12px';

      overlay.innerHTML = `
        <div class="backBlur" style="background-image:url('https://picsum.photos/1600/1000?blur=3');"></div>
        <div class="inner">
          <p>
           
            <br><br>
            Forever yours,TP<br>♥
          </p>
        </div>
        <button class="closeBtn">✖</button>
        <button class="musicBtn">🔊</button>
      `;
      document.body.appendChild(overlay);
      overlay.getBoundingClientRect();
      overlay.classList.add('open');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      bgMusic.currentTime = 0;
      bgMusic.play().catch(()=>{});

      const closeBtn = overlay.querySelector('.closeBtn');
      const musicBtn = overlay.querySelector('.musicBtn');

      musicBtn.addEventListener('click', ()=>{
        if (bgMusic.paused) { bgMusic.play(); musicBtn.textContent='🔊'; }
        else { bgMusic.pause(); musicBtn.textContent='🔇'; }
      });

      function closeOverlay() {
        overlay.classList.add('animating');
        overlay.classList.remove('open');
        overlay.style.left = rect.left + 'px';
        overlay.style.top = rect.top + 'px';
        overlay.style.width = rect.width + 'px';
        overlay.style.height = rect.height + 'px';
        overlay.style.borderRadius = getComputedStyle(envelope).borderRadius || '12px';
        if (!bgMusic.paused) bgMusic.pause();
        const cleanup = () => {
          overlay.removeEventListener('transitionend', cleanup);
          overlay.remove();
          document.documentElement.style.overflow = '';
          document.body.style.overflow = '';
          envelope.classList.remove('open');
          envelope.classList.add('closed');
        };
        overlay.addEventListener('transitionend', cleanup);
      }
      closeBtn.addEventListener('click', closeOverlay);
      document.addEventListener('keydown',(ev)=>{ if(ev.key==='Escape') closeOverlay(); });
    });
  })();