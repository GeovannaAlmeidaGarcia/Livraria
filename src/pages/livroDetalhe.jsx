import React from "react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { buscarLivro } from "../services/isbnServices";

function LivroDetalhe() {
  const { isbn } = useParams();
  const [livro, setLivro] = useState(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarLivro() {
      try {
        const dados = await buscarLivro(isbn);
        setLivro(dados);
      } catch {
        setErro("Livro não encontrado.");
      }
    }
    carregarLivro();

  }, [isbn]);

  if (erro) return <p role="alert">{erro}</p>;

  if (!livro) return <p>Carregando...</p>;

  return (
<main>
<Link to="/">← Voltar</Link>
<h1>{livro.title}</h1>

      {livro.subtitle && <h2>{livro.subtitle}</h2>}
<p><strong>Autores:</strong> {livro.authors?.join(", ")}</p>
<p><strong>Editora:</strong> {livro.publisher}</p>
<p><strong>Ano:</strong> {livro.year}</p>
<p><strong>Páginas:</strong> {livro.page_count}</p>

      {livro.dimensions && (
<p>
<strong>Dimensões:</strong>{" "}

          {livro.dimensions.width} x {livro.dimensions.height}{" "}

          {livro.dimensions.unit}
</p>

      )}
<p><strong>Assuntos:</strong> {livro.subjects?.join(", ")}</p>
<p><strong>Sinopse:</strong> {livro.synopsis}</p>
<img

        src={livro.cover_url || "https://via.placeholder.com/200x300"}

        alt={`Capa do livro ${livro.title}`}

      />
<footer>
<small>Provedor: {livro.provider}</small>
</footer>
</main>

  );

}

export default LivroDetalhe;
 