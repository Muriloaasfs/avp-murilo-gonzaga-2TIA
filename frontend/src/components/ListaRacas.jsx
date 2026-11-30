import React from "react";
import ItemRaca from "./ItemRaca.jsx";

export default function ListaRacas({ racas, aoEditar, aoExcluir, desabilitado }) {
  if (!racas.length) {
    return (
      <div className="estado-vazio">
        <span className="estado-vazio__icone" aria-hidden="true">✦</span>
        <h3>Nenhuma raça cadastrada</h3>
        <p>Cadastre a primeira raça para começar sua coleção.</p>
      </div>
    );
  }

  return (
    <div className="grade-racas">
      {racas.map((raca) => (
        <ItemRaca
          key={raca.id}
          raca={raca}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
          desabilitado={desabilitado}
        />
      ))}
    </div>
  );
}
