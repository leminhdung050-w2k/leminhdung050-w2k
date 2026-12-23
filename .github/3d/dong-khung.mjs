// Đặt biểu đồ 3D vào khung cửa sổ giống hero.svg và đổi màu biểu đồ tròn theo bảng màu của trang.
// Dùng: node dong-khung.mjs <goc.svg> <ket-qua.svg>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const [input, output] = process.argv.slice(2);
const goc = readFileSync(input, 'utf8').trim();
if (!/^<svg [^>]*viewBox="0 0 1280 850"/.test(goc) || !goc.endsWith('</svg>')) {
  throw new Error('Biểu đồ gốc khác định dạng mong đợi, dừng để giữ ảnh cũ.');
}

const mau = ['#c60c30', '#9db4dd', '#f2f3f3', '#3f6fc4', '#6685bb', '#4d6285'];
let o = 0;
let lat = 0;
const bieuDo = goc
  .replace(/^<svg [^>]*>/, '<svg x="40" y="110" width="760" height="505" viewBox="0 0 1280 850">')
  .replace('"Ubuntu", "Helvetica", "Arial"', "'Segoe UI', Roboto, 'Helvetica Neue', Arial")
  .replace(/ fill="#[0-9a-f]{3,6}" class="stroke-bg"/gi, () => ` fill="${mau[o++ % 6]}" class="stroke-bg"`)
  .replace(/style="fill: [^;"]+;?" class="stroke-bg"/g, () => `style="fill: ${mau[lat++ % 6]}" class="stroke-bg"`);
if (o !== lat) throw new Error(`Chú thích (${o}) và biểu đồ tròn (${lat}) lệch nhau.`);

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 643" role="img" aria-label="Biểu đồ đóng góp 3D trong một năm qua" font-family="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif">
  <rect x=".5" y=".5" width="839" height="642" rx="12" fill="#00338d"/>
  <path d="M24 12h166v32H24z" fill="#c60c30"/>
  <text x="40" y="34" font-size="17" font-weight="600" fill="#f2f3f3">Contributions 3D</text>
  <path d="M0 44h840" stroke="#c60c30" stroke-width="2"/>
  <rect x="40" y="68" width="760" height="547" fill="#f2f3f3"/>
  <rect x="58" y="82" width="16" height="16" fill="#c60c30"/>
  <text x="84" y="96" font-size="18" fill="#00338d">Một năm viết mã của Ho47h4nh</text>
  <path d="M682 90h14M724 83h13v13h-13zM765 83l13 13m0-13l-13 13" fill="none" stroke="#00338d" stroke-width="1.5"/>
  ${bieuDo}
</svg>
`);
