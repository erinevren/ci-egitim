import test from "node:test";
import assert from "node:assert/strict";
import { toplam } from "./sepet.js";

test("sepet toplamını hesaplar", () => {
  assert.equal(toplam([{ fiyat: 10, adet: 2 }, { fiyat: 5, adet: 1 }]), 25);
});