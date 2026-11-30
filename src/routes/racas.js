import { Router } from "express";
import { autenticar } from "../middlewares/autenticar.js";
import {
  listarRaças,
  buscarRaça,
  criarRaça,
  atualizarRaça,
  excluirRaça,
} from "../controllers/raçasController.js";

const router = Router();

/**
 * @swagger
 * /racas:
 *   get:
 *     tags: [Raças de Gatos]
 *     summary: Lista todas as raças
 *     description: Retorna a lista de raças cadastradas.
 *     responses:
 *       200:
 *         description: Lista retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Raca' }
 */
router.get("/", listarRaças);

/**
 * @swagger
 * /racas/{id}:
 *   get:
 *     tags: [Raças de Gatos]
 *     summary: Busca uma raça pelo ID
 *     description: Retorna uma raça cadastrada usando seu ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Raça encontrada.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Raca' }
 *       404:
 *         description: Raça não encontrada.
 *         content:
 *           application/json:
 *             example: { message: "Raça não encontrada" }
 */
router.get("/:id", buscarRaça);

/**
 * @swagger
 * /racas:
 *   post:
 *     tags: [Raças de Gatos]
 *     summary: Cadastra uma raça
 *     description: Cria uma nova raça usando os dados enviados.
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/NovaRaca' }
 *           example: { nome: "Siamês", origem: "Tailândia", temperamento: "Sociável e ativo", pelagem: "Curta", tamanho: "Médio", expectativaVidaAnos: 18 }
 *     responses:
 *       201:
 *         description: Raça cadastrada.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Raca' }
 *       400:
 *         description: Dados inválidos.
 *         content:
 *           application/json:
 *             example: { message: "Envie apenas os campos permitidos e preencha todos os campos como texto" }
 *       401:
 *         description: Token ausente ou inválido.
 */
router.post("/", autenticar, criarRaça);

/**
 * @swagger
 * /racas/{id}:
 *   patch:
 *     tags: [Raças de Gatos]
 *     summary: Atualiza uma raça
 *     description: Altera um ou mais dados da raça.
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/AtualizacaoRaca' }
 *           example: { temperamento: "Muito carinhoso" }
 *     responses:
 *       200:
 *         description: Raça atualizada.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Raca' }
 *             example: { id: 1, nome: "Siamês", origem: "Tailândia", temperamento: "Muito carinhoso", pelagem: "Curta", tamanho: "Médio", expectativaVidaAnos: 18 }
 *       400:
 *         description: Dados inválidos.
 *         content:
 *           application/json:
 *             example: { message: "Envie pelo menos um campo válido preenchido como texto" }
 *       401:
 *         description: Token ausente ou inválido.
 *       404:
 *         description: Raça não encontrada.
 */
router.patch("/:id", autenticar, atualizarRaça);

/**
 * @swagger
 * /racas/{id}:
 *   delete:
 *     tags: [Raças de Gatos]
 *     summary: Exclui uma raça
 *     description: Remove uma raça usando seu ID.
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Raça excluída.
 *         content:
 *           application/json:
 *             example: { message: "Raça excluída com sucesso" }
 *       401:
 *         description: Token ausente ou inválido.
 *       404:
 *         description: Raça não encontrada.
 */
router.delete("/:id", autenticar, excluirRaça);

export default router;