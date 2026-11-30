import { Router } from "express";
import { cadastrar, login } from "../controllers/authController.js";

const router = Router();

/**
 * @swagger
 * /auth/cadastro:
 *   post:
 *     tags: [Autenticação]
 *     summary: Cadastra um usuário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/NovoUsuario' }
 *     responses:
 *       201:
 *         description: Usuário cadastrado.
 *       400:
 *         description: Dados inválidos.
 *         content:
 *           application/json:
 *             example: { message: "Nome inválido" }
 *       409:
 *         description: Email já cadastrado.
 *         content:
 *           application/json:
 *             example: { message: "Email já cadastrado" }
 */
router.post("/cadastro", cadastrar);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Autenticação]
 *     summary: Realiza login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LoginUsuario' }
 *     responses:
 *       200:
 *         description: Login realizado.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Token' }
 *       401:
 *         description: Credenciais incorretas.
 *         content:
 *           application/json:
 *             example: { message: "Email ou senha incorretos" }
 */
router.post("/login", login);

export default router;
