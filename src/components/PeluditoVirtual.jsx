import { useState, useEffect } from 'react';
import './PeluditoVirtual.css';

const clave = 'petstay-peludito-premium-v1';

const inicial = {
  nombre: 'Canelo',
  especie: 'perro',
  color: '#dba36c',
  monedas: 100,
  experiencia: 0,
  felicidad: 75,
  alimento: 75,
  energia: 80,
  higiene: 80,
  accesorios: [],
  equipado: '',
  cuidados: 0
};

const tienda = [
  {id:'collar', nombre:'Collar elegante', icono:'🎀', precio:40},
  {id:'corona', nombre:'Corona real', icono:'👑', precio:80},
  {id:'gafas', nombre:'Gafas de sol', icono:'🕶️', precio:60},
  {id:'pelota', nombre:'Pelota especial', icono:'🎾', precio:25},
  {id:'cama', nombre:'Cama de lujo', icono:'🛏️', precio:100}
];

function cargar() {
  try {
    return {...inicial,...JSON.parse(localStorage.getItem(clave))};
  } catch {
    return inicial;
  }
}

function Personaje({mascota,accion}) {
  const gato = mascota.especie === 'gato';
  const dormido = accion === 'dormir';

  return (
    <svg className={'pv-personaje pv-' + accion}
      viewBox="0 0 300 290" role="img"
      aria-label={mascota.especie + ' virtual'}>
      <ellipse cx="150" cy="266" rx="88" ry="12" fill="#674c3530"/>
      <path d="M203 211 Q275 205 252 142"
        stroke={mascota.color} strokeWidth="22"
        strokeLinecap="round" fill="none"/>
      <ellipse cx="150" cy="205" rx="65" ry="58" fill={mascota.color}/>
      <ellipse cx="150" cy="216" rx="37" ry="38" fill="#fff1dc"/>
      <ellipse cx="107" cy="251" rx="30" ry="18" fill={mascota.color}/>
      <ellipse cx="193" cy="251" rx="30" ry="18" fill={mascota.color}/>

      {gato ? <>
        <path d="M75 108 L66 24 Q70 12 84 25 L130 65Z" fill={mascota.color}/>
        <path d="M225 108 L234 24 Q230 12 216 25 L170 65Z" fill={mascota.color}/>
        <path d="M83 69 L80 39 L108 70Z" fill="#edaaa6"/>
        <path d="M217 69 L220 39 L192 70Z" fill="#edaaa6"/>
      </> : <>
        <ellipse cx="66" cy="112" rx="30" ry="65" fill="#94603e" transform="rotate(17 66 112)"/>
        <ellipse cx="234" cy="112" rx="30" ry="65" fill="#94603e" transform="rotate(-17 234 112)"/>
      </>}

      <ellipse cx="150" cy="119" rx="86" ry="76" fill={mascota.color}/>
      <ellipse cx="150" cy="150" rx="48" ry="33" fill="#fff1dc"/>
      <ellipse cx="99" cy="143" rx="13" ry="7" fill="#ec9d91" opacity=".65"/>
      <ellipse cx="201" cy="143" rx="13" ry="7" fill="#ec9d91" opacity=".65"/>

      {dormido ? <>
        <path d="M103 112 Q116 125 129 112 M171 112 Q184 125 197 112"
          stroke="#382a27" strokeWidth="5" fill="none" strokeLinecap="round"/>
      </> : <>
        <ellipse cx="116" cy="112" rx="12" ry="16" fill="#382a27"/>
        <ellipse cx="184" cy="112" rx="12" ry="16" fill="#382a27"/>
        <circle cx="112" cy="106" r="4" fill="white"/>
        <circle cx="180" cy="106" r="4" fill="white"/>
      </>}

      <ellipse cx="150" cy="139" rx="13" ry="9" fill="#49332e"/>
      <path d="M150 147 Q137 166 126 151 M150 147 Q163 166 174 151"
        stroke="#49332e" strokeWidth="3" fill="none" strokeLinecap="round"/>

      {gato && <path d="M95 146 L57 139 M95 155 L57 161 M205 146 L243 139 M205 155 L243 161"
        stroke="#49332e" strokeWidth="2" fill="none"/>}

      <path d="M106 182 Q150 200 194 182"
        stroke="#438e7c" strokeWidth="12" fill="none"/>
      <circle cx="150" cy="195" r="10" fill="#f5c55c"/>

      {mascota.equipado === 'collar' &&
        <text x="150" y="208" textAnchor="middle" fontSize="42">🎀</text>}
      {mascota.equipado === 'corona' &&
        <text x="150" y="70" textAnchor="middle" fontSize="65">👑</text>}
      {mascota.equipado === 'gafas' &&
        <text x="150" y="132" textAnchor="middle" fontSize="88">🕶️</text>}
    </svg>
  );
}

