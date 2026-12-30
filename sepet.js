export function toplam(urunler) {
    return urunler.reduce((t,u)=> t+ u.fiyat * u.adet, 0);
}