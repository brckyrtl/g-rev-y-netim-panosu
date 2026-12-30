import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "./app.js";

test("görev ekleme, taşıma ve silme", async () => {
  const klasor = mkdtempSync(join(tmpdir(), "pano-"));
  const sunucu = createApp(join(klasor, "test.json")).listen(0, "127.0.0.1");
  await new Promise((tamam) => sunucu.once("listening", tamam));
  const adres = `http://127.0.0.1:${sunucu.address().port}/api/gorevler`;
  const istek = (url, method, veri) =>
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(veri),
    });

  try {
    assert.equal((await istek(adres, "POST", { baslik: "  " })).status, 400);

    const eklenen = await istek(adres, "POST", { baslik: "Deneme" });
    assert.equal(eklenen.status, 201);
    const { id } = await eklenen.json();

    const tasinan = await istek(`${adres}/${id}`, "PATCH", { durum: "bitti" });
    assert.equal((await tasinan.json()).durum, "bitti");

    const hatali = await istek(`${adres}/${id}`, "PATCH", { durum: "yok" });
    assert.equal(hatali.status, 400);

    assert.equal((await istek(`${adres}/${id}`, "DELETE")).status, 204);
    assert.deepEqual(await (await fetch(adres)).json(), []);
  } finally {
    sunucu.close();
    rmSync(klasor, { recursive: true, force: true });
  }
});
