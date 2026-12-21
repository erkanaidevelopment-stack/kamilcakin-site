// Yazılardaki Arapça metni otomatik tanır: tümü Arapça olan paragraf sağdan sola ve ortalı,
// Türkçe cümle içindeki Arapça kelime ise yalnızca Arapça yazı tipiyle gösterilir.
const K = '[\\u0600-\\u06FF\\u0750-\\u077F\\uFB50-\\uFDFF\\uFE70-\\uFEFC]';
const AR = new RegExp(K);
const PARCA = new RegExp(`${K}+(?:[\\s\\u200c-\\u200f]+${K}+)*`, 'g');

export function arapcaIsaretle(html: string): string {
  return html
    .replace(/<p>([\s\S]*?)<\/p>/g, (tam, ic: string) => {
      const duz = ic.replace(/<[^>]*>|&[#\w]+;/g, '');
      return AR.test(duz) && !/\p{Script=Latin}/u.test(duz) ? `<p class="arapca" lang="ar" dir="rtl">${ic}</p>` : tam;
    })
    // Etiketlere ve zaten işaretlenmiş paragraflara dokunmadan satır içi Arapçayı sar
    .split(/(<p class="arapca"[\s\S]*?<\/p>|<[^>]*>)/)
    .map((p, i) => (i % 2 ? p : p.replace(PARCA, (m) => `<bdi class="arapca-ic" lang="ar" dir="rtl">${m}</bdi>`)))
    .join('');
}
