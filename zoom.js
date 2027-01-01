/* Click any case-study screenshot to see it full size. */
{
  const pics = [...document.querySelectorAll('.shot img, .hero-shot img, .ver .pic img, .feat2 .pic img')]
    .filter(img => !img.closest('.gi'));
  if (pics.length) {
    const dlg = document.createElement('dialog');
    dlg.className = 'zoom';
    dlg.setAttribute('aria-label', 'Expanded image');
    dlg.innerHTML = '<div class="zbar"><span class="zcap"></span><div><button type="button" class="zprev" aria-label="Previous image">←</button><button type="button" class="znext" aria-label="Next image">→</button><button type="button" class="zclose" aria-label="Close">✕</button></div></div><div class="zimg"><img alt=""></div>';
    document.body.append(dlg);
    const big = dlg.querySelector('.zimg img'), cap = dlg.querySelector('.zcap');
    let cur = 0;
    const show = i => {
      cur = (i + pics.length) % pics.length;
      big.src = pics[cur].currentSrc || pics[cur].src;
      big.alt = pics[cur].alt;
      cap.textContent = pics[cur].alt;
    };
    pics.forEach((img, i) => {
      img.classList.add('zoomable');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Expand image: ' + img.alt);
      img.addEventListener('click', () => { show(i); dlg.showModal(); });
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); dlg.showModal(); } });
    });
    dlg.querySelector('.zclose').onclick = () => dlg.close();
    dlg.querySelector('.zprev').onclick = () => show(cur - 1);
    dlg.querySelector('.znext').onclick = () => show(cur + 1);
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('zimg')) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }
}
