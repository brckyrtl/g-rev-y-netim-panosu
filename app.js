import express from "express";
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const DURUMLAR = ["yapilacak", "suruyor", "bitti"];

function baslikGecerli(baslik) {
  return typeof baslik === "string"
    && baslik.trim().length > 0
    && baslik.trim().length <= 120;
}

export function createApp(dosya) {
  const app = express();
  app.use(express.json());

  // Görevler basit bir JSON dosyasında saklanır
  const oku = () =>
    existsSync(dosya) ? JSON.parse(readFileSync(dosya, "utf-8")) : [];
  const yaz = (gorevler) =>
    writeFileSync(dosya, JSON.stringify(gorevler, null, 2));

  app.get("/api/gorevler", (istek, yanit) => {
    yanit.json(oku());
  });

  app.post("/api/gorevler", (istek, yanit) => {
    const { baslik } = istek.body ?? {};
    if (!baslikGecerli(baslik)) {
      return yanit.status(400).json({ hata: "Başlık 1-120 karakter olmalı." });
    }
    const gorev = { id: randomUUID(), baslik: baslik.trim(), durum: "yapilacak" };
    yaz([...oku(), gorev]);
    yanit.status(201).json(gorev);
  });

  app.patch("/api/gorevler/:id", (istek, yanit) => {
    const { baslik, durum } = istek.body ?? {};
    if (baslik !== undefined && !baslikGecerli(baslik)) {
      return yanit.status(400).json({ hata: "Başlık 1-120 karakter olmalı." });
    }
    if (durum !== undefined && !DURUMLAR.includes(durum)) {
      return yanit.status(400).json({ hata: "Geçersiz durum." });
    }
    const gorevler = oku();
    const gorev = gorevler.find((g) => g.id === istek.params.id);
    if (!gorev) {
      return yanit.status(404).json({ hata: "Görev bulunamadı." });
    }
    if (baslik !== undefined) gorev.baslik = baslik.trim();
    if (durum !== undefined) gorev.durum = durum;
    yaz(gorevler);
    yanit.json(gorev);
  });

  app.delete("/api/gorevler/:id", (istek, yanit) => {
    const gorevler = oku();
    const kalan = gorevler.filter((g) => g.id !== istek.params.id);
    if (kalan.length === gorevler.length) {
      return yanit.status(404).json({ hata: "Görev bulunamadı." });
    }
    yaz(kalan);
    yanit.status(204).end();
  });

  return app;
}
