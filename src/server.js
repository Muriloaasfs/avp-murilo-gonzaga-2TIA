import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import racasRouter from "./routes/racas.js";
import authRouter from "./routes/auth.js";
import swaggerSpec from "./config/swagger.js";
import prisma from "./config/prisma.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/racas", racasRouter);
app.use("/auth", authRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.json({ mensagem: "API de Raças de Gatos funcionando!" });
});

try {
  await prisma.$connect();

  console.log("Banco de dados conectado com sucesso!");
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
    console.log(`Documentação em http://localhost:${port}/api-docs`);
  });
} catch (error) {
  console.error("Erro ao iniciar o servidor:", error);
  await prisma.$disconnect();
  process.exitCode = -1;
}
