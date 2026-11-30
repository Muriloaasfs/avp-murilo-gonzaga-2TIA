import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client.js";

function lerConfigBanco() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Variável DATABASE_URL não definida. Crie o arquivo .env a partir do .env.example.");
  }

  const url = new URL(process.env.DATABASE_URL);

  return {
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionLimit: 5,
  };
}

// Instância única: o Node reaproveita este módulo em todos os imports.
const adapter = new PrismaMariaDb(lerConfigBanco());
const prisma = new PrismaClient({ adapter });

export default prisma;