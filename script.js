// قائمة الهاتف
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// نوافذ عرض الصور وتسجيل الدخول
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
function showImage(src, alt) {
  modalImage.src = src;
  modalImage.alt = alt || 'صورة من عالم نوري';
  imageModal.classList.add('open');
  imageModal.setAttribute('aria-hidden', 'false');
}
document.getElementById('openComic').addEventListener('click', () => showImage('assets/comic-nature.png', 'قصة إحساس الطبيعة'));
document.getElementById('readComic').addEventListener('click', () => showImage('assets/comic-nature.png', 'قصة إحساس الطبيعة'));
document.getElementById('openExpressions').addEventListener('click', () => showImage('assets/nory-expressions.png', 'تعبيرات نوري'));
document.getElementById('openCharacter').addEventListener('click', () => showImage('assets/nory-hero-character.png', 'شخصية نوري'));
const loginModal = document.getElementById('loginModal');
document.getElementById('openLogin').addEventListener('click', () => {
  loginModal.classList.add('open'); loginModal.setAttribute('aria-hidden', 'false');
});
document.querySelectorAll('[data-close="true"]').forEach(el => el.addEventListener('click', () => {
  [imageModal, loginModal].forEach(modal => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); });
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m => {m.classList.remove('open');m.setAttribute('aria-hidden','true');}); });

// تسجيل Google: يحتاج إنشاء مشروع Firebase وإضافة إعداداته قبل التفعيل.
document.getElementById('googleLogin').addEventListener('click', () => {
  document.getElementById('authNotice').textContent = 'هذه الواجهة جاهزة للتصميم، لكن تسجيل الدخول الفعلي لم يُفعّل بعد. يحتاج إعداد Firebase وربط نطاق الموقع.';
});

// نموذج التواصل يجهز رسالة في تطبيق البريد، ولا يخزن بيانات الزائر.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const subject = encodeURIComponent('رسالة جديدة إلى نوري من ' + name);
  const body = encodeURIComponent('الاسم: ' + name + '\nالبريد: ' + email + '\n\n' + message);
  window.location.href = `mailto:noryfriend@gmail.com?subject=${subject}&body=${body}`;
});

// لعبة جمع النجوم
const gameArea = document.getElementById('gameArea');
const targetStar = document.getElementById('targetStar');
const gameIntro = document.getElementById('gameIntro');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('timeLeft');
const gameMessage = document.getElementById('gameMessage');
let score = 0, seconds = 20, timer = null, active = false, moveTimer = null;
function placeStar() {
  const maxX = Math.max(0, gameArea.clientWidth - 65);
  const maxY = Math.max(0, gameArea.clientHeight - 65);
  targetStar.style.left = (Math.random() * maxX) + 'px';
  targetStar.style.top = (Math.random() * maxY) + 'px';
}
function endGame() {
  active = false; clearInterval(timer); clearInterval(moveTimer);
  targetStar.classList.remove('show'); gameIntro.style.display = 'flex';
  gameIntro.querySelector('strong').textContent = 'أحسنت! نتيجتك ' + score + ' نجمة';
  gameIntro.querySelector('span').textContent = score >= 15 ? 'أنت بطل جمع النجوم!' : 'جرّب مرة أخرى وحاول تحطيم رقمك.';
  gameIntro.querySelector('.big-star').textContent = '🏆';
  gameIntro.querySelector('button').textContent = 'العب مرة أخرى';
  gameMessage.textContent = 'انتهى التحدي — مجموعك ' + score;
}
function startGame() {
  clearInterval(timer); clearInterval(moveTimer);
  score = 0; seconds = 20; active = true;
  scoreEl.textContent = score; timeEl.textContent = seconds;
  gameMessage.textContent = 'اجمع أكبر عدد تستطيع!'; gameIntro.style.display = 'none';
  targetStar.classList.add('show'); placeStar();
  moveTimer = setInterval(placeStar, 1250);
  timer = setInterval(() => { seconds--; timeEl.textContent = seconds; if (seconds <= 0) endGame(); }, 1000);
}
targetStar.addEventListener('click', () => {
  if (!active) return;
  score++; scoreEl.textContent = score; placeStar();
  gameMessage.textContent = score >= 10 ? 'رائع! واصل يا بطل!' : 'نجمة جديدة!';
});
document.getElementById('startGame').addEventListener('click', startGame);
document.getElementById('resetGame').addEventListener('click', () => {
  clearInterval(timer); clearInterval(moveTimer); active = false; score = 0; seconds = 20;
  scoreEl.textContent = '0'; timeEl.textContent = '20'; targetStar.classList.remove('show');
  gameIntro.style.display = 'flex'; gameIntro.querySelector('strong').textContent = 'جاهز للتحدي؟';
  gameIntro.querySelector('span').textContent = 'ابدأ اللعب واجمع النجوم!';
  gameIntro.querySelector('.big-star').textContent = '★'; gameIntro.querySelector('button').textContent = 'ابدأ اللعبة';
  gameMessage.textContent = 'نوري يشجعك!';
});
document.getElementById('year').textContent = new Date().getFullYear();
