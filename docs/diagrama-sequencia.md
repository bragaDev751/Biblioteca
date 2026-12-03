# Diagrama de Sequência — Realizar Empréstimo

Fluxo de `POST /emprestimos`, seguindo o código de `EmprestimoService.realizarEmprestimo`.

```mermaid
sequenceDiagram
    actor B as Bibliotecário
    participant R as Routes + validate (Zod)
    participant C as EmprestimoController
    participant S as EmprestimoService
    participant UR as IUsuarioRepository
    participant LR as ILivroRepository
    participant ER as IEmprestimoRepository
    participant FR as EmprestimoFactoryRegistry
    participant F as EmprestimoFactory (aluno/professor)
    participant L as Livro

    B->>R: POST /emprestimos {livroId, usuarioId}
    R->>R: valida corpo (400 se inválido)
    R->>C: criar(req, res)
    C->>S: realizarEmprestimo({livroId, usuarioId})
    S->>UR: buscarPorId(usuarioId)
    UR-->>S: usuario (ou 404)
    S->>LR: buscarPorId(livroId)
    LR-->>S: livro (ou 404)
    S->>ER: buscarEmAbertoPorUsuario(usuarioId)
    ER-->>S: empréstimos em aberto
    S->>S: sincroniza atrasos (ativo -> atrasado)
    alt possui atraso ou limite de 3 atingido
        S-->>C: BusinessRuleError
        C-->>B: 422
    else pode emprestar
        S->>L: emprestarExemplar()
        Note over L: lança erro se não houver exemplares
        S->>FR: obter(usuario.tipo)
        FR-->>S: fábrica concreta
        S->>F: criar({livroId, usuarioId, dataEmprestimo})
        F-->>S: Emprestimo (prazo via Strategy)
        S->>ER: criar(emprestimo)
        S->>LR: atualizar(livro)
        S-->>C: emprestimo criado
        C-->>B: 201 Created
    end
```
