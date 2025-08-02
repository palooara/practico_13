import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [peliculas, setPeliculas] = useState([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${process.env.REACT_APP_TMDB_KEY}&language=es-ES`)
      .then(res => res.json())
      .then(data => setPeliculas(data.results || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Películas Mejor Puntuadas</h2>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {peliculas.length > 0 ? (
          peliculas.map((peli) => (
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
                  <p className="text-center mb-3">
                    ⭐ {peli.vote_average}
                  </p>
                  <div className="mt-auto">
                    <Link to={`/pelicula/${peli.id}`} className="btn btn-primary w-100">
                      Ver Detalles
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>Cargando películas...</p>
        )}
      </div>
    </div>
  );
}

export default Home;