export default function PeluditoVirtual() {
  const [mascota,setMascota] = useState(cargar);
  const [pestana,setPestana] = useState('habitacion');
  const [accion,setAccion] = useState('reposo');
  const [mensaje,setMensaje] = useState('¡Qué alegría verte!');
  const nivel = Math.floor(mascota.experiencia / 100) + 1;

  useEffect(() => {
    try {
      localStorage.setItem(clave,JSON.stringify(mascota));
    } catch {
      // El juego puede continuar sin almacenamiento.
    }
  },[mascota]);

  useEffect(() => {
    if (accion === 'reposo') return;
    const reloj = setTimeout(() => setAccion('reposo'),1800);
    return () => clearTimeout(reloj);
  },[accion]);

  useEffect(() => {
    const reloj = setInterval(() => {
      setMascota(p => ({
        ...p,
        alimento:Math.max(0,p.alimento-2),
        energia:Math.max(0,p.energia-1),
        higiene:Math.max(0,p.higiene-1),
        felicidad:Math.max(0,p.felicidad-1)
      }));
    },30000);
    return () => clearInterval(reloj);
  },[]);

  function cambiar(campo,valor) {
    setMascota(p => ({...p,[campo]:valor}));
  }

  function cuidar(tipo) {
    if (accion !== 'reposo') return;

    const acciones = {
      comer:['alimento',25,'¡Ñam! Qué delicioso.'],
      jugar:['felicidad',25,'¡Otra vez, otra vez!'],
      acariciar:['felicidad',15,'¡Me encanta estar contigo!'],
      dormir:['energia',35,'Zzz... dulces sueños.'],
      banar:['higiene',30,'¡Ahora estoy limpio y esponjoso!']
    };

    const [campo,aumento,frase] = acciones[tipo];

    if (mascota[campo] >= 100) {
      setMensaje('¡Ya estoy muy bien! Prueba otro cuidado.');
      return;
    }

    if (tipo === 'jugar' && mascota.energia < 15) {
      setMensaje('Estoy cansadito. Necesito dormir.');
      return;
    }

    setMascota(p => ({
      ...p,
      [campo]:Math.min(100,p[campo]+aumento),
      energia:tipo === 'jugar'
        ? Math.max(0,p.energia-12)
        : campo === 'energia'
          ? Math.min(100,p.energia+aumento)
          : p.energia,
      monedas:p.monedas+5,
      experiencia:p.experiencia+10,
      cuidados:p.cuidados+1
    }));

    setAccion(tipo);
    setMensaje(frase);
  }

  function comprar(item) {
    if (mascota.accesorios.includes(item.id)) return;

    if (mascota.monedas < item.precio) {
      setMensaje('Necesitas más monedas. ¡Cuida a tu peludito!');
      return;
    }

    setMascota(p => ({
      ...p,
      monedas:p.monedas-item.precio,
      accesorios:[...p.accesorios,item.id]
    }));

    setMensaje('¡Compraste ' + item.nombre + '!');
  }

  return (
    <div className="psj-panel pv-juego">
      <div className="pv-cabecera">
        <div>
          <small>PETSTAY VIRTUAL WORLD</small>
          <h3>Mi peludito virtual</h3>
          <p>Una pequeña amistad, una gran aventura.</p>
        </div>
        <div className="pv-monedas">🪙 {mascota.monedas}</div>
      </div>

      <div className="pv-nivel">
        <strong>Nivel {nivel}</strong>
        <progress max="100" value={mascota.experiencia % 100}/>
        <small>{mascota.experiencia % 100}/100 XP</small>
      </div>

      <nav className="pv-tabs" aria-label="Espacios del juego">
        {[
          ['habitacion','🏡 Mi habitación'],
          ['vestidor','🎨 Mi vestidor'],
          ['tienda','🛍️ Mi tienda']
        ].map(([id,texto]) =>
          <button key={id}
            className={pestana === id ? 'activo' : ''}
            onClick={() => setPestana(id)}>{texto}</button>
        )}
      </nav>

      <div className={'pv-escenario ' + (accion === 'dormir' ? 'noche' : '')}>
        <div className="pv-ventana">☀️</div>
        <div className="pv-cuadro">🐾</div>
        <div className="pv-alfombra"/>
        <div className={'pv-cama ' + (mascota.accesorios.includes('cama') ? 'premium' : '')}>
          <span>♥</span>
        </div>
        <div className="pv-comedero">🦴</div>
        <div className="pv-juguete">
          {mascota.accesorios.includes('pelota') ? '🎾' : '🧸'}
        </div>

        <Personaje mascota={mascota} accion={accion}/>

        {accion !== 'reposo' &&
          <div className="pv-efecto" key={accion}>
            {{comer:'🍖',jugar:'🎾',acariciar:'💗',dormir:'💤',banar:'🫧'}[accion]}
          </div>}

        <div className="pv-nombre">{mascota.nombre || 'Mi peludito'}</div>
      </div>

      <p className="pv-mensaje" aria-live="polite">{mensaje}</p>

      {pestana === 'habitacion' && <>
        <div className="pv-indicadores">
          {[
            ['felicidad','💛 Felicidad','#e6ac45'],
            ['alimento','🍖 Alimentación','#dc895d'],
            ['energia','⚡ Energía','#65a8ce'],
            ['higiene','🫧 Higiene','#69ad91']
          ].map(([id,texto,color]) =>
            <div key={id}>
              <span>{texto} <b>{mascota[id]}%</b></span>
              <div className="pv-barra">
                <div style={{width:mascota[id]+'%',background:color}}/>
              </div>
            </div>
          )}
        </div>

        <div className="pv-acciones">
          {[
            ['comer','🍖','Alimentar'],
            ['jugar','🎾','Jugar'],
            ['acariciar','💗','Acariciar'],
            ['dormir','🌙','Dormir'],
            ['banar','🫧','Bañar']
          ].map(([id,icono,texto]) =>
            <button key={id} disabled={accion !== 'reposo'}
              onClick={() => cuidar(id)}>
              <span>{icono}</span>{texto}
            </button>
          )}
        </div>

        <div className="pv-logro">
          🏆 {mascota.cuidados} cuidados realizados ·
          {nivel >= 5 ? ' Cuidador experto' : nivel >= 3 ? ' Gran amigo' : ' Cuidador principiante'}
        </div>
      </>}

      {pestana === 'vestidor' && <div className="pv-vestidor">
        <label>Nombre de tu peludito
          <input value={mascota.nombre} maxLength={24}
            onChange={e => cambiar('nombre',e.target.value)}/>
        </label>

        <h4>Elige tu compañero</h4>
        <div className="pv-opciones">
          {['perro','gato'].map(tipo =>
            <button key={tipo}
              className={mascota.especie === tipo ? 'activo' : ''}
              onClick={() => cambiar('especie',tipo)}>
              {tipo === 'perro' ? '🐶 Perro' : '🐱 Gato'}
            </button>
          )}
        </div>

        <h4>Color del pelaje</h4>
        <div className="pv-colores">
          {['#dba36c','#f1dfc7','#a9a6a2','#625653','#c87945'].map(color =>
            <button key={color} aria-label={'Pelaje '+color}
              aria-pressed={mascota.color === color}
              style={{background:color}}
              className={mascota.color === color ? 'seleccionado' : ''}
              onClick={() => cambiar('color',color)}/>
          )}
        </div>

        <h4>Mis accesorios</h4>
        <div className="pv-opciones">
          <button onClick={() => cambiar('equipado','')}>Sin accesorio</button>
          {tienda.filter(i => mascota.accesorios.includes(i.id) &&
            ['collar','corona','gafas'].includes(i.id)).map(i =>
            <button key={i.id}
              className={mascota.equipado === i.id ? 'activo' : ''}
              onClick={() => cambiar('equipado',i.id)}>
              {i.icono} {i.nombre}
            </button>
          )}
        </div>
      </div>}

      {pestana === 'tienda' && <div className="pv-tienda">
        {tienda.map(item => {
          const comprado = mascota.accesorios.includes(item.id);
          return <article key={item.id}>
            <span>{item.icono}</span>
            <h4>{item.nombre}</h4>
            <p>{comprado ? 'En tu colección' : item.precio+' monedas'}</p>
            <button disabled={comprado || mascota.monedas < item.precio}
              onClick={() => comprar(item)}>
              {comprado ? 'Adquirido' : 'Comprar'}
            </button>
          </article>;
        })}
      </div>}

      <small className="pv-pie">Progreso guardado en este navegador. Monedas exclusivamente virtuales.</small>
    </div>
  );
}
