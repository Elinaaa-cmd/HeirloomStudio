
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Acesorios from './Acesorios/Acesorios';
import inferior from './Acesorios/inferior';
import Mas from './Acesorios/Mas';
import superior from './Acesorios/superior';
import Nosotras from './Perfil/Nosotras';
import Inicio from './Pagina principal/Inicio';
import Perfil from './Perfil/perfil'; 




function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/Acesorios" element={<Acesorios />} />
        <Route path="/inferior" element={<inferior />} />
        <Route path="/Mas" element={<Mas />} />
        <Route path="/superior" element={<superior />} />
        <Route path="/Nosotras" element={<Nosotras />} />
        <Route path="/Perfil" element={<Perfil />} />
        <Route path="/Inicio" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;