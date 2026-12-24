const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('visible', open);
}
menu.hidden = false;
document.documentElement.classList.add('js');
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('visible');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({preventScroll:true});
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) setMenu(false);
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    setMenu(false);
    menu.focus();
  }
});
function updateNav() {
  const current = ['#meeting', '#join', '#faq'].includes(location.hash) ? location.hash : '#about';
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', link.hash === current);
  }
}
window.addEventListener('hashchange', updateNav);
updateNav();

const topic = document.getElementById('topic');
const change = document.getElementById('change');
const questions = [
  topic.textContent,
  '上一次你改变主意，是因为听到了怎样的一句话？',
  '如果能带朋友在上海散步一小时，你会从哪里出发？',
  '讲一次你把事情搞砸了，后来却很庆幸的经历。',
  '如果要为一件日常小事颁奖，你会把奖颁给谁？',
  '最近有什么事，让你觉得自己又做了一回初学者？'
];
let index = 0;
change.hidden = false;
change.addEventListener('click', () => {
  index = (index + 1) % questions.length;
  topic.textContent = questions[index];
});
