// Sunucu ile haberleşen fonksiyonlar
async function istek(yol = "", method = "GET", veri) {
  const yanit = await fetch("/api/gorevler" + yol, {
    method,
    headers: { "Content-Type": "application/json" },
    body: veri ? JSON.stringify(veri) : undefined,
  });
  if (!yanit.ok) throw new Error("Sunucu hatası: " + yanit.status);
  return yanit.status === 204 ? null : yanit.json();
}

export const listele = () => istek();
export const ekle = (baslik) => istek("", "POST", { baslik });
export const tasi = (id, durum) => istek("/" + id, "PATCH", { durum });
export const sil = (id) => istek("/" + id, "DELETE");
