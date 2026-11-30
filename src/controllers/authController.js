import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as usuarioModels from "../models/usuarioModels.js";

function validarEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function cadastrar(req, res) {
  try {
    const { nome, email, senha } = req.body ?? {};

    if (typeof nome !== "string" || !nome.trim()) {
      return res.status(400).json({ message: "Nome inválido" });
    }
    if (!validarEmail(email)) {
      return res.status(400).json({ message: "Email inválido" });
    }
    if (typeof senha !== "string" || senha.length < 6) {
      return res.status(400).json({ message: "Senha deve ter pelo menos 6 caracteres" });
    }

    const emailNormalizado = email.trim().toLowerCase();
    const usuarioExistente = await usuarioModels.buscarPorEmail(emailNormalizado);
    if (usuarioExistente) {
      return res.status(409).json({ message: "Email já cadastrado" });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await usuarioModels.criar({
      nome: nome.trim(),
      email: emailNormalizado,
      senha: senhaHash,
    });

    const { senha: _senha, ...usuarioSemSenha } = usuario;
    return res.status(201).json(usuarioSemSenha);
  } catch (error) {
    if (error?.code === "P2002") {
      return res.status(409).json({ message: "Email já cadastrado" });
    }
    return res.status(500).json({ message: "Erro ao cadastrar usuário" });
  }
}

export async function login(req, res) {
  try {
    const { email, senha } = req.body ?? {};
    if (!validarEmail(email) || typeof senha !== "string") {
      return res.status(401).json({ message: "Email ou senha incorretos" });
    }

    const usuario = await usuarioModels.buscarPorEmail(email.trim().toLowerCase());
    if (!usuario) {
      return res.status(401).json({ message: "Email ou senha incorretos" });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) {
      return res.status(401).json({ message: "Email ou senha incorretos" });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    return res.json({ token });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao realizar login" });
  }
}
