/* Mavzu sahifasi. Matnlar har bir mavzuning savollar.js faylida (MAVZU). Hech qanday tashqi xizmatga murojaat qilinmaydi. */
{
const M = window.MAVZU, $ = s => document.querySelector(s);
const xavf = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const KALIT = 'darslik-ball-' + M.raqam;
let H = {};
try { H = JSON.parse(localStorage.getItem(KALIT)) || {}; } catch (e) {}
/* birin, mball, aball: birinçi urinişdagi natijalar, ball faqat şulardan hisoblanadi */
H = Object.assign({ test: {}, birin: {}, orni: 0, savol: {}, keys: {}, masala: {}, mball: {}, juft: 0, aball: {}, ism: '', urin: 1 }, H);
const saqla = () => { try { localStorage.setItem(KALIT, JSON.stringify(H)); } catch (e) {} };
const bilan = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const matn = b => (Array.isArray(b) ? b : [b]).map(x => typeof x === 'string' ? `<p>${xavf(x)}</p>`
  : `<div class="jad" tabindex="0"><table>${x.map((q, i) => '<tr>' + q.map(c => i ? `<td>${xavf(c)}</td>` : `<th>${xavf(c)}</th>`).join('') + '</tr>').join('')}</table></div>`).join('');
const togri = i => H.test[i] && bilan(H.test[i], M.test[i].kalit);

/* Ball: test 50, masala 40, atama 10. Savollar soni har xil mavzuda ham jami 100 çiqadi */
const VAZN = { test: 50, masala: 40, atama: 10 };
const HM = M.masala.map((x, i) => i).filter(i => M.masala[i].maydon.length);
const soni = o => Object.keys(o).length, yig = o => Object.values(o).reduce((a, b) => a + b, 0);
const vir = x => String(Math.round(x * 10) / 10).replace('.', ',');
function ball() {
  const b = { test: VAZN.test * yig(H.birin) / M.test.length, masala: VAZN.masala * yig(H.mball) / HM.length, atama: VAZN.atama * yig(H.aball) / M.atama.length };
  b.jami = b.test + b.masala + b.atama;
  b.tugadi = soni(H.birin) === M.test.length && soni(H.mball) === HM.length && soni(H.aball) === M.atama.length;
  return b;
}
function natija() {
  const b = ball();
  $('#hb').textContent = vir(b.jami);
  const qat = (nom, k, bor, jami, bir) => `<li><a href="#${{ test: 'test', masala: 'masalalar', atama: 'atamalar' }[k]}">${nom}</a><strong>${vir(b[k])} / ${VAZN[k]}</strong><div class="yol2"><i style="width:${100 * b[k] / VAZN[k]}%"></i></div><small>${bor < jami ? `${jami} ta ${bir}dan ${bor} tasi bajarildi` : `Barça ${jami} ta ${bir} bajarildi`}</small></li>`;
  $('#natija-ich').innerHTML = `<p class="izoh">${b.tugadi ? 'Barça topşiriqlar bajarildi. Bu yakuniy ball.' : 'Hamma test, masala va atama bajarilgaç, yakuniy ball çiqadi. Hozirça töplangan ball:'}</p>
<p class="katta"><b id="jami">${vir(b.jami)}</b> / 100${H.urin > 1 ? `<span>${H.urin}-uriniş</span>` : ''}</p>
<ul class="nat">${qat('Testlar', 'test', soni(H.birin), M.test.length, 'test')}${qat('Masalalar', 'masala', soni(H.mball), HM.length, 'masala')}${qat('Atamalar', 'atama', soni(H.aball), M.atama.length, 'atama')}</ul>
<p class="shart">Nazorat savollari va keyslarni baholaş öqituvçi tomonidan amalga oşiriladi.</p>
<div class="ism"><label for="ism">Ism va familiya</label><input id="ism" autocomplete="name" value="${xavf(H.ism)}"><small>Natijani öqituvçiga körsatiş uçun ismingizni yozib, ekran rasmini oling. Ism faqat şu qurilmada saqlanadi.</small></div>
<div class="qator"><button class="oddiy" id="qb">Hammasini boşidan boşlaş</button></div><div id="qs"></div>`;
  $('#ism').oninput = e => { H.ism = e.target.value; saqla(); };
  $('#qb').onclick = () => {
    $('#qs').innerHTML = '<p class="ogoh">Test, masala va atamalar natijasi öçadi va yangi uriniş boşlanadi.</p><div class="qator"><button class="asos" id="qh">Ha, boşidan boşlaş</button><button class="oddiy" id="qy">Yöq</button></div>';
    $('#qy').onclick = () => { $('#qs').innerHTML = ''; };
    $('#qh').onclick = () => { Object.assign(H, { test: {}, birin: {}, orni: 0, masala: {}, mball: {}, juft: 0, aball: {}, urin: H.urin + 1 }); saqla(); location.hash = '#test'; location.reload(); };
  };
}

/* Naqş: har bir bölak bitta test savoli */
function gul() {
  const n = M.test.length, q = (r, a) => [150 + r * Math.sin(a), 150 - r * Math.cos(a)].map(v => v.toFixed(1)).join(' ');
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = 2 * Math.PI * i / n, d = Math.PI / n;
    const rang = !H.test[i] ? '#1b5cb0' : togri(i) ? '#5fd6d3' : '#ff8f7d';
    s += `<path d="M${q(146, a)}L${q(112, a + d)}L${q(76, a)}L${q(112, a - d)}Z" fill="${rang}" stroke="#fff" stroke-width="${i === H.orni ? 4 : 1.5}"/>`;
  }
  const k = [0, 1].map(j => `<rect x="103" y="103" width="94" height="94" fill="#0a7f86" transform="rotate(${j * 45} 150 150)"/>`).join('');
  const t = M.test.filter((x, i) => togri(i)).length;
  $('#gul').innerHTML = s + k + `<text x="150" y="160" font-size="38">${t}/${n}</text><text x="150" y="182" font-size="15">töğri</text>`;
  $('#gul').setAttribute('aria-label', `${n} ta testdan ${t} tasi töğri`);
}

