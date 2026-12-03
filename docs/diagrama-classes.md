# Diagrama de Classes (UML)

Renderiza automaticamente no GitHub (Mermaid). Para exportar como imagem/PDF: cole o bloco em <https://mermaid.live> ou redesenhe no draw.io.

```mermaid
classDiagram
    direction LR

    class Livro {
        +int id
        +string titulo
        +string autor
        +string isbn
        +string categoria
        +int quantidadeDisponivel
        +temExemplarDisponivel() bool
        +emprestarExemplar() void
        +devolverExemplar() void
    }
    class Usuario {
        +int id
        +string nome
        +string matricula
        +string email
        +string tipo  «aluno | professor»
    }
    class Emprestimo {
        +int id
        +int livroId
        +int usuarioId
        +Date dataEmprestimo
        +Date dataPrevistaDevolucao
        +Date dataDevolucao
        +string status  «ativo | atrasado | devolvido»
        +estaEmAberto() bool
        +estaAtrasado(agora) bool
        +atualizarStatus(agora) bool
        +devolver(agora) void
    }

    Usuario "1" --> "0..*" Emprestimo : realiza
    Livro "1" --> "0..*" Emprestimo : é emprestado em

    class PrazoStrategy {
        <<interface>>
        +calcularDataDevolucao(data) Date
    }
    class PrazoAlunoStrategy { +calcularDataDevolucao(data) Date  «7 dias» }
    class PrazoProfessorStrategy { +calcularDataDevolucao(data) Date  «14 dias» }
    PrazoStrategy <|.. PrazoAlunoStrategy
    PrazoStrategy <|.. PrazoProfessorStrategy

    class EmprestimoFactory {
        <<abstract>>
        +criar(dados) Emprestimo
        #criarPrazoStrategy() PrazoStrategy
    }
    class EmprestimoAlunoFactory { #criarPrazoStrategy() PrazoStrategy }
    class EmprestimoProfessorFactory { #criarPrazoStrategy() PrazoStrategy }
    class EmprestimoFactoryRegistry { +obter(tipoUsuario) EmprestimoFactory }
    EmprestimoFactory <|-- EmprestimoAlunoFactory
    EmprestimoFactory <|-- EmprestimoProfessorFactory
    EmprestimoFactory ..> PrazoStrategy : usa
    EmprestimoFactory ..> Emprestimo : cria
    EmprestimoFactoryRegistry o-- EmprestimoFactory

    class EmprestimoService {
        +realizarEmprestimo(dados) Emprestimo
        +devolver(id) Emprestimo
        +listar(filtros) Emprestimo[]
        +buscarPorId(id) Emprestimo
    }
    class LivroService
    class UsuarioService
    EmprestimoService --> EmprestimoFactoryRegistry
    EmprestimoService ..> IEmprestimoRepository
    EmprestimoService ..> ILivroRepository
    EmprestimoService ..> IUsuarioRepository
    LivroService ..> ILivroRepository
    UsuarioService ..> IUsuarioRepository

    class ILivroRepository { <<interface>> }
    class IUsuarioRepository { <<interface>> }
    class IEmprestimoRepository { <<interface>> }
    class PrismaLivroRepository
    class PrismaUsuarioRepository
    class PrismaEmprestimoRepository
    ILivroRepository <|.. PrismaLivroRepository
    IUsuarioRepository <|.. PrismaUsuarioRepository
    IEmprestimoRepository <|.. PrismaEmprestimoRepository

    class PrismaSingleton {
        -instance$ PrismaClient
        +getInstance()$ PrismaClient
    }
    PrismaLivroRepository ..> PrismaSingleton
```
