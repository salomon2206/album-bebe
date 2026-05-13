const DB_NOMBRE = "albumBebe";
const DB_VERSION = 1;
const ALMACEN = "fotos";

export function abrirDB() {
  return new Promise((resolve, reject) => {
    const solicitud = indexedDB.open(DB_NOMBRE, DB_VERSION);

    solicitud.onupgradeneeded = (e) => {
      const db = e.target.result;
      db.createObjectStore(ALMACEN, { keyPath: "mes" });
    };

    solicitud.onsuccess = (e) => resolve(e.target.result);
    solicitud.onerror = (e) => reject(e.target.error);
  });
}

export function guardarFoto(mes, foto) {
  return abrirDB().then((db) => {
    const tx = db.transaction(ALMACEN, "readwrite");
    tx.objectStore(ALMACEN).put({ mes, foto });
  });
}

export function obtenerFoto(mes) {
  return abrirDB().then((db) => {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ALMACEN, "readonly");
      const solicitud = tx.objectStore(ALMACEN).get(mes);
      solicitud.onsuccess = (e) => resolve(e.target.result?.foto);
      solicitud.onerror = (e) => reject(e.target.error);
    });
  });
}