/* Test */
let belgi = [];
function test() {
  const n = M.test.length, el = $('#test-ich');
  gul();
  if (H.orni >= n) return yakun(el);
  const i = H.orni, t = M.test[i], j = H.test[i], mos = !!t.chap, kop = !mos && t.kalit.length > 1;
  el.innerHTML = `<div class="hol"><span>${i + 1}-savol, jami ${n} ta</span></div>${t.qism ? `<p class="qism">${xavf(t.qism)}</p>` : ''}<div class="savol" id="sv" tabindex="-1">${matn(t.savol)}</div>${kop && !j ? `<p class="izoh">${t.kalit.length} ta javobni tanlang</p>` : ''}<div class="jav">` +
    (mos ? t.chap.map((v, k) => {
      const h = 'abcd'[k], x = j && j.find(y => y[0] === h), ok = x && t.kalit.includes(x);
      return `<div class="mos ${x ? ok ? 'ok' : 'no' : ''}"><label for="c${h}">${xavf(v)}</label><select id="c${h}" ${j ? 'disabled' : ''}><option value="">Tanlang</option>${t.jav.map((w, m) => `<option value="${h}${m + 1}" ${x === h + (m + 1) ? 'selected' : ''}>${xavf(w)}</option>`).join('')}</select></div>`;
    }) : t.jav.map((v, k) => {
      const h = 'abcd'[k], ok = j && t.kalit.includes(h), no = j && !ok && j.includes(h);
      return `<button data-h="${h}" ${j ? 'disabled' : ''} class="${ok ? 'ok' : no ? 'no' : ''}" ${kop && !j ? 'aria-pressed="false"' : ''}><b>${h}</b><span>${xavf(v)}</span><i>${ok ? 'Töğri javob' : no ? 'Siz tanladingiz' : ''}</i></button>`;
    })).join('') + '</div><div id="fikr" aria-live="polite"></div><div class="qator" id="amal"></div>';
  belgi = [];
  if (j) {
    const y = togri(i);
    $('#fikr').innerHTML = `<div class="fikr ${y ? 'ok' : 'no'}"><strong>${y ? 'Töğri!' : 'Notöğri. Töğri javob: ' + (mos ? xavf(kalitMatn(t)) : t.kalit.join(', '))}</strong>${t.izoh ? `<span>Darslikdan</span>${xavf(t.izoh)}` : ''}</div>`;
  }
  $('#amal').innerHTML = ((kop || mos) && !j ? '<button class="asos" id="tek" disabled>Tekşiriş</button>' : '') +
    (j ? `<button class="asos" id="key">${M.test.some((x, k) => !H.test[k]) ? 'Keyingi savol' : 'Natijani köriş'}</button>` : '') +
    (i ? '<button class="oddiy" id="old">Oldingi savol</button>' : '');
  const yoz = x => { H.test[i] = x; if (!(i in H.birin)) H.birin[i] = togri(i) ? 1 : 0; saqla(); natija(); test(); $('#key').focus({ preventScroll: true }); $('#amal').scrollIntoView({ block: 'nearest' }); };
  el.querySelectorAll('.jav button').forEach(b => b.onclick = () => {
    if (!kop) return yoz([b.dataset.h]);
    const h = b.dataset.h;
    if (belgi.includes(h)) belgi = belgi.filter(x => x !== h); else if (belgi.length < t.kalit.length) belgi.push(h);
    el.querySelectorAll('.jav button').forEach(x => { const s = belgi.includes(x.dataset.h); x.classList.toggle('tan', s); x.setAttribute('aria-pressed', s); });
    $('#tek').disabled = belgi.length !== t.kalit.length;
  });
  const tn = [...el.querySelectorAll('select')], ol = () => tn.map(x => x.value).filter(Boolean);
  tn.forEach(x => x.onchange = () => { $('#tek').disabled = ol().length !== tn.length; });
  if ($('#tek')) $('#tek').onclick = () => yoz(mos ? ol() : belgi);
  const qol = M.test.map((x, k) => k).filter(k => !H.test[k]), kel = !qol.length ? n : qol.find(k => k > i) ?? qol[0];
  const yur = y => { H.orni = y; saqla(); test(); $('#test').scrollIntoView(); const s = $('#sv'); if (s) s.focus({ preventScroll: true }); };
  if ($('#key')) $('#key').onclick = () => yur(kel);
  if ($('#old')) $('#old').onclick = () => yur(i - 1);
}
const kalitMatn = t => t.kalit.map(h => t.chap ? t.chap['abcd'.indexOf(h[0])] + ': ' + t.jav[h[1] - 1] : h + ') ' + t.jav['abcd'.indexOf(h)]).join('; ');
function yakun(el) {
  const n = M.test.length, xato = M.test.map((t, i) => i).filter(i => !togri(i));
  el.innerHTML = `<h3>${n} ta savoldan ${n - xato.length} tasiga töğri javob berdingiz</h3><div class="qator">${xato.length ? '<button class="asos" id="xq">Xato savollarni qayta yeçiş</button>' : ''}<a class="oddiy tug" href="#natija">Umumiy natija</a></div>${xato.length ? '<p class="izoh">Qayta yeçiş maşq uçun, ball birinçi javobga köra qoladi.</p>' : ''}` +
    (xato.length ? '<div class="xato"><h3>Qayta köriladigan savollar</h3><ol>' + xato.map(i => `<li value="${i + 1}">${matn(M.test[i].savol)}<p><strong>Töğri javob:</strong> ${xavf(kalitMatn(M.test[i]))}</p></li>`).join('') + '</ol></div>' : '');
  if (xato.length) $('#xq').onclick = () => { xato.forEach(i => delete H.test[i]); H.orni = xato[0]; saqla(); test(); };
}

