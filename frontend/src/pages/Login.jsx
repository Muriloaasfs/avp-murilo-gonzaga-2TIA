import React, { useState } from "react";

export default function Login({ aoEntrar, aoAbrirCadastro, carregando, mensagem }) {
  const [campos, setCampos] = useState({ email: "", senha: "" });

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    aoEntrar(campos);
  }

  return (
    <main className="tela-autenticacao">
      <section className="cartao-autenticacao">
        <a className="marca" href="/" aria-label="Raças de Gatos">
          <span className="marca__icone" aria-hidden="true">✦</span>
          <span>Felis<span className="marca__destaque">.cat</span></span>
        </a>
        <span className="sobretitulo">BEM-VINDO DE VOLTA</span>
        <h1>Entre na sua conta</h1>
        <p className="texto-suave">Acesse sua coleção de raças felinas.</p>
        {mensagem && <div className={`aviso aviso--${mensagem.tipo}`} role={mensagem.tipo === "erro" ? "alert" : "status"}>{mensagem.texto}</div>}
        <form className="formulario" onSubmit={enviar}>
          <label className="campo" htmlFor="login-email">
            <span>Email</span>
            <input id="login-email" name="email" type="email" autoComplete="email" value={campos.email} onChange={atualizarCampo} required disabled={carregando} />
          </label>
          <label className="campo" htmlFor="login-senha">
            <span>Senha</span>
            <input id="login-senha" name="senha" type="password" autoComplete="current-password" value={campos.senha} onChange={atualizarCampo} required disabled={carregando} />
          </label>
          <button className="botao botao--principal botao--largo" type="submit" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>
        <p className="alternar-tela">Ainda não tem conta? <button type="button" onClick={aoAbrirCadastro} disabled={carregando}>Cadastre-se</button></p>
      </section>
      <aside className="painel-lateral">
        <div className="painel-lateral__ornamento" aria-hidden="true">✳</div>
        <span className="sobretitulo">UM UNIVERSO DE PERSONALIDADES</span>
        <h2>Cada gato tem uma história.</h2>
        <p>Descubra, organize e cuide da sua coleção de raças felinas em um só lugar.</p>
        <span className="painel-lateral__assinatura">feito para quem ama gatos <span aria-hidden="true">♥</span></span>
      </aside>
    </main>
  );
}
