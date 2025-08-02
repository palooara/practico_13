import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = () => {
    
        const {id} = useParams();
        const [pelicula, setPelicula] = useState (null);


        useEffect(() => {
            fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.REACT_APP_TMDB_KEY}&language=es-ES`)
            .then(response => response.json())
            .then(data => setPelicula(data))
            .catch(error => console.error(error));
        }, [id]);

        if (!pelicula) {
  return <p className="text-center mt-5">Cargando información de la película...</p>;
}

return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-secondary mb-3">← Volver</Link>
      <div className="row">
        <div className="col-md-4">
          <img src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`} alt={pelicula.title} className="img-fluid" />
        </div>
        <div className="col-md-8">
          <h2>{pelicula.title}</h2>
          <p><strong>Géneros:</strong> {pelicula.genres?.map(g => g.name).join(', ')}</p>
          <p><strong>Duración:</strong> {pelicula.runtime} minutos</p>
          <p><strong>Descripción:</strong> {pelicula.overview}</p>
          <p><strong>Fecha de estreno:</strong> {pelicula.release_date}</p>
          <p><strong>Voto promedio:</strong> {pelicula.vote_average}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail
