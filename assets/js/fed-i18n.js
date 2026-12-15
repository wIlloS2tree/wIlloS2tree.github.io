const labels = {
  'Federal Funds Rate Target Range':'연방기금금리 목표 범위',
  'Federal funds target range increases by 25 basis points':'연방기금금리 목표 범위가 25bp 상승',
  'Previous range':'종전 범위','New range':'새 범위','+25 bps':'+25bp',
  'Repurchase Agreement (Repo)':'환매조건부채권 매매(레포)',
  'Reverse Repurchase Agreement':'역환매조건부채권 매매',
  'Cash from Fed, securities to Fed':'연준에서 현금 지급, 연준에 증권 제공',
  'Cash to Fed, securities from Fed':'연준에 현금 지급, 연준에서 증권 제공',
  'Fed':'연준','Financial':'금융','Institution':'기관','Cash':'현금','Securities':'증권',
  'Liquidity Injection':'유동성 공급','Liquidity Absorption':'유동성 흡수',
  'Interactive Model — Interest Rate Control':'인터랙티브 모형 — 금리 조절',
  'Interactive interest rate corridor':'인터랙티브 금리 회랑',
  'Upper bound*':'상단 기준*','Lower bound*':'하단 기준*',
  'Repo — 4.25%':'레포 — 4.25%','Reverse Repo — 4.00%':'역레포 — 4.00%',
  'Hypothetical Market Rate':'가상 시장금리',
  'Federal Reserve press conference':'연방준비제도 기자회견',
  'HLS playback requires a compatible browser (such as Safari). Use the original video source link if playback is unavailable.':'HLS 재생에는 Safari와 같은 호환 브라우저가 필요합니다. 재생할 수 없다면 원본 동영상 링크를 이용해 주세요.',
};
export const fedMessage = (key, language) => language === 'ko' ? labels[key] || key : key;
export function localizeFed(root, language) {
  if (language !== 'ko') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const value = node.nodeValue.trim();
    if (labels[value]) node.nodeValue = node.nodeValue.replace(value, labels[value]);
  }
  root.querySelectorAll('[aria-label], [title]').forEach(element => {
    for (const name of ['aria-label','title']) {
      const value = element.getAttribute(name);
      if (labels[value]) element.setAttribute(name, labels[value]);
    }
  });
}
