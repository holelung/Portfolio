{
// 이메일 복사
const $ = id => document.getElementById(id);
const copy = $('copy');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('mail').textContent); copy.textContent = '복사했습니다'; }
  catch { copy.textContent = '직접 선택해 복사해 주세요'; }
  setTimeout(() => { copy.textContent = '주소 복사'; }, 2000);
});

// 인쇄하거나 PDF로 저장할 때는 접힌 내용을 모두 편다
const all = document.querySelectorAll('details');
let shut = [];
addEventListener('beforeprint', () => { shut = [...all].filter(d => !d.open); shut.forEach(d => { d.open = true; }); });
addEventListener('afterprint', () => shut.forEach(d => { d.open = false; }));
}
