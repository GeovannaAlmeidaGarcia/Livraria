import React from "react";
import { Link } from "react-router-dom";

function LivroCard({ livro }) {
  return (
    <article className="card">
        <img src={livro.cover_url || "https://via.placeholder.com/120x180"} alt={`Capa do livro ${livro.title}`}/>

        <h2>{livro.title}</h2>

        <p>{livro.authors?.join(", ")}</p>

        <p>{livro.publisher} • {livro.year}</p>

        <Link to={`/livro/${livro.isbn}`}>Ver detalhes do livro</Link>
    </article>

  );

}

export default LivroCard;