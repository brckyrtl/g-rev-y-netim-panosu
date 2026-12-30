import express from "express";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";

const dosya = fileURLToPath(new URL("./gorevler.json", import.meta.url));
const arayuz = fileURLToPath(new URL("./dist", import.meta.url));
const port = process.env.PORT || 3001;

const app = createApp(dosya);
app.use(express.static(arayuz)); // derlenmiş React arayüzü

app.listen(port, "0.0.0.0", (hata) => {
  if (hata) throw hata;
  console.log("Sunucu çalışıyor, port: " + port);
});
