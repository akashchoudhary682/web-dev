/* Modern Digital Clock - script.js
   Clean, modular, and well-commented.
*/
(function(){
  // Background images grouped by period. Edit these URLs as needed.
  const BACKGROUNDS = {
    morning: [
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80'
    ],
    afternoon: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80'
    ],
    evening: [
      'https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80'
    ],
    night: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80'
    ]
  };

  // Inline SVG icons for the different time periods
  const ICONS = {
    morning: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="12" fill="#FFD166"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M14.9 14.9l4.2 4.2M44.9 44.9l4.2 4.2M14.9 49.1l4.2-4.2M44.9 19.1l4.2-4.2" stroke="#FFD166" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    afternoon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="28" r="14" fill="#FFB703"/><path d="M6 54c10-10 38-18 52-12" stroke="#FFD166" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/></svg>`,
    evening: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44 40a12 12 0 11-24 0 12 12 0 1024 0z" fill="#FFB4A2"/><path d="M44 40c0-6.6-5.4-12-12-12" stroke="#FFB4A2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    night: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M48 36a16 16 0 11-28-16 12 12 0 1020 16z" fill="#8AB6FF"/><g opacity="0.9" fill="#E6EEF8"><circle cx="14" cy="18" r="1.8"/><circle cx="22" cy="10" r="1.6"/><circle cx="10" cy="26" r="1.2"/></g></svg>`
  };

  // Query DOM
  const timeEl = document.getElementById('time');
  const dateEl = document.getElementById('date');
  const iconEl = document.getElementById('time-icon');
  const bgLayers = document.querySelectorAll('.bg-layer');

  let activeLayer = 0;
  let currentPeriod = null;

  // Utility: pick first image for period (could be randomized)
  function pickImage(period){
    const arr = BACKGROUNDS[period] || [];
    return arr.length ? arr[0] : '';
  }

  function getPeriodForHour(h){
    // morning: 5 - 11, afternoon: 12 - 16, evening: 17 - 19, night: 20 - 4
    if(h >= 5 && h <= 11) return 'morning';
    if(h >= 12 && h <= 16) return 'afternoon';
    if(h >= 17 && h <= 19) return 'evening';
    return 'night';
  }

  // Crossfade background by toggling visible class between two layers
  function setBackground(period){
    if(!period) return;
    const next = activeLayer ^ 1;
    const url = pickImage(period);
    if(!url) return;
    bgLayers[next].style.backgroundImage = `url('${url}')`;
    // force a reflow for reliable transition
    // eslint-disable-next-line no-unused-expressions
    bgLayers[next].offsetHeight;
    bgLayers[next].classList.add('visible');
    bgLayers[activeLayer].classList.remove('visible');
    activeLayer = next;
    // update icon
    iconEl.innerHTML = ICONS[period] || '';
  }

  // Format time with leading zeros and AM/PM
  function formatTime(date){
    let h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; // 0 -> 12
    const hh = String(h).padStart(2,'0');
    const mm = String(m).padStart(2,'0');
    const ss = String(s).padStart(2,'0');
    return {time:`${hh}:${mm}:${ss} ${ampm}`, hh, mm, ss, ampm};
  }

  function formatDate(date){
    const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
    return date.toLocaleDateString(undefined, opts);
  }

  // Update time and optionally background when period changes
  function update(){
    const now = new Date();
    const t = formatTime(now);
    timeEl.textContent = t.time;
    dateEl.textContent = formatDate(now);

    const period = getPeriodForHour(now.getHours());
    if(period !== currentPeriod){
      currentPeriod = period;
      setBackground(period);
    }
  }

  function init(){
    // initialize layers with the same current image to avoid flash
    const now = new Date();
    currentPeriod = getPeriodForHour(now.getHours());
    const url = pickImage(currentPeriod);
    bgLayers.forEach((l)=> l.style.backgroundImage = `url('${url}')`);
    // show the active layer
    bgLayers[activeLayer].classList.add('visible');
    // set icon
    iconEl.innerHTML = ICONS[currentPeriod] || '';

    update();
    // update every second
    setInterval(update, 1000);
  }

  // Wait for DOM ready
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
