import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LivroDetalhe from "./pages/LivroDetalhe";


function App() {
 return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/livro/:isbn" element={<LivroDetalhe />} />
    </Routes>
 );
}
export default App;