import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function PeliculasPorGenero() {
  const { idGenero } = useParams();
  const [peliculas, setPeliculas] = useState([]);
  const [nombreGenero, setNombreGenero] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const generos = {
    '27': 'Terror',
    '10749': 'Romance',
    '18': 'Drama'
  };

  useEffect(() => {
    const nombre = generos[idGenero];
    if (!nombre) return;

    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${process.env.REACT_APP_TMDB_KEY}&language=es-ES&with_genres=${idGenero}&page=${paginaActual}`)
      .then(res => res.json())
      .then(data => {
        setPeliculas(data.results || []);
        setTotalPaginas(data.total_pages);
      });
  }, [idGenero, paginaActual]);

  const cambiarPagina = (nuevaPagina) => {
    if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
      setPaginaActual(nuevaPagina);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Películas de {nombreGenero}</h2>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {peliculas.map(peli => (
          <div className="col" key={peli.id}>
            <div className="card h-100 d-flex flex-column shadow-sm">
              {peli.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${peli.poster_path}`}
                  className="card-img-top"
                  alt={peli.title}
                  style={{ height: '300px', objectFit: 'cover' }}
                />
              ) : (
                <div
                  className="card-img-top bg-secondary text-white text-center d-flex align-items-center justify-content-center"
                  style={{ height: '300px' }}
                >
                  Sin imagen
                </div>
              )}

              <div className="card-body d-flex flex-column justify-content-between p-3">
                <h6 className="card-title text-center mb-2" style={{ minHeight: '3em' }}>
                  {peli.title}
                </h6>
                <div className="mt-auto">
                  <Link to={`/pelicula/${peli.id}`} className="btn btn-primary w-100">
                    Ver Detalles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPaginas > 1 && (
        <div className="d-flex justify-content-center my-4">
          <button
            className="btn btn-outline-primary me-2"
            onClick={() => cambiarPagina(paginaActual - 1)}
            disabled={paginaActual === 1}
          >
            ←
          </button>

          <span className="align-self-center">Página {paginaActual} de {totalPaginas}</span>

          <button
            className="btn btn-outline-primary ms-2"
            onClick={() => cambiarPagina(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

export default PeliculasPorGenero;
