import test from "node:test";
import assert from "node:assert/strict";
import { toplam, indirimli } from "./Sepet.js";

test("sepet toplamını hesaplar", () => {
  assert.equal(toplam([{ fiyat: 10, adet: 2 }, { fiyat: 5, adet: 1 }]), 25);
});

test("yüzde indirim uygular", () => {
  assert.equal(indirimli(200, 10), 180);
});