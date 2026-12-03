# Diagrama de Arquitetura (Pacotes / Camadas)

```mermaid
flowchart TB
    Cliente([Cliente HTTP / Postman / Swagger UI])

    subgraph interfaces["interfaces (Routes, Controllers, Middlewares, Validators)"]
        direction LR
        Routes --> Validate["validate (Zod)"] --> Controllers
        Erros["errorHandler"]
    end

    subgraph application["application (Services / Use Cases)"]
        Services["LivroService · UsuarioService · EmprestimoService"]
    end

    subgraph domain["domain (DDD) — sem dependência de framework"]
        Entities["entities: Livro · Usuario · Emprestimo"]
        Patterns["strategies + factories (GoF)"]
        Contracts["repositories: ILivroRepository · IUsuarioRepository · IEmprestimoRepository"]
        Errors["errors"]
    end

    subgraph infrastructure["infrastructure"]
        Repos["Prisma*Repository"]
        Singleton["PrismaSingleton (GoF Singleton)"]
        DB[(SQLite)]
    end

    Container["container.js (Composition Root — injeção de dependências)"]

    Cliente --> Routes
    Controllers --> Services
    Services --> Entities
    Services --> Patterns
    Services --> Contracts
    Repos -. implementa .-> Contracts
    Repos --> Singleton --> DB
    Container -. instancia e injeta .-> Controllers
    Container -. instancia e injeta .-> Services
    Container -. instancia e injeta .-> Repos
```

**Regra de dependência:** as setas apontam para dentro. `domain` não conhece ninguém; `application` conhece apenas `domain`; `infrastructure` e `interfaces` dependem de `application`/`domain`. Quem monta tudo é o `container.js`.