/* Atamalar: köpi bilan 4 tadan, bosqiçlarga teng bölinadi */
const aral = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function juft() {
  const el = $('#atama-ich'), n = M.atama.length, jami = Math.ceil(n / 4);
  if (H.juft >= jami) {
    el.innerHTML = `<h3>Barça ${M.atama.length} ta atama öz izohini topdi</h3><div class="qator"><button class="asos" id="jq">Qayta öynaş</button><a class="oddiy tug" href="#natija">Umumiy natija</a></div>`;
    $('#jq').onclick = () => { H.juft = 0; saqla(); juft(); };
    return;
  }
  const bol = M.atama.map((a, i) => [i, a[0], a[1]]).slice(Math.round(H.juft * n / jami), Math.round((H.juft + 1) * n / jami));
  let tan = null, top = 0;
  el.innerHTML = `<div class="hol"><span>${H.juft + 1}-bosqiç, jami ${jami} ta</span><span id="jh" aria-live="polite">Atamani tanlang</span></div><div class="juft"><div class="atam">` +
    aral(bol).map(a => `<button data-a="${a[0]}" aria-pressed="false">${xavf(a[1])}</button>`).join('') + '</div><div class="izo">' +
    aral(bol).map(a => `<button data-i="${a[0]}">${xavf(a[2])}</button>`).join('') + '</div></div><div class="qator" id="ja"></div>';
  const A = el.querySelectorAll('[data-a]');
  const tanla = b => { tan = b; A.forEach(x => { x.classList.toggle('tan', x === b); x.setAttribute('aria-pressed', x === b); }); };
  A.forEach(b => b.onclick = () => { if (!b.disabled) { tanla(b); $('#jh').textContent = 'Endi izohini tanlang'; } });
  el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    if (b.classList.contains('ok')) return;
    if (!tan) { $('#jh').textContent = 'Avval atamani tanlang'; return; }
    if (!(tan.dataset.a in H.aball)) { H.aball[tan.dataset.a] = b.dataset.i === tan.dataset.a ? 1 : 0; saqla(); natija(); }
    if (b.dataset.i !== tan.dataset.a) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 700); $('#jh').textContent = 'Mos kelmadi, yana urinib köring'; return; }
    b.classList.add('ok'); b.insertAdjacentHTML('afterbegin', `<small>${xavf(tan.textContent)}</small>`);
    tan.classList.add('ok'); tan.disabled = true; tanla(null); top++;
    $('#jh').textContent = 'Töğri!';
    if (top === bol.length) {
      $('#ja').innerHTML = `<button class="asos" id="jk">${H.juft + 1 < jami ? 'Keyingi bosqiç' : 'Yakunlaş'}</button>`;
      $('#jk').onclick = () => { H.juft++; saqla(); juft(); $('#atamalar').scrollIntoView(); };
      $('#jk').focus({ preventScroll: true }); $('#jk').scrollIntoView({ block: 'nearest' });
    }
  });
}

