import React, { useEffect, useState } from "react";

const campos = [
  { nome: "nome", rotulo: "Nome", tipo: "text" },
  { nome: "origem", rotulo: "Origem", tipo: "text" },
  { nome: "temperamento", rotulo: "Temperamento", tipo: "text" },
  { nome: "pelagem", rotulo: "Pelagem", tipo: "text" },
  { nome: "tamanho", rotulo: "Tamanho", tipo: "text" },
  { nome: "expectativaVidaAnos", rotulo: "Expectativa de vida (anos)", tipo: "number" },
];

const vazio = {
  nome: "",
  origem: "",
  temperamento: "",
  pelagem: "",
  tamanho: "",
  expectativaVidaAnos: "",
};

export default function FormularioRaca({ racaEmEdicao, aoSalvar, aoCancelar, desabilitado }) {
  const [camposFormulario, setCamposFormulario] = useState(vazio);

  useEffect(() => {
    if (racaEmEdicao) {
      setCamposFormulario({
        nome: racaEmEdicao.nome,
        origem: racaEmEdicao.origem,
        temperamento: racaEmEdicao.temperamento,
        pelagem: racaEmEdicao.pelagem,
        tamanho: racaEmEdicao.tamanho,
        expectativaVidaAnos: String(racaEmEdicao.expectativaVidaAnos),
      });
    } else {
      setCamposFormulario(vazio);
    }
  }, [racaEmEdicao]);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setCamposFormulario((atuais) => ({ ...atuais, [name]: value }));
  }

  function enviarFormulario(evento) {
    evento.preventDefault();
    if (Object.values(camposFormulario).some((valor) => !String(valor).trim())) {
      aoSalvar(null, "Preencha todos os campos da raça");
      return;
    }

    const expectativaVidaAnos = Number(camposFormulario.expectativaVidaAnos);
    if (!Number.isInteger(expectativaVidaAnos) || expectativaVidaAnos <= 0) {
      aoSalvar(null, "A expectativa de vida deve ser um número inteiro positivo");
      return;
    }

    aoSalvar({
      ...camposFormulario,
      expectativaVidaAnos,
    });
  }

  return (
    <section className="painel">
      <div className="titulo-painel">
        <div>
          <span className="sobretitulo">GERENCIAMENTO</span>
          <h2>{racaEmEdicao ? "Editar raça" : "Cadastrar raça"}</h2>
        </div>
        {racaEmEdicao && (
          <button className="botao botao--texto" type="button" onClick={aoCancelar} disabled={desabilitado}>
            Cancelar edição
          </button>
        )}
      </div>
      <form className="formulario formulario--raca" onSubmit={enviarFormulario}>
        {campos.map(({ nome, rotulo, tipo }) => (
          <label className="campo" htmlFor={`raca-${nome}`} key={nome}>
            <span>{rotulo}</span>
            <input
              id={`raca-${nome}`}
              name={nome}
              type={tipo}
              min={tipo === "number" ? "1" : undefined}
              step={tipo === "number" ? "1" : undefined}
              value={camposFormulario[nome]}
              onChange={atualizarCampo}
              disabled={desabilitado}
              required
            />
          </label>
        ))}
        <button className="botao botao--principal botao--salvar" type="submit" disabled={desabilitado}>
          {desabilitado ? "Salvando..." : racaEmEdicao ? "Salvar alterações" : "Cadastrar raça"}
        </button>
      </form>
    </section>
  );
}
