# Evidência de TDD

**Funcionalidade desenvolvida com TDD:** regra "usuário com devolução atrasada não pode pegar novo livro" (`EmprestimoService.realizarEmprestimo`).

Ciclo (cada passo deve ser um commit separado no projeto — ver `docs/guia-git-equipe.md`):

1. 🔴 **Vermelho** — escrever em `tests/application/EmprestimoService.test.js` o teste *"bloqueia usuário com devolução atrasada"*. Rodar `npm test`: falha, pois o service ainda não verifica atrasos.
   Commit sugerido: `test: adiciona teste da regra de bloqueio por atraso (red)`
2. 🟢 **Verde** — implementar o mínimo em `EmprestimoService`: `if (emAberto.some(e => e.estaAtrasado(agora))) throw new BusinessRuleError(...)`. Rodar `npm test`: passa.
   Commit sugerido: `feat: bloqueia novo empréstimo para usuário com atraso (green)`
3. 🔵 **Refatoração** — extrair `Emprestimo.estaAtrasado()` (Information Expert), injetar o `clock` para tornar o teste determinístico e adicionar `_sincronizarAtrasos`. Testes continuam verdes.
   Commit sugerido: `refactor: move cálculo de atraso para a entidade Emprestimo`

O mesmo ciclo vale para o limite de 3 empréstimos simultâneos.

> **Atenção:** o histórico do Git é a prova do TDD. Ao subir o projeto, refaçam esses commits na ordem acima (ou ao menos o teste antes da implementação de uma feature nova) para que o professor consiga verificar.
