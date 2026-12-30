import { SUTUNLAR } from "./sutunlar.js";

const TUR = "text/gorev-id";

export default function Sutun({ sutun, gorevler, tasi, sil }) {
  function birak(olay) {
    olay.preventDefault();
    const id = olay.dataTransfer.getData(TUR);
    if (id) tasi(id, sutun.durum);
  }

  return (
    <section onDragOver={(e) => e.preventDefault()} onDrop={birak}>
      <h2>{sutun.ad} ({gorevler.length})</h2>

      {gorevler.map((gorev) => (
        <article
          key={gorev.id}
          draggable
          onDragStart={(e) => e.dataTransfer.setData(TUR, gorev.id)}
        >
          <p>{gorev.baslik}</p>
          <div className="islemler">
            {/* Dokunmatik ekran ve klavye için alternatif taşıma */}
            <select
              value={gorev.durum}
              onChange={(e) => tasi(gorev.id, e.target.value)}
              aria-label="Durum"
            >
              {SUTUNLAR.map((s) => (
                <option key={s.durum} value={s.durum}>{s.ad}</option>
              ))}
            </select>
            <button className="sil" onClick={() => sil(gorev.id)}>Sil</button>
          </div>
        </article>
      ))}
    </section>
  );
}
