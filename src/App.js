import { useState, useEffect } from "react";
import "./App.css";
import { guardarFoto, obtenerFoto } from "./db";
const mesesIniciales = Array.from({ length: 9 }, (_, i) => ({
  mes: i + 1,
  foto: null,
  pensamiento: "",
  antojos: "",
  miedos: ""
}));


const mensajesMeses = {
  1: "🌱 Tu bebé apenas comienza a formarse.",
  2: "💓 Su corazón ya late fuerte.",
  3: "🍒 Tu bebé mide como una ciruela.",
  4: "🦴 Sus huesitos comienzan a fortalecerse.",
  5: "👂 Ya puede escuchar tu voz.",
  6: "🤸 Siente tus movimientos y los disfruta.",
  7: "👀 Abre sus ojitos por primera vez.",
  8: "🌙 Duerme y sueña dentro de ti.",
  9: "🌟 Está listo para conocer el mundo."
};

function App() {
  const [nombreBebe, setNombreBebe] = useState("");
  const [seccion, setSeccion] = useState("album");
  const [meses, setMeses] = useState(mesesIniciales);
  const [mesActual, setMesActual] = useState(1);
  const [documentos, setDocumentos] = useState({
    carnet: null,
    acta: null,
    cartilla: null
  });

  // Cargar nombre del bebé
useEffect(() => {
  const nombre = localStorage.getItem("nombreBebe");
  if (nombre) setNombreBebe(nombre);
}, []);

// Guardar nombre del bebé
useEffect(() => {
  localStorage.setItem("nombreBebe", nombreBebe);
}, [nombreBebe]);

  useEffect(() => {
  meses.forEach((m) => {
    obtenerFoto(m.mes).then((foto) => {
      if (foto) {
        setMeses((prev) =>
          prev.map((item) =>
            item.mes === m.mes ? { ...item, foto } : item
          )
        );
      }
    });
  });
}, []);

// Cargar datos al abrir la app
useEffect(() => {
  const datosGuardados = localStorage.getItem("meses");
  if (datosGuardados) {
    setMeses(JSON.parse(datosGuardados));
  }
}, []);

// Guardar cada vez que cambia algo
useEffect(() => {
  localStorage.setItem("meses", JSON.stringify(meses));
}, [meses]);

  return (
      <div className="app">
    
      <nav>
        <header className="header-app">
  <h1 className="titulo-app">
    🌸 Mi Álbum de Embarazo
    {nombreBebe && <span> — Bebé {nombreBebe}</span>}
  </h1>
  <input
    className="input-nombre"
    type="text"
    placeholder="✏️ Escribe el nombre del bebé..."
    value={nombreBebe}
    onChange={(e) => setNombreBebe(e.target.value)}
  />
</header>
        <button onClick={() => setSeccion("album")}>📸 Álbum</button>
        <button onClick={() => setSeccion("documentos")}>📄 Documentos</button>
      </nav>

      {seccion === "album" && (
  <div>
    <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
     <button className="btn-nav" onClick={() => {
  if (mesActual > 1) setMesActual(mesActual - 1);
}}>⬅️</button>

<span className="mes-contador">Mes {mesActual} de 9</span>

<button className="btn-nav" onClick={() => {
  if (mesActual < 9) setMesActual(mesActual + 1);
}}>➡️</button>
    </div>

    {meses
  .filter((m) => m.mes === mesActual)
  .map((m) => (
    <div key={m.mes} className="tarjeta-mes">

      <div className="tarjeta-izquierda">
        <h2>Mes {m.mes}</h2>

        <input
  className="input-foto"
  type="file"
  onChange={(e) => {
  const archivo = e.target.files[0];
  const reader = new FileReader();
  reader.readAsDataURL(archivo);
  reader.onload = (evento) => {
    const base64 = evento.target.result;
    guardarFoto(m.mes, base64);
    const nuevosMeses = meses.map((item) =>
      item.mes === m.mes
        ? { ...item, foto: base64 }
        : item
    );
    setMeses(nuevosMeses);
  };
}}
/>

        {m.foto && (
  <img
    className="foto-panza"
    src={m.foto}
    alt={`Mes ${m.mes}`}
  />
)}
</div>

      <div className="tarjeta-derecha">

        <p className="mensaje-tierno">{mensajesMeses[m.mes]}</p>

        <textarea
          placeholder="💭 ¿Qué pensabas este mes?"
          value={m.pensamiento}
          onChange={(e) => {
            const nuevosMeses = meses.map((item) =>
              item.mes === m.mes
                ? { ...item, pensamiento: e.target.value }
                : item
            );

            setMeses(nuevosMeses);
          }}
        />

        <input
          type="text"
          placeholder="🍕 Antojos"
          value={m.antojos}
          onChange={(e) => {
            const nuevosMeses = meses.map((item) =>
              item.mes === m.mes
                ? { ...item, antojos: e.target.value }
                : item
            );

            setMeses(nuevosMeses);
          }}
        />

        <input
          type="text"
          placeholder="😨 Miedos"
          value={m.miedos}
          onChange={(e) => {
            const nuevosMeses = meses.map((item) =>
              item.mes === m.mes
                ? { ...item, miedos: e.target.value }
                : item
            );

            setMeses(nuevosMeses);
          }}
        />

      </div>

    </div>
))}
  </div>
)}


      {seccion === "documentos" && (
  <div className="documentos-seccion">
    <h2 className="documentos-titulo">📋 Documentos del bebé</h2>
    {["carnet", "acta", "cartilla"].map((doc) => (
      <div key={doc} className="documento-card">
        <h3>
          {doc === "carnet" && "🏥 Carnet médico"}
          {doc === "acta" && "📜 Acta de nacimiento"}
          {doc === "cartilla" && "💉 Cartilla de vacunación"}
        </h3>

        <input
          type="file"
          accept=".pdf,image/*"
          onChange={(e) => {
            setDocumentos({ ...documentos, [doc]: e.target.files[0] });
          }}
        />

        {documentos[doc] && (
          <p>✅ Archivo cargado: <strong>{documentos[doc].name}</strong></p>
        )}
      </div>
    ))}
  </div>
)}
    </div>
  );
}

export default App;
