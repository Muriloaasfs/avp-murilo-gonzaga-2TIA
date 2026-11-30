import React, { useCallback, useEffect, useState } from "react";
import FormularioRaca from "./components/FormularioRaca.jsx";
import ListaRacas from "./components/ListaRacas.jsx";
import Mensagem from "./components/Mensagem.jsx";
import { api } from "./services/api.js";
import Cadastro from "./pages/Cadastro.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
  const [racas, setRacas] = useState([]);
  const [racaEmEdicao, setRacaEmEdicao] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [tela, setTela] = useState(() => localStorage.getItem("token") ? "racas" : "login");
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const sair = useCallback((aviso) => {
    localStorage.removeItem("token");
    setToken(null);
    setTela("login");
    setRacas([]);
    setRacaEmEdicao(null);
    setMensagem(aviso ? { tipo: "erro", texto: aviso } : null);
  }, []);

  const tratarErro = useCallback((erro, protegida = false) => {
    if (protegida && erro.status === 401) {
      sair("Sessão expirada, faça login novamente");
      return;
    }
    setMensagem({ tipo: "erro", texto: erro.message });
  }, [sair]);

  const carregarRacas = useCallback(async ({ manterMensagem = false } = {}) => {
    setCarregando(true);
    if (!manterMensagem) setMensagem(null);
    try {
      const resultado = await api.listarRacas();
      setRacas(resultado);
    } catch (erro) {
      tratarErro(erro);
    } finally {
      setCarregando(false);
    }
  }, [tratarErro]);

  useEffect(() => {
    if (tela === "racas") carregarRacas();
  }, [tela, carregarRacas]);

  async function entrar(dados) {
    setCarregando(true);
    setMensagem(null);
    try {
      const resultado = await api.login(dados);
      localStorage.setItem("token", resultado.token);
      setToken(resultado.token);
      setRacaEmEdicao(null);
      setTela("racas");
      setMensagem({ tipo: "sucesso", texto: "Login realizado com sucesso" });
    } catch (erro) {
      tratarErro(erro);
    } finally {
      setCarregando(false);
    }
  }

  async function cadastrarUsuario(dados) {
    if (!dados.nome.trim() || !dados.email.trim() || !dados.senha) {
      setMensagem({ tipo: "erro", texto: "Preencha todos os campos" });
      return;
    }
    if (dados.senha.length < 6) {
      setMensagem({ tipo: "erro", texto: "A senha deve ter pelo menos 6 caracteres" });
      return;
    }

    setCarregando(true);
    setMensagem(null);
    try {
      await api.cadastrarUsuario({ ...dados, nome: dados.nome.trim(), email: dados.email.trim() });
      setTela("login");
      setMensagem({ tipo: "sucesso", texto: "Cadastro realizado com sucesso. Faça login para continuar." });
    } catch (erro) {
      tratarErro(erro);
    } finally {
      setCarregando(false);
    }
  }

  async function salvarRaca(dados, erroValidacao) {
    if (erroValidacao) {
      setMensagem({ tipo: "erro", texto: erroValidacao });
      return;
    }
    if (!dados) return;

    setCarregando(true);
    setMensagem(null);
    const editando = Boolean(racaEmEdicao);
    try {
      if (editando) {
        await api.atualizarRaca(racaEmEdicao.id, dados, token);
        setMensagem({ tipo: "sucesso", texto: "Raça atualizada com sucesso" });
      } else {
        await api.criarRaca(dados, token);
        setMensagem({ tipo: "sucesso", texto: "Raça cadastrada com sucesso" });
      }
      setRacaEmEdicao(null);
      await carregarRacas({ manterMensagem: true });
    } catch (erro) {
      tratarErro(erro, true);
    } finally {
      setCarregando(false);
    }
  }

  async function excluirRaca(raca) {
    if (!window.confirm(`Deseja excluir a raça ${raca.nome}?`)) return;

    setCarregando(true);
    setMensagem(null);
    try {
      await api.excluirRaca(raca.id, token);
      setMensagem({ tipo: "sucesso", texto: "Raça excluída com sucesso" });
      if (racaEmEdicao?.id === raca.id) setRacaEmEdicao(null);
      await carregarRacas({ manterMensagem: true });
    } catch (erro) {
      tratarErro(erro, true);
    } finally {
      setCarregando(false);
    }
  }

  if (tela === "login") {
    return (
      <Login
        aoEntrar={entrar}
        aoAbrirCadastro={() => { setMensagem(null); setTela("cadastro"); }}
        carregando={carregando}
        mensagem={mensagem}
      />
    );
  }

  if (tela === "cadastro") {
    return (
      <Cadastro
        aoCadastrar={cadastrarUsuario}
        aoAbrirLogin={() => { setMensagem(null); setTela("login"); }}
        carregando={carregando}
        mensagem={mensagem}
      />
    );
  }

  return (
    <main className="aplicacao">
      <header className="cabecalho">
        <a className="marca" href="/" aria-label="Felis.cat">
          <span className="marca__icone" aria-hidden="true">✦</span>
          <span>Felis<span className="marca__destaque">.cat</span></span>
        </a>
        <div className="cabecalho__acoes">
          <span className="usuario-logado">Sua coleção felina</span>
          <button className="botao botao--sair" type="button" onClick={() => sair()} disabled={carregando}>Sair</button>
        </div>
      </header>

      <section className="boas-vindas">
        <div>
          <span className="sobretitulo">SEU CATÁLOGO FELINO</span>
          <h1>Raças de gatos<span>.</span></h1>
          <p>Conheça e organize as características de cada raça.</p>
        </div>
        <span className="boas-vindas__selo" aria-hidden="true">✳</span>
      </section>

      <div className="conteudo">
        {mensagem && <Mensagem tipo={mensagem.tipo} carregando={false}>{mensagem.texto}</Mensagem>}
        {carregando && <Mensagem tipo="informacao" carregando>Carregando...</Mensagem>}
        <FormularioRaca
          racaEmEdicao={racaEmEdicao}
          aoSalvar={salvarRaca}
          aoCancelar={() => setRacaEmEdicao(null)}
          desabilitado={carregando}
        />
        <section className="secao-lista">
          <div className="titulo-painel">
            <div>
              <span className="sobretitulo">EXPLORAR</span>
              <h2>Raças cadastradas <span className="contador">{racas.length}</span></h2>
            </div>
            <button className="botao botao--texto" type="button" onClick={carregarRacas} disabled={carregando}>
              Atualizar lista
            </button>
          </div>
          <ListaRacas
            racas={racas}
            aoEditar={setRacaEmEdicao}
            aoExcluir={excluirRaca}
            desabilitado={carregando}
          />
        </section>
      </div>
      <footer className="rodape">Felis.cat <span>•</span> Um lugar especial para cada raça.</footer>
    </main>
  );
}
