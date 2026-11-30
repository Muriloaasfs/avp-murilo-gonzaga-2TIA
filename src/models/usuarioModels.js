import prisma from "../config/prisma.js";

export function buscarPorEmail(email) {
  return prisma.user.findUnique({
    where: { email },
  });
}

export function criar({ nome, email, senha }) {
  return prisma.user.create({
    data: { nome, email, senha },
  });
}
