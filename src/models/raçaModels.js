import prisma from "../config/prisma.js";

export function criar(dados) {
  return prisma.raca.create({
    data: dados,
  });
}


export function listarTudo() {
    return prisma.raca.findMany({
        orderBy: {
            id:"asc"
        }
    });
}

export function buscarPorId(id) {
    return prisma.raca.findUnique({
        where: {
            id
        }
    });
}

export function atualizar(id, dados) {
    return prisma.raca.update({
        where: {
            id
        },
        data: dados
    });
}

export function deletar(id) {
    return prisma.raca.delete({
        where: {
            id
        }
    });
}
