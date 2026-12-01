import PeluditoVirtual from './PeluditoVirtual';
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

    const teclas = new Set();
    const direcciones = {
      arrowup: [0,-1], w: [0,-1],
      arrowdown: [0,1], s: [0,1],
      arrowleft: [-1,0], a: [-1,0],
      arrowright: [1,0], d: [1,0]
    };

    function presionar(e) {
      const tecla = e.key.toLowerCase();
      if (!direcciones[tecla] ||
        ['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;
      e.preventDefault();
      teclas.add(tecla);
    }

    function soltar(e) {
      teclas.delete(e.key.toLowerCase());
    }

    function limpiar() {
      teclas.clear();
    }

    let frame;
    let anterior = performance.now();

    function actualizar(ahora) {
      const dt = Math.min((ahora - anterior) / 1000, 0.05);
      anterior = ahora;

      let x = 0;
      let y = 0;

      teclas.forEach(tecla => {
        x += direcciones[tecla][0];
        y += direcciones[tecla][1];
      });

      if (x || y) {
        const longitud = Math.hypot(x,y);
        const velocidad = Math.min(65,38 + nivel * 3);

        if (x) setDireccion(x > 0 ? 1 : -1);

        setPerro(p => ({
          x: Math.max(5,Math.min(95,p.x + x / longitud * velocidad * dt)),
          y: Math.max(12,Math.min(88,p.y + y / longitud * velocidad * dt * 1.4))
        }));
      }

      frame = requestAnimationFrame(actualizar);
    }

    window.addEventListener('keydown',presionar);
    window.addEventListener('keyup',soltar);
    window.addEventListener('blur',limpiar);
    frame = requestAnimationFrame(actualizar);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown',presionar);
      window.removeEventListener('keyup',soltar);
      window.removeEventListener('blur',limpiar);
    };
  }, [activo, nivel]);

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
          ['pelotas','🎾 Aventura canina'],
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
      {juego === 'mascota' && <PeluditoVirtual />}

      <small>Hecho para los amantes de las patitas.</small>
    </section>
  );
}



