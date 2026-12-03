/** Especificação OpenAPI 3.0 da API. `npm run swagger` grava o resultado em swagger.json. */
const ref = (n) => ({ $ref: `#/components/schemas/${n}` });
const json = (schema, example) => ({ 'application/json': { schema, ...(example && { example }) } });
const erro = (descricao, exemplo) => ({ description: descricao, content: json(ref('Erro'), exemplo) });
const idParam = { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } };

const r400 = erro('Dados de entrada inválidos', {
  erro: 'Dados de entrada inválidos',
  detalhes: [{ campo: 'body.titulo', mensagem: 'Required' }],
});
const r404 = (m) => erro(m, { erro: m });
const r500 = erro('Erro interno do servidor', { erro: 'Erro interno do servidor' });

const livroExemplo = {
  titulo: 'Dom Casmurro',
  autor: 'Machado de Assis',
  isbn: '9788535911664',
  categoria: 'Romance',
  quantidadeDisponivel: 3,
};
const usuarioExemplo = {
  nome: 'Maria Silva',
  matricula: '2024001',
  email: 'maria@escola.com',
  tipo: 'aluno',
};

function crud({ tag, singular, plural, schema, body, exemplo, queryParams }) {
  const comId = { parameters: [idParam] };
  return {
    [`/${plural}`]: {
      get: {
        tags: [tag],
        summary: `Lista ${plural}`,
        description: `Retorna todos os registros de ${singular}, com filtros opcionais.`,
        parameters: queryParams,
        responses: {
          200: { description: 'Lista retornada', content: json({ type: 'array', items: ref(schema) }) },
          400: r400,
          500: r500,
        },
      },
      post: {
        tags: [tag],
        summary: `Cria ${singular}`,
        requestBody: { required: true, content: json(ref(body), exemplo) },
        responses: {
          201: { description: 'Criado', content: json(ref(schema), { id: 1, ...exemplo }) },
          400: r400,
          409: erro('Registro duplicado', { erro: 'Registro duplicado' }),
          500: r500,
        },
      },
    },
    [`/${plural}/{id}`]: {
      get: {
        tags: [tag],
        summary: `Busca ${singular} por id`,
        ...comId,
        responses: {
          200: { description: 'Encontrado', content: json(ref(schema), { id: 1, ...exemplo }) },
          400: r400,
          404: r404(`${singular} não encontrado`),
          500: r500,
        },
      },
      put: {
        tags: [tag],
        summary: `Atualiza ${singular}`,
        ...comId,
        requestBody: { required: true, content: json(ref(body), exemplo) },
        responses: {
          200: { description: 'Atualizado', content: json(ref(schema), { id: 1, ...exemplo }) },
          400: r400,
          404: r404(`${singular} não encontrado`),
          409: erro('Registro duplicado', { erro: 'Registro duplicado' }),
          500: r500,
        },
      },
      delete: {
        tags: [tag],
        summary: `Remove ${singular}`,
        ...comId,
        responses: {
          204: { description: 'Removido (sem corpo)' },
          400: r400,
          404: r404(`${singular} não encontrado`),
          409: erro('Registro possui vínculos', { erro: 'Registro possui vínculos (empréstimos) e não pode ser removido' }),
          500: r500,
        },
      },
    },
  };
}

