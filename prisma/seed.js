require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.livro.createMany({
    data: [
      { titulo: 'Dom Casmurro', autor: 'Machado de Assis', isbn: '9788535911664', categoria: 'Romance', quantidadeDisponivel: 3 },
      { titulo: 'Clean Code', autor: 'Robert C. Martin', isbn: '9780132350884', categoria: 'Tecnologia', quantidadeDisponivel: 2 },
    ],
  });
  await prisma.usuario.createMany({
    data: [
      { nome: 'Maria Silva', matricula: '2024001', email: 'maria@escola.com', tipo: 'aluno' },
      { nome: 'João Souza', matricula: 'P001', email: 'joao@escola.com', tipo: 'professor' },
    ],
  });
}
main().finally(() => prisma.$disconnect());
