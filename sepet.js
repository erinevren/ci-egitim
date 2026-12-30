export function toplam(urunler) {
    return urunler.reduce((t,u)=> t+ u.fiyat * u.adet, 0);
}
export function indirimli(tutar, yuzde) {
  return tutar - (tutar * yuzde) / 100;
}