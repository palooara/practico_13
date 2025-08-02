import {  Routes, Route } from 'react-router-dom';
import Navegacion from './Navegacion';
import Home from './Home';
import Catalogo from './Catalogo';
import MovieDetail from './MovieDetail';
import PeliculasPorGenero from './PeliculasPorGenero';
import ResultadosBusqueda from './ResultadosBusqueda';

function App() {
  return (
    <>
      <Navegacion />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/pelicula/:id" element={<MovieDetail />} />
        <Route path="/buscar/:termino" element={<ResultadosBusqueda />} />
        <Route path="/genero/:idGenero" element={<PeliculasPorGenero />} />
      </Routes>
    </>
  );
}


export default App;