const emprestimoExemplo = {
  id: 1,
  livroId: 1,
  usuarioId: 1,
  dataEmprestimo: '2026-11-05T12:00:00.000Z',
  dataPrevistaDevolucao: '2026-11-12T12:00:00.000Z',
  dataDevolucao: null,
  status: 'ativo',
};

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'API da Biblioteca Escolar',
    version: '1.0.0',
    description: 'Gerenciamento de livros, usuários e empréstimos de uma biblioteca escolar.',
  },
  servers: [{ url: 'http://localhost:3000' }],
  tags: [{ name: 'Livros' }, { name: 'Usuários' }, { name: 'Empréstimos' }],
  paths: {
    ...crud({
      tag: 'Livros',
      singular: 'Livro',
      plural: 'livros',
      schema: 'Livro',
      body: 'LivroInput',
      exemplo: livroExemplo,
      queryParams: [
        { name: 'categoria', in: 'query', schema: { type: 'string' }, example: 'Romance' },
        { name: 'titulo', in: 'query', schema: { type: 'string' }, example: 'Dom' },
      ],
    }),
    ...crud({
      tag: 'Usuários',
      singular: 'Usuário',
      plural: 'usuarios',
      schema: 'Usuario',
      body: 'UsuarioInput',
      exemplo: usuarioExemplo,
      queryParams: [
        { name: 'tipo', in: 'query', schema: { type: 'string', enum: ['aluno', 'professor'] } },
      ],
    }),
    '/emprestimos': {
      get: {
        tags: ['Empréstimos'],
        summary: 'Lista empréstimos',
        description: 'Atualiza para "atrasado" os empréstimos vencidos antes de retornar.',
        parameters: [
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['ativo', 'devolvido', 'atrasado'] } },
          { name: 'usuarioId', in: 'query', schema: { type: 'integer' } },
          { name: 'livroId', in: 'query', schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Lista retornada', content: json({ type: 'array', items: ref('Emprestimo') }) },
          400: r400,
          500: r500,
        },
      },
      post: {
        tags: ['Empréstimos'],
        summary: 'Realiza um empréstimo',
        description:
          'Regras: máx. 3 empréstimos simultâneos; prazo de 7 dias (aluno) ou 14 dias (professor); bloqueado se houver devolução atrasada; exige exemplar disponível.',
        requestBody: { required: true, content: json(ref('EmprestimoInput'), { livroId: 1, usuarioId: 1 }) },
        responses: {
          201: { description: 'Empréstimo criado', content: json(ref('Emprestimo'), emprestimoExemplo) },
          400: r400,
          404: r404('Livro ou usuário não encontrado'),
          422: erro('Regra de negócio violada', {
            erro: 'Usuário possui devoluções atrasadas e está bloqueado para novos empréstimos',
          }),
          500: r500,
        },
      },
    },
    '/emprestimos/{id}': {
      get: {
        tags: ['Empréstimos'],
        summary: 'Busca empréstimo por id',
        parameters: [idParam],
        responses: {
          200: { description: 'Encontrado', content: json(ref('Emprestimo'), emprestimoExemplo) },
          400: r400,
          404: r404('Empréstimo não encontrado'),
          500: r500,
        },
      },
    },
    '/emprestimos/{id}/devolucao': {
      patch: {
        tags: ['Empréstimos'],
        summary: 'Registra a devolução',
        description: 'Marca o empréstimo como devolvido e incrementa a quantidade disponível do livro.',
        parameters: [idParam],
        responses: {
          200: {
            description: 'Devolvido',
            content: json(ref('Emprestimo'), { ...emprestimoExemplo, status: 'devolvido', dataDevolucao: '2026-11-08T12:00:00.000Z' }),
          },
          400: r400,
          404: r404('Empréstimo não encontrado'),
          422: erro('Empréstimo já devolvido', { erro: 'Este empréstimo já foi devolvido' }),
          500: r500,
        },
      },
    },
  },
  components: {
    schemas: {
      Erro: {
        type: 'object',
        properties: { erro: { type: 'string' }, detalhes: { type: 'array', items: { type: 'object' } } },
      },
      LivroInput: {
        type: 'object',
        required: ['titulo', 'autor', 'isbn', 'categoria', 'quantidadeDisponivel'],
        properties: {
          titulo: { type: 'string' },
          autor: { type: 'string' },
          isbn: { type: 'string', description: '10 ou 13 dígitos' },
          categoria: { type: 'string' },
          quantidadeDisponivel: { type: 'integer', minimum: 0 },
        },
      },
      Livro: {
        allOf: [{ type: 'object', properties: { id: { type: 'integer' } } }, ref('LivroInput')],
      },
      UsuarioInput: {
        type: 'object',
        required: ['nome', 'matricula', 'email', 'tipo'],
        properties: {
          nome: { type: 'string' },
          matricula: { type: 'string' },
          email: { type: 'string', format: 'email' },
          tipo: { type: 'string', enum: ['aluno', 'professor'] },
        },
      },
      Usuario: {
        allOf: [{ type: 'object', properties: { id: { type: 'integer' } } }, ref('UsuarioInput')],
      },
      EmprestimoInput: {
        type: 'object',
        required: ['livroId', 'usuarioId'],
        properties: { livroId: { type: 'integer' }, usuarioId: { type: 'integer' } },
      },
      Emprestimo: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          livroId: { type: 'integer' },
          usuarioId: { type: 'integer' },
          dataEmprestimo: { type: 'string', format: 'date-time' },
          dataPrevistaDevolucao: { type: 'string', format: 'date-time' },
          dataDevolucao: { type: 'string', format: 'date-time', nullable: true },
          status: { type: 'string', enum: ['ativo', 'devolvido', 'atrasado'] },
        },
      },
    },
  },
};
