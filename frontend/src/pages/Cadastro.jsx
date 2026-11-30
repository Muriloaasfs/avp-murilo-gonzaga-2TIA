import React, { useState } from "react";

export default function Cadastro({ aoCadastrar, aoAbrirLogin, carregando, mensagem }) {
  const [campos, setCampos] = useState({ nome: "", email: "", senha: "" });

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    aoCadastrar(campos);
  }

  return (
    <main className="tela-autenticacao tela-autenticacao--cadastro">
      <section className="cartao-autenticacao">
        <a className="marca" href="/" aria-label="Raças de Gatos">
          <span className="marca__icone" aria-hidden="true">✦</span>
          <span>Felis<span className="marca__destaque">.cat</span></span>
        </a>
        <span className="sobretitulo">FAÇA PARTE DA COMUNIDADE</span>
        <h1>Crie sua conta</h1>
        <p className="texto-suave">Comece a montar sua coleção felina.</p>
        {mensagem && <div className={`aviso aviso--${mensagem.tipo}`} role={mensagem.tipo === "erro" ? "alert" : "status"}>{mensagem.texto}</div>}
        <form className="formulario" onSubmit={enviar}>
          <label className="campo" htmlFor="cadastro-nome">
            <span>Nome</span>
            <input id="cadastro-nome" name="nome" type="text" autoComplete="name" value={campos.nome} onChange={atualizarCampo} required disabled={carregando} />
          </label>
          <label className="campo" htmlFor="cadastro-email">
            <span>Email</span>
            <input id="cadastro-email" name="email" type="email" autoComplete="email" value={campos.email} onChange={atualizarCampo} required disabled={carregando} />
          </label>
          <label className="campo" htmlFor="cadastro-senha">
            <span>Senha <small>(mínimo 6 caracteres)</small></span>
            <input id="cadastro-senha" name="senha" type="password" autoComplete="new-password" minLength="6" value={campos.senha} onChange={atualizarCampo} required disabled={carregando} />
          </label>
          <button className="botao botao--principal botao--largo" type="submit" disabled={carregando}>
            {carregando ? "Criando conta..." : "Criar conta"}
          </button>
        </form>
        <p className="alternar-tela">Já tem conta? <button type="button" onClick={aoAbrirLogin} disabled={carregando}>Entrar</button></p>
      </section>
      <aside className="painel-lateral">
        <div className="painel-lateral__ornamento" aria-hidden="true">✳</div>
        <span className="sobretitulo">SEU NOVO CANTINHO FELINO</span>
        <h2>Um catálogo tão único quanto seu gato.</h2>
        <p>Guarde informações, compare características e celebre a diversidade dos nossos amigos de quatro patas.</p>
        <span className="painel-lateral__assinatura">feito para quem ama gatos <span aria-hidden="true">♥</span></span>
      </aside>
    </main>
  );
}
