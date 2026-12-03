# Diagrama de Casos de Uso (UML)

Ator principal: **Bibliotecário** (opera a API pelo Swagger, Postman ou outro cliente HTTP). A API não possui autenticação no MVP.

```mermaid
flowchart LR
    B([Bibliotecário])

    subgraph Sistema["API da Biblioteca Escolar"]
        UC1(Cadastrar livro)
        UC2(Consultar / filtrar livros)
        UC3(Atualizar livro)
        UC4(Remover livro)
        UC5(Cadastrar usuário)
        UC6(Consultar / filtrar usuários)
        UC7(Atualizar usuário)
        UC8(Remover usuário)
        UC9(Realizar empréstimo)
        UC10(Registrar devolução)
        UC11(Consultar empréstimos)
        V1(Validar regras do empréstimo)
        V2(Calcular prazo por tipo de usuário)
    end

    B --- UC1 & UC2 & UC3 & UC4
    B --- UC5 & UC6 & UC7 & UC8
    B --- UC9 & UC10 & UC11
    UC9 -. include .-> V1
    UC9 -. include .-> V2
```

## Descrição resumida dos principais casos de uso

| Caso de uso | Pré-condição | Fluxo principal | Fluxos alternativos |
|---|---|---|---|
| Realizar empréstimo | Livro e usuário cadastrados | Informa `livroId` e `usuarioId`; o sistema valida as regras, calcula o prazo, cria o empréstimo e decrementa o estoque | 404 livro/usuário inexistente; 422 usuário bloqueado por atraso, limite de 3 atingido ou livro sem exemplares |
| Registrar devolução | Empréstimo em aberto | O sistema marca o empréstimo como devolvido e incrementa o estoque do livro | 404 empréstimo inexistente; 422 empréstimo já devolvido |
| Cadastrar livro / usuário | Dados válidos | Valida com Zod e persiste | 400 dados inválidos; 409 ISBN, matrícula ou e-mail duplicado |
| Remover livro / usuário | Cadastro existente | Remove o registro | 404 inexistente; 409 possui empréstimos vinculados |
