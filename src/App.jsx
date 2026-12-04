
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Acesorios from './Acesorios/Acesorios';
import Inferior from './Acesorios/inferior';
import Mas from './Acesorios/Mas';
import Superior from './Acesorios/superior';
import Nosotras from './Perfil/Nosotras';
import Inicio from './Paginaprincipal/Inicio';
import Perfil from './Perfil/Perfil';
import Principal from './Paginaprincipal/Principal';
import Administrador from "./Administrador/InicioAdmin"; //Prueba





function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Acesorios" element={<Acesorios />} />
        <Route path="/inferior" element={<Inferior />} />
        <Route path="/Mas" element={<Mas />} />
        <Route path="/superior" element={<Superior />} />
        <Route path="/Nosotras" element={<Nosotras />} />
        <Route path="/Perfil" element={<Perfil />} />
        <Route path="/Inicio" element={<Inicio />} />
        <Route path="/Principal" element={<Principal />} />
        <Route path="/administrador" element={<Administrador />} /> //Prueba 
      </Routes>
    </BrowserRouter>
  );
}

export default App;