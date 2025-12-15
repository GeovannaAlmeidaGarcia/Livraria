import React from "react";
import { useState } from "react";
import LivroCard from "../components/livroCard";
import { buscarLivro } from "../services/isbnServices";


function Home() {
 const [isbn, setIsbn] = useState("");
 const [livro, setLivro] = useState(null);
 const [erro, setErro] = useState("");
 const [providers, setProviders] = useState([]);
 function normalizarISBN(valor) {
   return valor.replace(/[-\s]/g, "");
 }
 function validarISBN(valor) {
   return valor.length === 10 || valor.length === 13;
 }
 async function handleBuscar() {
   const isbnLimpo = normalizarISBN(isbn);
   if 
   (!validarISBN(isbnLimpo)) {
     setErro("ISBN deve ter 10 ou 13 dígitos, com ou sem traços");
     setLivro(null);
     return;
   }
   try {
     setErro("");
     const resultado = await buscarLivro(isbnLimpo, providers);
     setLivro(resultado);
   } catch {
     setErro("Livro não encontrado. Tente outro provedor.");
     setLivro(null);
   }
 }
 return (
<main>
  <h1>Catálogo ISBN Brasil</h1>
  <label htmlFor="isbn">Buscar por ISBN</label>
    <input
        id="isbn"
        type="text"
        placeholder="ISBN-10 ou ISBN-13"
        value={isbn}
        onChange={(e) => setIsbn(e.target.value)}
     />
  <fieldset>
  <legend>Provedores</legend>
        {["cbl", "mercado-editorial", "open-library", "google-books"].map(
          (p) => (
    <label key={p}><input type="checkbox" onChange={() => toggleProvider(p)}/> {p} </label>
          )
        )}
  </fieldset>
<button onClick={handleBuscar}>Buscar</button>
     {erro && <p role="alert">{erro}</p>}
     {livro && <LivroCard livro={livro} />}
</main>
 );
}
export default Home;