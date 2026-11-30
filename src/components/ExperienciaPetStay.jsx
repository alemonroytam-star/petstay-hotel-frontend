import { useState, useEffect } from 'react';
import { Heart, Camera, X, Sparkles } from 'lucide-react';
import '../styles/ExperienciaPetStay.css';

const recuerdos = [
  {
    id: 1,
    titulo: 'Amigos de cuatro patas',
    descripcion: 'La felicidad se disfruta mejor en compania.',
    categoria: 'Perros',
    foto: '/recuerdos/aventura.jpg',
    emoji: '🐕'
  },
  {
    id: 2,
    titulo: 'Pequenas grandes aventuras',
    descripcion: 'Cada dia es una oportunidad para jugar.',
    categoria: 'Perros',
    foto: '/recuerdos/perrito.jpg',
    emoji: '🐶'
  },
  {
    id: 3,
    titulo: 'Ronroneos y tranquilidad',
    descripcion: 'Un rinconcito especial para descansar.',
    categoria: 'Gatos',
    foto: '/recuerdos/gatito.jpg',
    emoji: '🐱'
  },
  {
    id: 4,
    titulo: 'Momentos de bienestar',
    descripcion: 'Porque ellos tambien merecen vacaciones.',
    categoria: 'Perros',
    foto: '/recuerdos/descanso.jpg',
    emoji: '🐾'
  }
];

function Foto({ recuerdo }) {
  const [error, setError] = useState(false);

  return error ? (
    <div className="recuerdo-fallback">{recuerdo.emoji}</div>
  ) : (
    <img
      src={recuerdo.foto}
      alt={recuerdo.titulo}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}

export default function ExperienciaPetStay() {
  const [filtro, setFiltro] = useState('Todos');
  const [favoritos, setFavoritos] = useState([]);
  const [seleccion, setSeleccion] = useState(null);

  useEffect(() => {
    const cerrar = (e) => {
      if (e.key === 'Escape') setSeleccion(null);
    };
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, []);

  const cambiarFavorito = (id) => {
    setFavoritos(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const visibles = recuerdos.filter(r =>
    filtro === 'Todos' ||
    (filtro === 'Favoritos'
      ? favoritos.includes(r.id)
      : r.categoria === filtro)
  );

  return (
    <div className="petstay-experiencia">

      <section className="petstay-valores">
        {[
          ['💛', 'Cuidado con amor', 'Cada mascota es parte de nuestra familia.'],
          ['🌿', 'Bienestar y naturaleza', 'Espacios pensados para disfrutar y descansar.'],
          ['🎾', 'Diversion sin limites', 'Pequenas aventuras, grandes recuerdos.'],
          ['🏡', 'Como en casa', 'Un segundo hogar para quienes mas quieres.']
        ].map(([emoji, titulo, texto]) => (
          <article key={titulo}>
            <span>{emoji}</span>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </article>
        ))}
      </section>

      <section className="petstay-album" id="album-petstay">
        <div className="experiencia-etiqueta">
          <Camera size={16} /> ALBUM DE RECUERDOS
        </div>

        <h2>Momentos que dejan huella</h2>
        <p>
          Porque las mejores historias se escriben con patitas.
        </p>

        <div className="album-filtros">
          {['Todos', 'Perros', 'Gatos', 'Favoritos'].map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={filtro === item}
              className={filtro === item ? 'activo' : ''}
              onClick={() => setFiltro(item)}
            >
              {item === 'Favoritos'
                ? `♡ Favoritos (${favoritos.length})`
                : item}
            </button>
          ))}
        </div>

        <div className="album-grid">
          {visibles.map(r => (
            <article className="recuerdo-card" key={r.id}>
              <div className="recuerdo-imagen">
                <button
                  className="recuerdo-abrir"
                  type="button"
                  onClick={() => setSeleccion(r)}
                  aria-label={`Ampliar ${r.titulo}`}
                >
                  <Foto recuerdo={r} />
                </button>

                <button
                  type="button"
                  className={`recuerdo-corazon ${
                    favoritos.includes(r.id) ? 'favorito' : ''
                  }`}
                  aria-label="Marcar como favorito"
                  aria-pressed={favoritos.includes(r.id)}
                  onClick={() => cambiarFavorito(r.id)}
                >
                  <Heart
                    size={21}
                    fill={favoritos.includes(r.id)
                      ? 'currentColor'
                      : 'none'}
                  />
                </button>
              </div>

              <div className="recuerdo-texto">
                <small>{r.categoria}</small>
                <h3>{r.titulo}</h3>
                <p>{r.descripcion}</p>
              </div>
            </article>
          ))}
        </div>

        {visibles.length === 0 && (
          <p className="album-vacio">
            Todavia no tienes recuerdos favoritos.
            Marca un corazon para comenzar.
          </p>
        )}

        <small className="album-nota">
          Galeria ilustrativa del proyecto formativo.
        </small>
      </section>

      <section className="petstay-historias">
        <div className="experiencia-etiqueta">
          <Sparkles size={16} /> HISTORIAS DE PATITAS
        </div>

        <h2>El amor tambien tiene cuatro patas</h2>

        <div className="historias-grid">
          {[
            ['🐶', 'Un lugar donde jugar, descansar y sentirse querido.', 'Aventuras felices'],
            ['🐱', 'La tranquilidad de saber que estan en buenas manos.', 'Cuidado especial'],
            ['🐾', 'Cada despedida merece un reencuentro lleno de alegria.', 'Amor incondicional']
          ].map(([emoji, frase, titulo]) => (
            <article key={titulo}>
              <span className="historia-emoji">{emoji}</span>
              <div className="historia-estrellas">★★★★★</div>
              <p>{frase}</p>
              <strong>{titulo}</strong>
            </article>
          ))}
        </div>

        <small>Mensajes ilustrativos de la experiencia PetStay.</small>
      </section>

      {seleccion && (
        <div
          className="recuerdo-modal"
          onClick={() => setSeleccion(null)}
        >
          <div
            className="recuerdo-modal-contenido"
            role="dialog"
            aria-modal="true"
            aria-label={seleccion.titulo}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="recuerdo-cerrar"
              onClick={() => setSeleccion(null)}
              aria-label="Cerrar fotografia"
            >
              <X size={24} />
            </button>

            <Foto recuerdo={seleccion} />
            <h2>{seleccion.titulo}</h2>
            <p>{seleccion.descripcion}</p>
          </div>
        </div>
      )}

    </div>
  );
}
