/* 首页轮播（复用实训7的 setInterval 定时器技术）。
   图片使用实训7的春夏秋冬四张照片（images/slide1-4.jpg）。 */
const slides = [
  { img: 'images/slide1.jpg', text: '春 · 校园新绿' },
  { img: 'images/slide2.jpg', text: '夏 · 海边晴空' },
  { img: 'images/slide3.jpg', text: '秋 · 山林尽染' },
  { img: 'images/slide4.jpg', text: '冬 · 雪落无声' }
];
const box = document.getElementById('slideshow');
const cap = document.getElementById('caption');
let i = 0, timer = null;
function next() {
  box.style.backgroundImage = 'url("' + slides[i].img + '")';
  cap.textContent = slides[i].text;
  i = (i + 1) % slides.length;
}
function start() { timer = setInterval(next, 3000); }
next(); start();
/* 鼠标悬停暂停、移出继续（与实训7一致） */
box.addEventListener('mouseover', () => { clearInterval(timer); timer = null; });
box.addEventListener('mouseout', () => { if (!timer) start(); });
