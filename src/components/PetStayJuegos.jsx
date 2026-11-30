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
  const [tiempo, setTiempo] = useState(45);
  const [puntos, setPuntos] = useState(0);
  const [activo, setActivo] = useState(false);
  const [record, setRecord] = useState(() => leer('petstay-aventura-record', 0));
  const [perro, setPerro] = useState({ x: 12, y: 50 });
  const [pelota, setPelota] = useState({ x: 75, y: 40 });
  const [direccion, setDireccion] = useState(1);
  const [mensaje, setMensaje] = useState('Explora el parque y recoge las pelotas.');
  const nivel = Math.floor(puntos / 5) + 1;

  useEffect(() => {
    if (!activo) return;
    const reloj = setTimeout(() => {
      setTiempo(tiempo - 1);
      if (tiempo <= 1) setActivo(false);
    }, 1000);
    return () => clearTimeout(reloj);
  }, [activo, tiempo]);

  function iniciar() {
    setTiempo(45);
    setPuntos(0);
    setPerro({ x: 12, y: 50 });
    setPelota({ x: 75, y: 40 });
    setActivo(true);
    setMensaje('¡Vamos, peludito!');
  }

  useEffect(() => {
    if (!activo) return;

    function mover(e) {
      const teclas = {
        ArrowUp: [0, -5], w: [0, -5],
        ArrowDown: [0, 5], s: [0, 5],
        ArrowLeft: [-4, 0], a: [-4, 0],
        ArrowRight: [4, 0], d: [4, 0]
      };

      const paso = teclas[e.key];
      if (!paso || ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      e.preventDefault();

      if (paso[0]) setDireccion(paso[0] > 0 ? 1 : -1);

      setPerro(p => ({
        x: Math.max(5, Math.min(95, p.x + paso[0])),
        y: Math.max(12, Math.min(88, p.y + paso[1]))
      }));
    }

    window.addEventListener('keydown', mover);
    return () => window.removeEventListener('keydown', mover);
  }, [activo]);

  useEffect(() => {
    if (!activo) return;

    const distancia = Math.hypot(
      (perro.x - pelota.x) * 1.5,
      perro.y - pelota.y
    );

    if (distancia > 9) return;

    const tarea = setTimeout(() => {
      const total = puntos + 1;
      setPuntos(total);
      setPelota({
        x: perro.x < 50 ? 65 + Math.random() * 25 : 10 + Math.random() * 25,
        y: 15 + Math.random() * 65
      });
      setMensaje(total % 5 === 0 ? '¡Nuevo nivel desbloqueado!' : '¡Excelente captura!');
      if (total % 5 === 0) setTiempo(t => t + 8);

      if (total > record) {
        setRecord(total);
        guardar('petstay-aventura-record', total);
      }
    }, 0);

    return () => clearTimeout(tarea);
  }, [perro, pelota, activo, puntos, record]);

  function moverTactil(e) {
    if (!activo) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, (e.clientX - rect.left) / rect.width * 100));
    const y = Math.max(12, Math.min(88, (e.clientY - rect.top) / rect.height * 100));
    setDireccion(x >= perro.x ? 1 : -1);
    setPerro({ x, y });
  }

  return (
    <div className="psj-panel">
      <div className="psj-aventura-titulo">
        <span>EXPERIENCIA INTERACTIVA</span>
        <h3>Aventura canina</h3>
        <p>Recorre el parque PetStay y recupera los juguetes perdidos.</p>
      </div>

      <div className="psj-aventura-hud">
        <div><small>TIEMPO</small><strong>{tiempo}s</strong></div>
        <div><small>PELOTAS</small><strong>{puntos}</strong></div>
        <div><small>NIVEL</small><strong>{nivel}</strong></div>
        <div><small>RECORD</small><strong>{record}</strong></div>
      </div>

      <div className="psj-aventura-pista" onPointerDown={moverTactil}>
        <div className="psj-aventura-camino" />
        <span className="psj-decoracion" style={{left:'8%',top:'5%'}}>🌳</span>
        <span className="psj-decoracion" style={{left:'80%',top:'3%'}}>🌲</span>
        <span className="psj-decoracion" style={{left:'8%',bottom:'3%'}}>🌷</span>
        <span className="psj-decoracion" style={{right:'6%',bottom:'4%'}}>🌳</span>
        <span className="psj-decoracion" style={{left:'44%',top:'3%'}}>🌼</span>

        <div className="psj-aventura-perro"
          style={{left:`${perro.x}%`,top:`${perro.y}%`}}>
          <svg viewBox="0 0 120 100" style={{transform:`scaleX(${direccion})`}}>
            <ellipse cx="57" cy="89" rx="45" ry="7" fill="#173d3030"/>
            <path d="M27 57 Q4 50 10 31" fill="none" stroke="#b77743" strokeWidth="10" strokeLinecap="round"/>
            <rect x="30" y="55" width="12" height="31" rx="6" fill="#b77743"/>
            <rect x="68" y="55" width="12" height="31" rx="6" fill="#b77743"/>
            <ellipse cx="55" cy="54" rx="34" ry="22" fill="#dba36c"/>
            <circle cx="88" cy="36" r="25" fill="#e8b781"/>
            <ellipse cx="73" cy="36" rx="10" ry="23" fill="#996039" transform="rotate(18 73 36)"/>
            <ellipse cx="103" cy="47" rx="15" ry="11" fill="#fff0d9"/>
            <ellipse cx="114" cy="43" rx="6" ry="5" fill="#382a23"/>
            <circle cx="96" cy="30" r="4" fill="#382a23"/>
            <circle cx="97" cy="29" r="1.4" fill="white"/>
            <path d="M76 57 L94 62" stroke="#438e7c" strokeWidth="7" strokeLinecap="round"/>
            <circle cx="91" cy="65" r="5" fill="#f4c451"/>
          </svg>
        </div>

        {activo && <div className="psj-aventura-pelota"
          style={{left:`${pelota.x}%`,top:`${pelota.y}%`}}>🎾</div>}

        {!activo && (
          <div className="psj-aventura-overlay">
            <span>🐾</span>
            <h3>{tiempo === 0 ? '¡Aventura completada!' : 'Una nueva aventura'}</h3>
            <p>{tiempo === 0 ? `Recogiste ${puntos} pelotas.` : '¿Cuántas pelotas puedes recuperar en 45 segundos?'}</p>
            <button onClick={iniciar}>{tiempo === 0 ? 'Volver a jugar' : 'Comenzar aventura'}</button>
          </div>
        )}
      </div>

      <div className="psj-aventura-ayuda">
        <span>⌨ Flechas o WASD · También puedes tocar el parque</span>
        <strong aria-live="polite">{mensaje}</strong>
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