/* Nazorat savollari */
const bosh = (R, i) => R[i].qism && (!i || R[i - 1].qism !== R[i].qism) ? `<h3 class="qism">${xavf(R[i].qism)}</h3>` : '';
$('#savol-ich').innerHTML = M.savol.map((s, i) => `<li>${bosh(M.savol, i)}<label><input type="checkbox" id="s${i}" ${H.savol[i] ? 'checked' : ''}><span>${i + 1}. ${xavf(s.matn)}</span></label>${s.ost ? '<ul>' + s.ost.map(o => `<li>${xavf(o)}</li>`).join('') + '</ul>' : ''}</li>`).join('');
M.savol.forEach((s, i) => $('#s' + i).onchange = e => { H.savol[i] = e.target.checked; saqla(); });

/* Keys va masalalar */
const yecim = (x, id, sinov) => `<div class="qator">${sinov ? `<button class="asos" data-t="${id}">Tekşiriş</button>` : ''}<button class="oddiy" data-y="${id}" aria-expanded="false">Yeçimni köriş</button></div><p class="ogoh" id="o-${id}" aria-live="polite" hidden></p><div class="yec" id="y-${id}" hidden><h3>Yeçim</h3>${matn(x.yecim).replace(/<p>Javob/g, '<p class="jv">Javob')}</div>`;
const sarlavha = (k, i, tur) => `${i + 1}${k.nom ? '. ' + xavf(k.nom) : '-' + tur}`;
$('#keys-ich').innerHTML = M.keys.map((k, i) => `${bosh(M.keys, i)}<details class="bir" ${i ? '' : 'open'}><summary><h3>${sarlavha(k, i, 'keys')}</h3></summary><div class="tana"><div class="shart">${matn(k.shart)}</div><div class="vaz">${(k.vazifa.length ? k.vazifa : ['Javobingiz']).map((v, j) => `<div><label for="k${i}-${j}">${xavf(v)}</label><textarea id="k${i}-${j}" placeholder="Javobingizni yozing">${xavf(H.keys[i + '-' + j] || '')}</textarea></div>`).join('')}</div>${yecim(k, 'k' + i)}</div></details>`).join('');
$('#masala-ich').innerHTML = M.masala.map((k, i) => `${bosh(M.masala, i)}<details class="bir" ${i ? '' : 'open'}><summary><h3>${sarlavha(k, i, 'masala')}</h3></summary><div class="tana"><div class="shart">${matn(k.shart)}</div>${k.vazifa.length ? `<ol class="vazr">${k.vazifa.map(v => `<li>${xavf(v)}</li>`).join('')}</ol>` : ''}${k.maydon.length ? `<div class="vaz">${k.maydon.map((v, j) => `<div><label for="m${i}-${j}">${xavf(v[0])}</label><div class="son"><input id="m${i}-${j}" inputmode="${v[1] < 0 ? 'text' : 'decimal'}" autocomplete="off" value="${xavf(H.masala[i + '-' + j] || '')}"><span>${xavf(v[2])}</span><em id="e${i}-${j}" aria-live="polite"></em></div></div>`).join('')}</div>` : '<p class="izoh yozma">Bu masalaning javobi yozma jadval. Uni daftarda bajaring, öqituvçi baholaydi.</p>'}${yecim(k, 'm' + i, k.maydon.length)}<p class="mb" id="b-m${i}"></p></div></details>`).join('');
const mbal = i => { if (i in H.mball) $('#b-m' + i).textContent = `Bu masala uçun ball: ${vir(H.mball[i] * VAZN.masala / HM.length)} / ${vir(VAZN.masala / HM.length)}`; };
HM.forEach(mbal);
document.querySelectorAll('#keys-ich textarea').forEach(t => t.oninput = () => { H.keys[t.id.slice(1)] = t.value; saqla(); });
document.querySelectorAll('#masala-ich input').forEach(t => t.oninput = () => { H.masala[t.id.slice(1)] = t.value; saqla(); t.className = ''; $('#e' + t.id.slice(1)).textContent = ''; });
document.querySelectorAll('[data-y]').forEach(b => b.onclick = () => {
  const id = b.dataset.y, i = +id.slice(1), y = $('#y-' + id), o = $('#o-' + id);
  if (id[0] === 'm' && HM.includes(i) && !(i in H.mball)) {
    if (o.hidden) { o.hidden = false; o.textContent = 'Hali tekşirmadingiz. Yeçim hozir oçilsa, bu masalaga ball berilmaydi.'; b.textContent = 'Baribir oçiş'; return; }
    H.mball[i] = 0; saqla(); natija(); mbal(i);
  }
  o.hidden = true;
  y.hidden = !y.hidden; b.setAttribute('aria-expanded', !y.hidden); b.textContent = y.hidden ? 'Yeçimni köriş' : 'Yeçimni yaşiriş'; });
/* Son turliça yozilişi mumkin: 1 200 000, 1.200.000, 18,75, -270 */
const sonlar = s => {
  s = s.replace(/[\s\u00a0%]/g, '').replace(/[−–]/g, '-');
  const a = [];
  if (/^-?\d+([.,]\d+)?$/.test(s)) a.push(+s.replace(',', '.'));
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) a.push(+s.replace(/[.,]/g, ''));
  if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(s)) a.push(+s.replace(/\./g, '').replace(',', '.'));
  return a;
};
document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
  const i = +b.dataset.t.slice(1), bor = i in H.mball;
  const N = M.masala[i].maydon.map((v, j) => { const q = $(`#m${i}-${j}`).value.trim(), x = sonlar(q); return !q ? 'Javobni kiriting' : !x.length ? 'Faqat son yozing' : x.some(y => Math.abs(y - v[1]) <= (v[3] || 0.005)); });
  const toliq = N.every(x => typeof x === 'boolean');
  if (!bor && toliq) { H.mball[i] = N.filter(x => x).length / N.length; saqla(); natija(); mbal(i); const o = $('#o-m' + i); if (!o.hidden) { o.hidden = true; $(`[data-y=m${i}]`).textContent = 'Yeçimni köriş'; } }
  N.forEach((x, j) => {
    const t = $(`#m${i}-${j}`), e = $(`#e${i}-${j}`), koz = bor || toliq;
    t.className = e.className = x === true && koz ? 'ok' : x === false && koz ? 'no' : '';
    e.textContent = typeof x === 'string' ? x : !koz ? '' : x ? 'Töğri' : 'Notöğri, qayta hisoblang';
  });
});

/* Bölimlar: QR kod töğridan-töğri kerakli bölimni oçişi mumkin (masalan, /1/#keyslar) */
const B = ['test', 'masalalar', 'atamalar', 'savollar', 'keyslar', 'natija'];
function bolim(sur) {
  const b = B.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'test';
  B.forEach(x => $('#' + x).hidden = x !== b);
  document.querySelectorAll('nav a').forEach(a => { const s = a.hash === '#' + b; s ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (s) a.parentNode.scrollLeft = a.offsetLeft - 60; });
  if (sur) $('#' + b).scrollIntoView();
}
addEventListener('hashchange', () => bolim(true));
test(); juft(); natija(); bolim(!!location.hash);
}
