
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav){
    toggle.addEventListener('click', function(){
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Render schedule from JSON (optional enhancement)
  fetch('schedule.json')
    .then(r=>r.ok?r.json():[])
    .then(data => {
      const grid = document.getElementById('schedule-grid');
      if(!grid || !Array.isArray(data) || !data.length) {
        grid && (grid.innerHTML = '<div class="row header"><div>Day</div><div>10:00</div><div>11:00</div><div>12:00</div></div>'+
                                   '<div class="row"><div>Mon</div><div>News</div><div>Talk</div><div>Music</div></div>');
        return;
      }
      const hours = data[0].slots.map(s=>s.time);
      let html = '<div class="row header"><div>Day</div>' + hours.map(h=>`<div>${h}</div>`).join('') + '</div>';
      for(const day of data){
        html += '<div class="row"><div>'+day.day+'</div>' + day.slots.map(s=>`<div>${s.show||''}</div>`).join('') + '</div>';
      }
      grid.innerHTML = html;
    }).catch(()=>{});
})();
