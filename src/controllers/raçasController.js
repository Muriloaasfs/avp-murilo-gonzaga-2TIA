import * as raçaModels from "../models/raçaModels.js";

const camposTexto = ["nome", "origem", "temperamento", "pelagem", "tamanho"];
const camposPermitidos = [...camposTexto, "expectativaVidaAnos"];

function validarId(id) {
  const valor = Number(id);
  return Number.isInteger(valor) && valor > 0 ? valor : null;
}

function validarDadosRaça(dados, parcial = false) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return "Envie um objeto JSON com os dados da raça";
  }

  const chaves = Object.keys(dados);
  if (!chaves.length) {
    return "Envie pelo menos um campo válido";
  }
  if (chaves.some((campo) => !camposPermitidos.includes(campo))) {
    return "Envie apenas os campos permitidos";
  }

  if (!parcial) {
    for (const campo of camposPermitidos) {
      if (!Object.prototype.hasOwnProperty.call(dados, campo)) {
        return "Todos os campos da raça são obrigatórios";
      }
    }
  }

  for (const campo of camposTexto) {
    if (Object.prototype.hasOwnProperty.call(dados, campo) &&
        (typeof dados[campo] !== "string" || !dados[campo].trim())) {
      return "Os campos de texto devem estar preenchidos";
    }
  }

  if (Object.prototype.hasOwnProperty.call(dados, "expectativaVidaAnos") &&
      (!Number.isInteger(dados.expectativaVidaAnos) || dados.expectativaVidaAnos <= 0)) {
    return "expectativaVidaAnos deve ser um número inteiro positivo";
  }

  return null;
}

function dadosNormalizados(dados) {
  const resultado = {};
  for (const campo of camposTexto) {
    if (Object.prototype.hasOwnProperty.call(dados, campo)) {
      resultado[campo] = dados[campo].trim();
    }
  }
  if (Object.prototype.hasOwnProperty.call(dados, "expectativaVidaAnos")) {
    resultado.expectativaVidaAnos = dados.expectativaVidaAnos;
  }
  return resultado;
}

export async function criarRaça(req, res) {
  try {
    const erro = validarDadosRaça(req.body);
    if (erro) return res.status(400).json({ message: erro });
    const raça = await raçaModels.criar(dadosNormalizados(req.body));
    res.status(201).json(raça);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar raça" });
  }
}

export async function listarRaças(req, res) {
  try {
    const raças = await raçaModels.listarTudo();
    res.json(raças);
  } catch (error) {
    res.status(500).json({ message: "Erro ao listar raças" });
  }
}

export async function buscarRaça(req, res) {
  try {
    const id = validarId(req.params.id);
    if (!id) return res.status(400).json({ message: "ID inválido" });
    const raça = await raçaModels.buscarPorId(id);
    if (!raça) return res.status(404).json({ message: "Raça não encontrada" });
    res.json(raça);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar raça" });
  }
}

export async function atualizarRaça(req, res) {
  try {
    const id = validarId(req.params.id);
    if (!id) return res.status(400).json({ message: "ID inválido" });
    const erro = validarDadosRaça(req.body, true);
    if (erro) return res.status(400).json({ message: erro });
    const raça = await raçaModels.atualizar(id, dadosNormalizados(req.body));
    res.json(raça);
  } catch (error) {
    if (error?.code === "P2025") {
      return res.status(404).json({ message: "Raça não encontrada" });
    }
    res.status(500).json({ message: "Erro ao atualizar raça" });
  }
}

export async function excluirRaça(req, res) {
  try {
    const id = validarId(req.params.id);
    if (!id) return res.status(400).json({ message: "ID inválido" });
    await raçaModels.deletar(id);
    res.json({ message: "Raça excluída com sucesso" });
  } catch (error) {
    if (error?.code === "P2025") {
      return res.status(404).json({ message: "Raça não encontrada" });
    }
    res.status(500).json({ message: "Erro ao excluir raça" });
  }
}
