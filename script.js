// 汉堡菜单
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click',()=>{
    navMenu.classList.toggle('active');
})

// 暗黑模式
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
})

// 滚动渐入动画
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(item=>{
        if(item.isIntersecting){
            item.target.classList.add('active');
            //技能进度条
            const bars = item.target.querySelectorAll('.skill-progress');
            bars.forEach(bar=>{
                const val = bar.dataset.val;
                bar.style.width = val + '%';
            })
        }
    })
},{threshold:0.2})
fadeEls.forEach(el=>observer.observe(el));

//回到顶部
const backTop = document.getElementById('backTop');
window.addEventListener('scroll',()=>{
    if(window.scrollY>400){
        backTop.classList.add('show');
    }else{
        backTop.classList.remove('show');
    }
})
backTop.onclick = ()=> window.scrollTo({top:0,behavior:'smooth'});

//表单提交
const form = document.getElementById('form');
form.addEventListener('submit',e=>{
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('msg').value;
    alert(`留言成功！\n姓名：${name}\n邮箱：${email}\n留言：${msg}`);
    form.reset();
})

//粒子效果
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w,h,particles=[];
function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize',resize);
class Particle{
    constructor(){
        this.x = Math.random()*w;
        this.y = Math.random()*h;
        this.r = Math.random()*2+1;
        this.sx = (Math.random()-0.5)*0.6;
        this.sy = (Math.random()-0.5)*0.6;
    }
    draw(){
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
        ctx.fillStyle="rgba(255,255,255,0.6)";
        ctx.fill();
    }
    update(){
        this.x += this.sx;
        this.y += this.sy;
        if(this.x<0||this.x>w) this.sx *= -1;
        if(this.y<0||this.y>h) this.sy *= -1;
    }
}
for(let i=0;i<80;i++) particles.push(new Particle());
function loop(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p=>{
        p.update();
        p.draw();
    })
    requestAnimationFrame(loop);
}
loop();
