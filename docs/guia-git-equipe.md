# Guia de Git/GitHub

Integrante: **Gabriel da Silva Braga** — 2023020063

## Fluxo
```bash
git checkout -b feature/criar-livro
git add . && git commit -m "feat: endpoint de criação de livro"
git push -u origin feature/criar-livro
# abrir Pull Request no GitHub e fazer o merge na main
```
Branches sugeridas: `feature/entidades`, `feature/crud-livros`, `feature/crud-usuarios`, `feature/emprestimos`, `feature/testes-emprestimo`, `feature/swagger`, `docs/uml`, `docs/readme`.

## Checklist final
- [ ] `git log` com commits do TDD em ordem (test, feat, refactor)
- [ ] `npm test` e `npm run test:coverage` passando
- [ ] `/api-docs` abre com todos os endpoints
- [ ] Clone do zero + `npm install && npx prisma db push && npm start` funciona
- [ ] Proposta assinada e cronograma com datas
