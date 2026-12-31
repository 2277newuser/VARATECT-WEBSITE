/* Varatect New Year intro: greeting (3s), then card (3s).
   Load this file once, just before the closing body tag. */
(() => {
  const CONFIG = {
    greetingMs: 3000,
    oncePerVisit: true,                    // false = show on every page load
    hideAfter: new Date(2027, 1, 1),       // stops showing from 1 Feb 2027
  };
  const KEY = 'varatect-ny2027';
  const preview = location.search.includes('newyear'); // yoursite.com/?newyear to test

  function seen() {
    try { return sessionStorage.getItem(KEY); } catch { return false; }
  }
  if (!preview && (new Date() >= CONFIG.hideAfter || (CONFIG.oncePerVisit && seen()))) return;

  const css = `
  .ny{box-sizing:border-box;position:fixed;inset:0;margin:auto;height:fit-content;width:min(92vw,620px);max-height:92dvh;padding:0;border:1px solid #d6e4d022;border-radius:28px;
    background:radial-gradient(120% 90% at 50% 0,#2b4030,#0f1a12 75%);color:#d9e6d3;font-family:inherit;text-align:center;overflow:hidden}
  .ny[open]{animation:ny-in .5s cubic-bezier(.2,.8,.2,1)}
  .ny::backdrop{background:#07100acc;backdrop-filter:blur(8px)}
  .ny *{box-sizing:border-box;margin:0}
  .ny-step{position:relative;min-height:min(440px,80dvh);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:56px 24px}
  .ny-step[hidden]{display:none}
  .ny h2{font-size:clamp(2rem,8vw,3.4rem);line-height:1.05;letter-spacing:-.03em;color:inherit}
  .ny-year{display:flex;font-size:clamp(4.5rem,23vw,9.5rem);font-weight:700;line-height:1;color:#bcd6ae}
  .ny-year span{animation:ny-drop .8s cubic-bezier(.2,1.5,.4,1) both;animation-delay:calc(var(--i)*.15s + .3s)}
  .ny-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none}
  .ny-burst{position:absolute;width:4px;height:4px;border-radius:50%;left:var(--x);top:var(--y);animation:ny-burst-launch 1.8s ease-out both;animation-delay:var(--delay)}
  .ny-spark{position:absolute;left:0;top:0;width:7px;height:7px;border-radius:50%;background:var(--spark-color,#d7c58a);box-shadow:0 0 16px 4px var(--spark-color,#d7c58a);animation:ny-spark-fly 1.8s ease-out both;animation-delay:calc(var(--delay) + .12s)}
  .ny-burst::after{content:"";position:absolute;left:-28px;top:-28px;width:60px;height:60px;border:3px solid var(--spark-color,#d7c58a);border-radius:50%;opacity:0;animation:ny-burst-ring 1.35s ease-out both;animation-delay:var(--delay)}
  .ny-leaf{position:absolute;top:-30px;width:12px;height:22px;border-radius:100% 0;background:#8fb67f;pointer-events:none;animation:ny-fall linear both}
  .ny p{font-size:clamp(1rem,4vw,1.15rem);line-height:1.6;max-width:34ch}
  .ny-card{position:relative;width:100%;max-width:440px;padding:32px 22px;border-radius:20px;overflow:hidden;background:#d9e6d3 url("/images/background leaves varatect.jpg (1).jpeg") center/cover;color:#16241a;display:grid;gap:16px;justify-items:center;animation:ny-in .7s both;isolation:isolate}
  .ny-card::before{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(135deg,#d9e6d3f2,#d9e6d3da)}
  .ny-card b{letter-spacing:.14em;font-size:.95rem}
  .ny-card h2{font-size:clamp(1.8rem,7.5vw,2.7rem)}
  .ny-card em{color:#44683a}
  .ny-skip{position:absolute;z-index:2;top:14px;right:14px;min-width:44px;min-height:44px;padding:0 18px;border-radius:99px;border:1px solid #d9e6d344;background:#0f1a12;color:#d9e6d3;font:inherit;cursor:pointer}
  .ny-bar{position:absolute;bottom:0;left:0;height:4px;width:100%;background:#bcd6ae;transform-origin:left;animation:ny-bar linear both}
  @keyframes ny-in{from{opacity:0;transform:translateY(24px) scale(.94)}}
  @keyframes ny-drop{from{opacity:0;transform:translateY(-70px) rotate(-12deg)}}
  @keyframes ny-fall{to{transform:translate(40px,620px) rotate(420deg);opacity:0}}
  @keyframes ny-burst-launch{0%{opacity:0;transform:scale(.2)}18%{opacity:1}100%{opacity:0;transform:scale(1)}}
  @keyframes ny-spark-fly{0%{opacity:0;transform:translate(0,0) scale(.4)}12%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.1)}}
  @keyframes ny-burst-ring{0%{opacity:.8;transform:scale(.2)}100%{opacity:0;transform:scale(3)}}
  @keyframes ny-bar{from{transform:scaleX(0)}}
  @media (prefers-reduced-motion:reduce){.ny,.ny *:not(.ny-bar){animation:none!important}.ny-leaf,.ny-sky{display:none}}`;

  function start() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);

    const leaves = Array.from({ length: 26 }, () =>
      `<i class="ny-leaf" aria-hidden="true" style="left:${Math.random() * 100}%;animation-duration:${2 + Math.random() * 1.5}s;animation-delay:${Math.random()}s"></i>`).join('');
    const burstPositions = [
      ['18%', '24%', '0s', '#d7c58a'],
      ['82%', '22%', '.18s', '#bcd6ae'],
      ['28%', '68%', '.38s', '#bcd6ae'],
      ['72%', '66%', '.48s', '#d7c58a'],
    ];
    const sky = burstPositions.map(([x, y, delay, color]) => {
      const sparks = Array.from({ length: 18 }, (_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const distance = 72 + (index % 3) * 22;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        return `<i class="ny-spark" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--delay:${delay};--spark-color:${color}" aria-hidden="true"></i>`;
      }).join('');
      return `<span class="ny-burst" style="--x:${x};--y:${y};--delay:${delay}" aria-hidden="true">${sparks}</span>`;
    }).join('');
    const year = [...'2027'].map((d, i) => `<span style="--i:${i}">${d}</span>`).join('');

    const box = document.createElement('dialog');
    box.className = 'ny';
    box.setAttribute('aria-label', 'Happy New Year 2027');
    box.innerHTML = `
      <button class="ny-skip" type="button">Skip</button>
      <div class="ny-step">
        ${leaves}
        <div class="ny-sky" aria-hidden="true">${sky}</div>
        <h2>Happy New Year</h2>
        <div class="ny-year" role="img" aria-label="2027">${year}</div>
      </div>
      <div class="ny-bar" style="animation-duration:${CONFIG.greetingMs}ms"></div>`;
    document.body.append(box);

    const oldOverflow = document.documentElement.style.overflow;
    let timer;

    box.addEventListener('close', () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = oldOverflow;
      box.remove();
      style.remove();
    });
    box.querySelector('.ny-skip').onclick = () => box.close();

    box.showModal();
    document.documentElement.style.overflow = 'hidden';
    if (!preview) {
      try { sessionStorage.setItem(KEY, '1'); } catch {}
    }

    timer = setTimeout(() => box.close(), CONFIG.greetingMs);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(start, 5000));
  } else {
    setTimeout(start, 5000);
  }
})();
