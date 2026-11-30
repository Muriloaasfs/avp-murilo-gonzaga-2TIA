import React from "react";
export default function ItemRaca({ raca, aoEditar, aoExcluir, desabilitado }) {
  return (
    <article className="cartao-raca">
      <div className="cartao-raca__cabecalho">
        <div className="avatar-gato" aria-hidden="true">♧</div>
        <div>
          <span className="etiqueta">RAÇA FELINA</span>
          <h3>{raca.nome}</h3>
          <p className="origem">{raca.origem}</p>
        </div>
        <span className="id-raca">#{raca.id}</span>
      </div>
      <dl className="detalhes-raca">
        <div><dt>Temperamento</dt><dd>{raca.temperamento}</dd></div>
        <div><dt>Pelagem</dt><dd>{raca.pelagem}</dd></div>
        <div><dt>Tamanho</dt><dd>{raca.tamanho}</dd></div>
        <div><dt>Expectativa de vida</dt><dd>{raca.expectativaVidaAnos} anos</dd></div>
      </dl>
      <div className="acoes-cartao">
        <button className="botao botao--secundario" type="button" onClick={() => aoEditar(raca)} disabled={desabilitado}>
          Editar
        </button>
        <button className="botao botao--perigo" type="button" onClick={() => aoExcluir(raca)} disabled={desabilitado}>
          Excluir
        </button>
      </div>
    </article>
  );
}
