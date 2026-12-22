(() => {
  const states = {
  "A": [
    "情動（A）",
    "「この問題について、強い不安を感じる。」",
    "対象に感情が結びついている。"
  ],
  "C": [
    "認知（C）",
    "「問題が生じた経緯と原因を理解した。」",
    "問題の構造を捉えている。"
  ],
  "S": [
    "社会（S）",
    "「地域の一員として、この問題に関わる責任がある。」",
    "自らの社会的役割を意識している。"
  ],
  "AC": [
    "情動と認知（AC）",
    "「問題の背景を理解し、当事者の苦しみに心を動かされた。」",
    "問題への理解に共感が加わる。"
  ],
  "AS": [
    "情動と社会（AS）",
    "「当事者の苦しみに胸が痛み、仲間として支えたいと感じる。」",
    "共感と仲間としての役割が結びついている。"
  ],
  "CS": [
    "認知と社会（CS）",
    "「原因を分析し、自治会として取り組むべき課題を見いだした。」",
    "問題を分析し、組織の役割と関連付けている。"
  ],
  "ACS": [
    "情動・認知・社会（ACS）",
    "「問題の背景を理解し、当事者に共感するうちに、自分にも果たすべき役割があると感じた。」",
    "理解、共感、社会的役割の認識が重なる。"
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
