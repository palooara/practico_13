import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navegacion() {
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (busqueda.trim()) {
      navigate(`/buscar/${busqueda}`);
    } else {
      navigate('/catalogo');
    }
  };

  const manejarGenero = (generoId) => {
    navigate(`/genero/${generoId}`);
  };

  return (
    <nav className="navbar navbar-expand-lg  fixed-top">
      <div className="container-fluid">
       
        <Link className="navbar-brand" to="/">
          🎬 MovieApp
        </Link>

        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContenido"
          aria-controls="navbarContenido"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        
        <div className="collapse navbar-collapse" id="navbarContenido">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/catalogo">Catálogo</Link>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle "
                id="navbarDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Géneros
              </button>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li><button className="dropdown-item" onClick={() => manejarGenero(27)}>Terror</button></li>
                <li><button className="dropdown-item" onClick={() => manejarGenero(10749)}>Romance</button></li>
                <li><button className="dropdown-item" onClick={() => manejarGenero(18)}>Drama</button></li>
              </ul>
            </li>
          </ul>

          
          <form className="d-flex mt-2 mt-lg-0" onSubmit={manejarSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Buscar película"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <button className="btn btn-outline-success" type="submit">Buscar</button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navegacion;
