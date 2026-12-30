// アプリとして入れたときの裏方。一度読んだファイルを端末に残し、電波がないときはそれで動かす。
// つながっているときは必ず新しいファイルを使う。古い物を先に出すと、更新の途中で新旧が混ざって壊れるため。
const NAME = 'member-color', STORE = NAME + '-1';
// 中身が変わらない外の部品(版の決まったライブラリと文字)。残してあれば、そのまま使う
const FIXED = /^https:\/\/(cdn\.jsdelivr\.net\/npm\/|unpkg\.com\/|cdnjs\.cloudflare\.com\/ajax\/libs\/|code\.jquery\.com\/|www\.gstatic\.com\/firebasejs\/|fonts\.gstatic\.com\/)/, OUTSIDE = /^https:\/\/fonts\.googleapis\.com\//;
const CORE = [
  './',
  'style.css',
  'script.js',
  'data/members.json',
  'images/auto/ange_aoi_sakamoto.webp',
  'images/auto/ange_hana_goto.webp',
  'images/auto/ange_hikari_yoshida.webp',
  'images/auto/ange_layla_ise.webp',
  'images/auto/ange_momoha_nagano.webp',
  'images/auto/ange_rin_hashisako.webp',
  'images/auto/ange_rin_kawana.webp',
  'images/auto/ange_shion_tamenaga.webp',
  'images/auto/ange_wakana_matsumoto.webp',
  'images/auto/ange_yuki_hirayama.webp',
  'images/auto/ange_yukiho_shimoitani.webp',
  'images/auto/beyo_hana_kojima.webp',
  'images/auto/beyo_honoka_kobayashi.webp',
  'images/auto/beyo_kokoro_maeda.webp',
  'images/auto/beyo_mano_otsubo.webp',
  'images/auto/beyo_minami_okamura.webp',
  'images/auto/beyo_miyo_hirai.webp',
  'images/auto/beyo_momohime_kiyono.webp',
  'images/auto/beyo_saya_eguchi.webp',
  'images/auto/beyo_shiori_nishida.webp',
  'images/auto/beyo_utano_satoyoshi.webp',
  'images/auto/beyo_yuna_sugiyama.webp',
  'images/auto/group_ange.webp',
  'images/auto/group_beyo.webp',
  'images/auto/group_juice.webp',
  'images/auto/group_morning.webp',
  'images/auto/group_ocha.webp',
  'images/auto/group_rosy.webp',
  'images/auto/group_tsubaki.webp',
  'images/auto/juice_akari_endo.webp',
  'images/auto/juice_ichika_arisawa.webp',
  'images/auto/juice_kisaki_ebata.webp',
  'images/auto/juice_mifu_kawashima.webp',
  'images/auto/juice_niina_hayashi.webp',
  'images/auto/juice_rei_inoue.webp',
  'images/auto/juice_riai_matsunaga.webp',
  'images/auto/juice_risa_irie.webp',
  'images/auto/juice_ruru_dambara.webp',
  'images/auto/juice_sakura_ishiyama.webp',
  'images/auto/juice_yume_kudou.webp',
  'images/auto/morning_ako_yumigeta.webp',
  'images/auto/morning_hanano_ishikawa.webp',
  'images/auto/morning_haruka_inoue.webp',
  'images/auto/morning_homare_okamura.webp',
  'images/auto/morning_mei_yamazaki.webp',
  'images/auto/morning_meisa_sugihara.webp',
  'images/auto/morning_miki_nonaka.webp',
  'images/auto/morning_miyu_yasuda.webp',
  'images/auto/morning_moa_suzuki.webp',
  'images/auto/morning_rio_sakurai.webp',
  'images/auto/ocha_kirara_yonemura.webp',
  'images/auto/ocha_madoka_saito.webp',
  'images/auto/ocha_miku_nishizaki.webp',
  'images/auto/ocha_momo_kitahara.webp',
  'images/auto/ocha_nanami_kubota.webp',
  'images/auto/ocha_natsume_nakayama.webp',
  'images/auto/ocha_roko_tsutsui.webp',
  'images/auto/ocha_ruli_hiromoto.webp',
  'images/auto/rosy_ayana_murakoshi.webp',
  'images/auto/rosy_hana_shimakawa.webp',
  'images/auto/rosy_hasumi_uemura.webp',
  'images/auto/rosy_hinoha_yoshida.webp',
  'images/auto/rosy_honoka_hashida.webp',
  'images/auto/rosy_karin_onoda.webp',
  'images/auto/rosy_rena_kamimura.webp',
  'images/auto/rosy_yulia_matsubara.webp',
  'images/auto/rosy_yume_soma.webp',
  'images/auto/tsubaki_ami_tanimoto.webp',
  'images/auto/tsubaki_fuka_doi.webp',
  'images/auto/tsubaki_itsuki_nishimura.webp',
  'images/auto/tsubaki_marine_fukuda.webp',
  'images/auto/tsubaki_mihane_ishii.webp',
  'images/auto/tsubaki_mizuho_ono.webp',
  'images/auto/tsubaki_runo_yofu.webp',
  'images/auto/tsubaki_saori_onoda.webp',
  'images/auto/tsubaki_yuu_murata.webp',
  'images/auto/tsubaki_yuumi_kasai.webp',
  'manifest.webmanifest',
  'images/app/192.png',
];

const keyOf = (href) => { const u = new URL(href, self.registration.scope); return u.origin === location.origin ? u.origin + u.pathname : u.href; }; // ?v= などが付いていても、同じファイル
const mark = (r) => r.headers.get('etag') || r.headers.get('last-modified');
async function keep(key, res) {
  const store = await caches.open(STORE), old = await store.match(key), now = mark(res);
  if (old && now && mark(old) === now) { await res.body?.cancel(); return; } // 変わっていなければ、書き直さない
  await store.put(key, res);
}
async function save(list) {
  for (const f of list) try { const r = await fetch(new URL(f, self.registration.scope)); if (r.status === 200) await keep(keyOf(r.url || f), r); } catch { /* 次に開いたときに、また試す */ }
}

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(save(CORE)); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(NAME + '-') && k !== STORE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const q = e.request, mine = q.url.startsWith(self.registration.scope), fixed = FIXED.test(q.url);
  if (q.method !== 'GET' || q.headers.has('range') || !(mine || fixed || OUTSIDE.test(q.url))) return;
  const key = keyOf(q.url);
  e.respondWith((async () => {
    const saved = async () => (await caches.open(STORE)).match(key);
    if (fixed) { const old = await saved(); if (old) return old; }
    let res;
    try { res = await fetch(q); } catch (err) {
      const old = await saved();
      if (old) return old;
      throw err;
    }
    if (res.status === 200 && (res.type === 'basic' || res.type === 'cors')) e.waitUntil(keep(key, res.clone()).catch(() => {})); // 端末の空きがなくても、遊ぶのには困らない
    return res;
  })());
});
