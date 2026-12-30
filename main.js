import { toplam, indirimli } from "./sepet.js";

const tutar = toplam([{ fiyat: 100, adet: 2 }]);
document.querySelector("#sonuc").textContent =
  `Ödenecek: ${indirimli(tutar, 10)} TL`;
