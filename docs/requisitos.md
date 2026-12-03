# Documento de Requisitos

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF01 | Cadastrar, listar (filtros `categoria` e `titulo`), buscar, atualizar e remover livros. |
| RF02 | Cadastrar, listar (filtro `tipo`), buscar, atualizar e remover usuários (aluno ou professor). |
| RF03 | Realizar empréstimo de um livro para um usuário. |
| RF04 | Registrar a devolução de um empréstimo. |
| RF05 | Listar empréstimos (filtros `status`, `usuarioId`, `livroId`) e buscar por id. |
| RF06 | Atualizar automaticamente para `atrasado` os empréstimos vencidos ao consultar ou ao tentar novo empréstimo. |

## Regras de negócio

| ID | Regra |
|---|---|
| RN01 | Um usuário não pode ter mais de 3 empréstimos simultâneos (ativos ou atrasados). |
| RN02 | Prazo de devolução: 14 dias para professores e 7 dias para alunos. |
| RN03 | Usuário com devolução atrasada fica bloqueado para novos empréstimos. |
| RN04 | Emprestar decrementa a quantidade disponível; devolver incrementa. Sem exemplares, o empréstimo é recusado. |
| RN05 | ISBN, matrícula e e-mail são únicos. |
| RN06 | Não é possível remover livro ou usuário com empréstimos vinculados. |

## Requisitos não funcionais

| ID | Requisito |
|---|---|
| RNF01 | API RESTful em Node.js 18+ com Express, persistência em SQLite via Prisma. |
| RNF02 | Arquitetura em camadas (Clean Architecture) com injeção de dependências. |
| RNF03 | Validação de entrada com Zod e tratamento centralizado de erros, com códigos 200, 201, 204, 400, 404, 409, 422 e 500. |
| RNF04 | Documentação interativa com Swagger em `/api-docs`. |
| RNF05 | Testes automatizados com Jest, cobertura mínima de 40%. |
| RNF06 | Código padronizado com ESLint e Prettier. |
