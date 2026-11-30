const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function requisitar(caminho, { token, ...opcoes } = {}) {
  const cabecalhos = new Headers(opcoes.headers);
  if (opcoes.body) cabecalhos.set("Content-Type", "application/json");
  if (token) cabecalhos.set("Authorization", `Bearer ${token}`);

  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      ...opcoes,
      headers: cabecalhos,
    });
  } catch {
    const erro = new Error("Falha de comunicação com o servidor. Verifique se a API está em execução.");
    erro.status = 0;
    throw erro;
  }

  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const erro = new Error(dados?.message || "Não foi possível concluir a solicitação");
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}

export const api = {
  cadastrarUsuario(dados) {
    return requisitar("/auth/cadastro", {
      method: "POST",
      body: JSON.stringify(dados),
    });
  },

  login(dados) {
    return requisitar("/auth/login", {
      method: "POST",
      body: JSON.stringify(dados),
    });
  },

  listarRacas() {
    return requisitar("/racas");
  },

  criarRaca(dados, token) {
    return requisitar("/racas", {
      method: "POST",
      token,
      body: JSON.stringify(dados),
    });
  },

  atualizarRaca(id, dados, token) {
    return requisitar(`/racas/${id}`, {
      method: "PATCH",
      token,
      body: JSON.stringify(dados),
    });
  },

  excluirRaca(id, token) {
    return requisitar(`/racas/${id}`, {
      method: "DELETE",
      token,
    });
  },
};
