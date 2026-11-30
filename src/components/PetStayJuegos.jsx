import { useState, useEffect } from 'react';
import './PetStayJuegos.css';

function leer(clave, defecto) {
  try {
    return JSON.parse(localStorage.getItem(clave)) ?? defecto;
  } catch {
    return defecto;
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // El juego sigue funcionando sin almacenamiento.
  }
}

// Juego de velocidad y precision.
function Pelotas() {
  const [tiempo, setTiempo] = useState(30);
  const [puntos, setPuntos] = useState(0);
  const [activo, setActivo] = useState(false);
  const [record, setRecord] = useState(() =>
    leer('petstay-record', 0)
  );
  const [pos, setPos] = useState({ x: 45, y: 45 });

  useEffect(() => {
    if (!activo) return;
    const reloj = setTimeout(() => {
      if (tiempo <= 1) {
        setTiempo(0);
        setActivo(false);
      } else {
        setTiempo(t => t - 1);
      }
    }, 1000);
    return () => clearTimeout(reloj);
  }, [activo, tiempo]);

  function iniciar() {
    setPuntos(0);
    setTiempo(30);
    setActivo(true);
  }

  function atrapar() {
    if (!activo) return;
    const total = puntos + 1;
    setPuntos(total);
    setPos({
      x: 8 + Math.random() * 74,
      y: 8 + Math.random() * 70
    });
    if (total > record) {
      setRecord(total);
      guardar('petstay-record', total);
    }
  }

  return (
    <div className="psj-panel">
      <h3>🎾 Atrapa las pelotas</h3>
      <p>¡Ayuda al perrito a recoger sus juguetes!</p>

      <div className="psj-marcador">
        <span>⏱️ {tiempo} s</span>
        <span>🎾 {puntos} puntos</span>
        <span>🏆 Récord: {record}</span>
      </div>

      <div className="psj-parque">
        <span className="psj-nube">☁️</span>
        <span className="psj-arbol">🌳</span>
        <span className="psj-perro">🐕</span>

        {activo ? (
          <button
            className="psj-pelota"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`
            }}
            onClick={atrapar}
            aria-label="Atrapar pelota"
          >🎾</button>
        ) : (
          <div className="psj-iniciar">
            <h3>{tiempo === 0
              ? `¡Conseguiste ${puntos} puntos!`
              : '¿Listo para jugar?'}</h3>
            <button onClick={iniciar}>
              {tiempo === 0 ? 'Jugar otra vez' : 'Comenzar'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Juego de memoria con seis parejas.
function barajar() {
  return ['🐶','🐱','🦴','🎾','🐾','🐕']
    .flatMap(emoji => [emoji, emoji])
    .map((emoji, id) => ({ emoji, id, orden: Math.random() }))
    .sort((a, b) => a.orden - b.orden);
}

function Memoria() {
  const [cartas, setCartas] = useState(barajar);
  const [abiertas, setAbiertas] = useState([]);
  const [parejas, setParejas] = useState([]);
  const [movimientos, setMovimientos] = useState(0);

  useEffect(() => {
    if (abiertas.length !== 2) return;

    const reloj = setTimeout(() => {
      const [a, b] = abiertas;
      if (cartas[a].emoji === cartas[b].emoji) {
        setParejas(prev => [...prev, a, b]);
      }
      setAbiertas([]);
    }, 700);

    return () => clearTimeout(reloj);
  }, [abiertas, cartas]);

  function voltear(i) {
    if (
      abiertas.length >= 2 ||
      abiertas.includes(i) ||
      parejas.includes(i)
    ) return;

    if (abiertas.length === 1) {
      setMovimientos(m => m + 1);
    }

    setAbiertas(prev => [...prev, i]);
  }

  function reiniciar() {
    setCartas(barajar());
    setAbiertas([]);
    setParejas([]);
    setMovimientos(0);
  }

  return (
    <div className="psj-panel">
      <h3>🧩 Memoria de patitas</h3>
      <p>Encuentra las seis parejas escondidas.</p>

      <div className="psj-marcador">
        <span>🐾 Parejas: {parejas.length / 2}/6</span>
        <span>Movimientos: {movimientos}</span>
      </div>

      <div className="psj-memoria">
        {cartas.map((c, i) => {
          const visible = abiertas.includes(i) ||
            parejas.includes(i);

          return (
            <button
              key={c.id}
              className={visible ? 'descubierta' : ''}
              onClick={() => voltear(i)}
              disabled={parejas.includes(i)}
              aria-label={visible
                ? c.emoji
                : `Carta ${i + 1}`}
            >
              {visible ? c.emoji : '🐾'}
            </button>
          );
        })}
      </div>

      {parejas.length === 12 && (
        <p className="psj-felicitacion">
          🎉 ¡Encontraste todas las parejas!
        </p>
      )}

      <button className="psj-boton" onClick={reiniciar}>
        Nueva partida
      </button>
    </div>
  );
}

// Mascota virtual con progreso local.
function MascotaVirtual() {
  const [nombre, setNombre] = useState(() =>
    leer('petstay-nombre', 'Canelo')
  );

  const [estado, setEstado] = useState(() =>
    leer('petstay-mascota', {
      felicidad: 70,
      alimento: 60,
      energia: 80,
      higiene: 70
    })
  );

  const [mensaje, setMensaje] = useState(
    '¡Hola! Estoy feliz de verte.'
  );

  useEffect(() => {
    guardar('petstay-mascota', estado);
    guardar('petstay-nombre', nombre);
  }, [estado, nombre]);

  function cuidar(accion) {
    const cambios = {
      comer: [10, 25, 5, -5],
      jugar: [25, -10, -15, -5],
      acariciar: [20, 0, 0, 0],
      dormir: [5, -5, 30, 0],
      banar: [5, 0, -5, 30]
    };

    const frases = {
      comer: '¡Ñam! Estaba delicioso.',
      jugar: '¡Qué divertido! Moviendo la colita.',
      acariciar: '¡Me encantan tus caricias!',
      dormir: 'Zzz... una siestica.',
      banar: '¡Estoy limpio y esponjoso!'
    };

    setEstado(prev => {
      const nuevo = { ...prev };
      Object.keys(nuevo).forEach((clave, i) => {
        nuevo[clave] = Math.max(
          0, Math.min(100, prev[clave] + cambios[accion][i])
        );
      });
      return nuevo;
    });

    setMensaje(frases[accion]);
  }

  return (
    <div className="psj-panel">
      <h3>🐶 Mi peludito virtual</h3>
      <p>Adopta un amiguito digital y cuídalo con amor.</p>

      <div className="psj-mascota">
        <label>
          Nombre de tu mascota
          <input
            value={nombre}
            maxLength={24}
            onChange={e => setNombre(e.target.value)}
          />
        </label>

        <div className="psj-habitacion">
          <span className="psj-avatar">🐶</span>
          <span className="psj-juguetes">🦴 🎾 🧸</span>
        </div>

        <h3>{nombre || 'Mi peludito'}</h3>
        <p aria-live="polite">{mensaje}</p>

        <div className="psj-indicadores">
          {[
            ['felicidad','💛 Felicidad','#e7aa45'],
            ['alimento','🍖 Alimentación','#df8968'],
            ['energia','⚡ Energía','#65a8ce'],
            ['higiene','🫧 Higiene','#69ad91']
          ].map(([clave, texto, color]) => (
            <div key={clave}>
              <div className="psj-indicador-titulo">
                <span>{texto}</span>
                <strong>{estado[clave]}%</strong>
              </div>
              <div className="psj-barra">
                <div style={{
                  width: `${estado[clave]}%`,
                  background: color
                }} />
              </div>
            </div>
          ))}
        </div>

        <div className="psj-cuidados">
          {[
            ['comer','🍖 Alimentar'],
            ['jugar','🎾 Jugar'],
            ['acariciar','💛 Acariciar'],
            ['dormir','🌙 Dormir'],
            ['banar','🫧 Bañar']
          ].map(([accion, texto]) => (
            <button
              key={accion}
              onClick={() => cuidar(accion)}
            >{texto}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PetStayJuegos() {
  const [juego, setJuego] = useState('pelotas');

  return (
    <section className="psj-seccion" id="juegos-petstay">
      <span className="psj-etiqueta">
        🎮 PETSTAY FUN ZONE
      </span>

      <h2>¡Que comience la diversión!</h2>
      <p>Un espacio para jugar, sonreír y compartir
        el amor por nuestros amigos de cuatro patas.</p>

      <div className="psj-selector">
        {[
          ['pelotas','🎾 Atrapa las pelotas'],
          ['memoria','🧩 Memoria de patitas'],
          ['mascota','🐶 Mi peludito virtual']
        ].map(([id, texto]) => (
          <button
            key={id}
            className={juego === id ? 'activo' : ''}
            onClick={() => setJuego(id)}
            aria-pressed={juego === id}
          >{texto}</button>
        ))}
      </div>

      {juego === 'pelotas' && <Pelotas />}
      {juego === 'memoria' && <Memoria />}
      {juego === 'mascota' && <MascotaVirtual />}

      <small>Hecho para los amantes de las patitas.</small>
    </section>
  );
}
