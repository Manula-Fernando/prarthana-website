// Home page specific scripts: countdown + placeholder particle effect
(function(){
  // Countdown target (adjust date/time)
  const EVENT_DATE = new Date('2025-08-29T16:00:00'); // TODO: set real event date/time
  const container = document.getElementById('countdown');
  if(!container) return;

  function pad(n){ return n.toString().padStart(2,'0'); }
  function render(){
    const now = new Date();
    let diff = EVENT_DATE - now;
    if(diff < 0) diff = 0;
    const days = Math.floor(diff/86400000);
    const hours = Math.floor((diff%86400000)/3600000);
    const mins = Math.floor((diff%3600000)/60000);
    const secs = Math.floor((diff%60000)/1000);
    container.innerHTML = [
      {label:'Days',value:days},
      {label:'Hours',value:hours},
      {label:'Minutes',value:mins},
      {label:'Seconds',value:secs}
    ].map(seg=>`<div class="countdown-segment"><div class="countdown-number">${pad(seg.value)}</div><div class="countdown-label">${seg.label}</div></div>`).join('');
  }
  render();
  setInterval(render,1000);
})();
