document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('spb-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Sending...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Sent!';b.style.background='#76ff03';b.style.color='#18102a';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color=''},3000)},1500)})}
    // Pop bubbles background
    const cv=document.getElementById('pop-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const colors=['rgba(224,64,251,','rgba(118,255,3,','rgba(0,229,255,','rgba(255,234,0,','rgba(255,109,0,'];
    const bubbles=[];function spawn(){bubbles.push({x:Math.random()*w,y:h+20,r:Math.random()*12+4,vy:-(Math.random()*1+.5),vx:(Math.random()-.5)*.5,c:colors[Math.floor(Math.random()*colors.length)],o:Math.random()*.15+.03,life:1})}
    for(let i=0;i<25;i++){const b={x:Math.random()*w,y:Math.random()*h,r:Math.random()*12+4,vy:-(Math.random()*1+.5),vx:(Math.random()-.5)*.5,c:colors[Math.floor(Math.random()*colors.length)],o:Math.random()*.15+.03,life:1};bubbles.push(b)}
    let fc=0;
    function dr(){ctx.clearRect(0,0,w,h);fc++;if(fc%30===0&&bubbles.length<40)spawn();
    for(let i=bubbles.length-1;i>=0;i--){const b=bubbles[i];b.y+=b.vy;b.x+=b.vx;
    if(b.y<-30){bubbles.splice(i,1);continue}
    const pulse=1+Math.sin(fc*.05+b.x)*.15;
    ctx.beginPath();ctx.arc(b.x,b.y,b.r*pulse,0,Math.PI*2);ctx.fillStyle=b.c+b.o+')';ctx.fill();
    ctx.beginPath();ctx.arc(b.x,b.y,b.r*pulse*1.8,0,Math.PI*2);ctx.fillStyle=b.c+(b.o*.25)+')';ctx.fill()}
    requestAnimationFrame(dr)}dr()}
});
