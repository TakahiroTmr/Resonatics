(() => {
  const states = {
  "A": [
    "情動（A）",
    "「あのベンチがなくなると思うと寂しい。」",
    "ベンチに結びついた感情が表れている。"
  ],
  "C": [
    "認知（C）",
    "「この位置だと、座った人の足が通路にはみ出しそうだ。」",
    "配置と通行のしやすさを検討している。"
  ],
  "S": [
    "社会（S）",
    "「あそこは、散歩仲間が私を待っていてくれる場所だ。」",
    "仲間との約束の中にベンチを位置づけている。"
  ],
  "AC": [
    "情動と認知（AC）",
    "「通路を広げるには移設が合理的だと思うけれど、寂しい。」",
    "配置への評価と、今の場所への愛着が重なる。"
  ],
  "AS": [
    "情動と社会（AS）",
    "「亡くなった祖父とよく待ち合わせた場所で、今も座るとほっとする。」",
    "祖父との関係に、安心感が結びついている。"
  ],
  "CS": [
    "認知と社会（CS）",
    "「散歩仲間との待ち合わせ場所だから、移すなら全員が歩いて来られる距離か確かめたい。」",
    "仲間との関係を踏まえて、候補地を評価している。"
  ],
  "ACS": [
    "情動・認知・社会（ACS）",
    "「仲間との思い出が詰まった場所を離れるのは寂しい。みんなで集まり続けられるよう、移設先までの坂の勾配を調べよう。」",
    "愛着、移設先の評価、仲間との関係が重なっている。"
  ]
};
  const controls = document.querySelectorAll('[data-state]');
  function show(id) {
    const [name, quote, explanation] = states[id];
    for (const button of controls) button.setAttribute('aria-pressed', String(button.dataset.state === id));
    document.getElementById('state-title').textContent = name;
    document.getElementById('state-desc').textContent = quote + "\n" + explanation;
  }
  for (const button of controls) button.addEventListener('click', () => show(button.dataset.state));
  if (controls.length) show('ACS');
})();
