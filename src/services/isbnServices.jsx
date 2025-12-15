import React from "react";

export async function buscarLivro(isbn, providers = []) {
 const baseUrl = "https://brasilapi.com.br/api/isbn/v1";
 const providersQuery =
   providers.length > 0 ? `?providers=${providers.join(",")}` : "";
 const response = await fetch(`${baseUrl}/${isbn}${providersQuery}`);
 if (!response.ok) {
   throw new Error("Livro não encontrado");
 }
 return response.json();
}