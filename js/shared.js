// shared.js
function checkAuth(){
  if(!sessionStorage.getItem('auth')) window.location.href='index.html';
}
function getRole(){ return sessionStorage.getItem('role')||'site'; }
function logout(){ sessionStorage.clear(); window.location.href='index.html'; }

function toggleTheme(){
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark')?'dark':'light');
}
function applyTheme(){
  if(localStorage.getItem('theme')==='dark') document.body.classList.add('dark');
}

function showNotif(msg, duration=2800){
  let n=document.getElementById('globalNotif');
  if(!n){ n=document.createElement('div'); n.id='globalNotif'; n.className='notif'; document.body.appendChild(n); }
  n.textContent=msg; n.classList.add('show');
  setTimeout(()=>n.classList.remove('show'), duration);
}

function spawnPetals(container, count=20){
  const colors=['#f9bfcf','#e8a0b0','#fce4ec','#f8bbd9','#ffd6e0'];
  for(let i=0;i<count;i++){
    const p=document.createElement('div'); p.className='petal';
    const size=6+Math.random()*14;
    p.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${6+Math.random()*12}s;animation-delay:${-Math.random()*20}s;`;
    container.appendChild(p);
  }
}

function navHtml(active){
  return `
  <nav>
    <a href="home.html" class="nav-logo">M &amp; C</a>
    <div class="nav-links">
      <a href="home.html" ${active==='home'?'class="active"':''}>Home</a>
      <a href="gallery.html" ${active==='gallery'?'class="active"':''}>Gallery</a>
      <a href="letters.html" ${active==='letters'?'class="active"':''}>Letters</a>
      <a href="timeline.html" ${active==='timeline'?'class="active"':''}>Timeline</a>
      <a href="music.html" ${active==='music'?'class="active"':''}>Music</a>
      <a href="games.html" ${active==='games'?'class="active"':''}>Fun</a>
      <a href="wishes.html" ${active==='wishes'?'class="active"':''}>Wishes</a>
    </div>
    <div class="nav-right">
      <button class="theme-btn" onclick="toggleTheme()">Dark / Light</button>
      <button class="logout-btn" onclick="logout()">Exit</button>
    </div>
  </nav>`;
}
