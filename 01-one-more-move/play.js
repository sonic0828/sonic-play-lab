const byId = id => document.getElementById(id);
const tabs = document.querySelectorAll('nav a');
function showTab() {
  const replay = location.hash === '#replay';
  byId('quiz').hidden = replay;
  byId('replay').hidden = !replay;
  tabs.forEach(a => a.removeAttribute('aria-current'));
  tabs[Number(replay)].setAttribute('aria-current','page');
  window.scrollTo(0,0);
}
tabs.forEach(a => a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  history.replaceState(null,'',a.hash);
  showTab();
});
window.addEventListener('hashchange',showTab);
window.addEventListener('load',showTab);
showTab();

function choices(id, onPick) {
  const buttons = Array.from(byId(id).children);
  buttons.forEach((button,i) => button.onclick = () => {
    buttons.forEach(b => b.setAttribute('aria-pressed',b === button));
    onPick(i);
  });
}
const picture = byId('picture');
const question = picture.alt;
choices('foods', i => {
  byId('dish').textContent = [
    'A 香菇拖到左上角，上一盘。看看青椒的烤架下面藏着什么。',
    'B 茄子往左一挪，上一盘。换成青椒，还能接着上烤虾。',
    'C，连上两盘！你先看到青椒，还是那三只虾？'
  ][i];
  picture.src = 'answer.webp';
  picture.alt = 'C 青椒拖到左下角的空位，预告条上的三只虾会接着装盘';
  byId('explain').hidden = false;
});
byId('reset').onclick = () => {
  picture.src = 'quiz.webp';
  picture.alt = question;
  byId('dish').textContent = '';
  byId('explain').hidden = true;
  byId('foods').querySelectorAll('button').forEach(b => b.removeAttribute('aria-pressed'));
  byId('foods').firstElementChild.focus({preventScroll:true});
  window.scrollTo(0,0);
};

// 匿名回放。每行依次为下次有效操作时间、结束时间、本次是否通关。
const runs = [
  [null,63.75,false],[32.75,99.5,true],[29.5,69,false],[30.25,109.75,true],
  [32.75,91.75,true],[null,63.75,false],[null,63.75,false],[30.25,85.5,false],
  [null,80.25,false],[null,63.75,false]
];
const label = i => i ? '走法 '+i : '原选择';
const outcome = won => won ? '通关' : '判负';
document.querySelector('tbody').innerHTML = runs.map(([next,end,won],i) =>
  '<tr class="'+(won?'win':'')+'"><td>'+label(i)+'</td><td>'+(next?next+' 秒':'—')+'</td><td>'+end+' 秒</td><td>'+outcome(won)+'</td></tr>'
).join('');
function card(i) {
  const [next,end,won] = runs[i];
  return label(i)+'<b>'+outcome(won)+'</b>'+(next?'等了 '+(next-20.75)+' 秒又能操作':'没有下一次操作')+'<br>总用时 '+end+' 秒';
}
choices('routes', i => {
  byId('result').hidden = false;
  byId('original').innerHTML = card(0);
  byId('alternative').innerHTML = card(i+1);
  byId('finding').textContent = i===1 ? '这条路最快能接着玩，后来却输了。换一条试试？' :
    '这次走通了！试试走法 2，看看更快能接着玩，最后会怎样。';
});
