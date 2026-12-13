(() => {
 const page=location.pathname.split('/').pop()||'index.html';
 for(const a of document.querySelectorAll('.nav a')) {if(a.getAttribute('href')===page) {a.classList.add('active');a.setAttribute('aria-current','page')}}
 const states={A:['情動（A）','対象に親しみ、安心、不安などの情動的な意味が生じている状態。'],C:['認知（C）','対象を理解・解釈・評価・判断するものとして捉える状態。'],S:['社会（S）','対象を他者との関係、役割、責任、規範の中に位置づける状態。'],AC:['情動 × 認知（AC）','感情的な意味づけと、対象への理解や評価が重なっている状態。'],AS:['情動 × 社会（AS）','情動的な関わりと、役割・関係による位置づけが重なる状態。'],CS:['認知 × 社会（CS）','対象への理解・判断と、社会的な役割や責任の位置づけが重なる状態。'],ACS:['情動 × 認知 × 社会（ACS）','情動・認知・社会という三つの状態領域が同時に成立している状態。']};
 const controls=document.querySelectorAll('[data-state]');
 function setState(id){if(!states[id])return;controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===id)));let title=document.getElementById('state-title'),desc=document.getElementById('state-desc');if(title&&desc){title.textContent=states[id][0];desc.textContent=states[id][1]}}
 controls.forEach(b=>b.addEventListener('click',()=>setState(b.dataset.state))); if(controls.length)setState('ACS');
})();
