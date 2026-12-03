# 📚 API da Biblioteca Escolar

API RESTful para gerenciar o empréstimo de livros de uma biblioteca escolar. Trabalho final da disciplina — Node.js, Express, Prisma/SQLite, Zod, Jest, Swagger — aplicando SOLID, padrões GoF/GRASP, Clean Architecture, DDD e TDD.

## Integrantes
- **Gabriel da Silva Braga** — 2023020063

## Tema e regras de negócio
Entidades: **Livro** (título, autor, ISBN, categoria, quantidade disponível), **Usuário** (nome, matrícula, e-mail, tipo aluno/professor) e **Empréstimo** (livro, usuário, datas, status ativo/atrasado/devolvido).

1. Um usuário não pode ter mais de **3 empréstimos simultâneos** (ativos ou atrasados).
2. **Professores têm 14 dias** de prazo; **alunos, 7 dias**.
3. Usuário com **devolução atrasada é bloqueado** para novos empréstimos.
4. Ao **devolver**, a quantidade disponível do livro é incrementada; ao emprestar, decrementada. Sem exemplares, o empréstimo é recusado.
5. ISBN, matrícula e e-mail são únicos. Empréstimos vencidos passam a `atrasado` automaticamente ao serem consultados ou ao tentar novo empréstimo.

## Endpoints (resumo)
| Método | Rota | Descrição |
|---|---|---|
| GET/POST | `/livros` | Lista (filtros `categoria`, `titulo`) / cria |
| GET/PUT/DELETE | `/livros/:id` | Busca / atualiza / remove |
| GET/POST | `/usuarios` | Lista (filtro `tipo`) / cria |
| GET/PUT/DELETE | `/usuarios/:id` | Busca / atualiza / remove |
| GET/POST | `/emprestimos` | Lista (filtros `status`, `usuarioId`, `livroId`) / realiza empréstimo |
| GET | `/emprestimos/:id` | Busca |
| PATCH | `/emprestimos/:id/devolucao` | Registra devolução |

Códigos: 200, 201, 204, 400 (validação), 404, 409 (duplicidade/vínculos), 422 (regra de negócio), 500.

## Padrões de projeto aplicados
| Padrão | Onde | Por quê |
|---|---|---|
| **Singleton** (GoF) | `infrastructure/database/prismaClient.js` | Uma única instância/conexão do Prisma |
| **Factory Method** (GoF) | `domain/factories/*` | Cria empréstimos conforme o tipo de usuário sem `if/else` no service |
| **Strategy** (GoF) | `domain/strategies/*` | Algoritmo de prazo intercambiável (aluno 7d / professor 14d) |
| **Repository** (GRASP/DDD) | `domain/repositories` + `infrastructure/repositories` | Abstrai o acesso a dados e permite mocks |
| **Information Expert / Controller / Low Coupling** (GRASP) | entidades, controllers, container | Responsabilidade com quem tem a informação |

Justificativas completas: [`docs/padroes-de-projeto.md`](docs/padroes-de-projeto.md).

## Como rodar
Requisitos: Node.js 18+.
```bash
npm install                 # instala dependências e gera o Prisma Client
cp .env.example .env        # (Windows: copy .env.example .env)
npx prisma db push          # cria o banco SQLite local
npm run db:seed             # (opcional) dados de exemplo
npm start                   # http://localhost:3000   (ou npm run dev)
```

## Como rodar os testes
```bash
npm test                    # testes unitários e de rotas
npm run test:coverage       # relatório de cobertura (mínimo exigido: 40%)
npm run lint                # ESLint
npm run format              # Prettier
```
Os testes de regra de negócio usam mocks (`jest.fn`) dos repositories; os testes de rota usam repositórios em memória + Supertest, sem precisar de banco.

## Documentação Swagger
Com a API rodando: **http://localhost:3000/api-docs**. O arquivo `swagger.json` é gerado por `npm run swagger` a partir de `src/docs/openapi.js`.

## Documentação de projeto
- [Requisitos](docs/requisitos.md)
- [Casos de uso (UML)](docs/casos-de-uso.md)
- [Diagrama de classes (UML)](docs/diagrama-classes.md)
- [Diagrama de sequência (UML)](docs/diagrama-sequencia.md)
- [Diagrama de arquitetura](docs/diagrama-arquitetura.md)
- [Justificativa dos padrões e SOLID](docs/padroes-de-projeto.md)
- [Evidência de TDD](docs/tdd.md)
- [Guia de Git](docs/guia-git-equipe.md)

## Estrutura de pastas
```
biblioteca-api/
├── prisma/                  # schema.prisma e seed
├── src/
│   ├── domain/              # núcleo (DDD), sem dependência de framework
│   │   ├── entities/        # Livro, Usuario, Emprestimo
│   │   ├── strategies/      # Strategy de prazo
│   │   ├── factories/       # Factory Method de empréstimo
│   │   ├── repositories/    # contratos (interfaces) dos repositories
│   │   └── errors/          # erros de domínio/HTTP
│   ├── application/services/ # casos de uso / regras de negócio
│   ├── infrastructure/      # Prisma (Singleton) e repositories concretos
│   ├── interfaces/          # controllers, routes, middlewares, validators (Zod)
│   ├── docs/openapi.js      # especificação Swagger
│   ├── container.js         # injeção de dependências (composition root)
│   ├── app.js               # configuração do Express
│   └── server.js            # bootstrap
├── tests/                   # domain, application, interfaces, helpers
├── scripts/gerar-swagger.js
├── swagger.json
├── jest.config.js · .eslintrc.json · .prettierrc · .gitignore · .env.example
└── docs/
```
