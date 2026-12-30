import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";

const dosya = fileURLToPath(new URL("./gorevler.json", import.meta.url));

createApp(dosya).listen(3001, "127.0.0.1", (hata) => {
  if (hata) throw hata;
  console.log("Sunucu çalışıyor: http://127.0.0.1:3001");
});
