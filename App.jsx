import { useEffect, useState } from "react";
import * as api from "./api.js";
import Sutun from "./Sutun.jsx";
import { SUTUNLAR } from "./sutunlar.js";

export default function App() {
  const [gorevler, setGorevler] = useState([]);
  const [baslik, setBaslik] = useState("");
  const [hata, setHata] = useState("");

  // İşlemi yapar, ardından listeyi sunucudan yeniler
  async function calistir(islem) {
    try {
      await islem?.();
      setGorevler(await api.listele());
      setHata("");
      return true;
    } catch (e) {
      console.error(e);
      setHata("İşlem yapılamadı. Sunucunun çalıştığından emin ol.");
      return false;
    }
  }

  useEffect(() => {
    calistir();
  }, []);

  async function gonder(olay) {
    olay.preventDefault();
    if (!baslik.trim()) return;
    if (await calistir(() => api.ekle(baslik))) setBaslik("");
  }

  return (
    <main>
      <h1>Görev Panosu</h1>

      <form onSubmit={gonder}>
        <input
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          placeholder="Yeni görev..."
          aria-label="Yeni görev"
          maxLength={120}
        />
        <button type="submit">Ekle</button>
      </form>

      {hata && <p className="hata" role="alert">{hata}</p>}

      <div className="pano">
        {SUTUNLAR.map((sutun) => (
          <Sutun
            key={sutun.durum}
            sutun={sutun}
            gorevler={gorevler.filter((g) => g.durum === sutun.durum)}
            tasi={(id, durum) => calistir(() => api.tasi(id, durum))}
            sil={(id) => calistir(() => api.sil(id))}
          />
        ))}
      </div>
    </main>
  );
}
