## Identificação da Equipe

**Disciplina:** Programação para Dispositivos Móveis  
**Período:** 2026.2  
**Projeto:** Maneja Lite  
**Equipe:** 03

| Nome completo                     | Matrícula | Turma | Turno | GitHub                                                   |
| --------------------------------- | --------- | ----- | ----- | -------------------------------------------------------- |
| Antonio Felipe Lima Rodrigues     | 565195    | 01A   | Tarde | [@ifelipelima](https://github.com/ifelipelima)           |
| Carlos Eduardo Alves de Almeida   | 568109    | 01A   | Tarde | [@EduardoAlmeida10](https://github.com/EduardoAlmeida10) |
| Francisco Henrique Nunes da Silva | 566487    | 01A   | Tarde | [@fco-henrique](https://github.com/fco-henrique)         |
| Lizandra Mara de Souza Pinheiro   | 566175    | 01A   | Tarde | [@lizandrapinheiro](https://github.com/lizandrapinheiro) |
| Tobias Alves Couras               | 565022    | 01A   | Tarde | [@TobiasTac](https://github.com/TobiasTac)               |

### Descrição do projeto

O Maneja Lite é uma aplicação mobile voltada ao gerenciamento simplificado de pastejo, destinada a produtores rurais e responsáveis pelo manejo de grupos de animais em propriedades rurais.

O projeto busca facilitar o acompanhamento da ocupação dos terrenos, a organização dos grupos de animais e o controle dos períodos de descanso das áreas utilizadas para pastejo.

Por meio da aplicação, o usuário poderá cadastrar grupos de animais e terrenos, acompanhar a disponibilidade das áreas, registrar movimentações e consultar o histórico de ocupações.

Como exemplo de utilização, um produtor poderá selecionar um grupo de animais, identificar um terreno disponível e registrar sua entrada na área. Após a saída do grupo, o sistema permitirá acompanhar o período de descanso do terreno antes de uma nova ocupação.

A aplicação mobile será integrada à API REST desenvolvida na Etapa 1 da disciplina, permitindo a realização de operações sobre dados persistidos.

### API REST

A aplicação consumirá a API REST desenvolvida na primeira etapa do projeto.

**Repositório:** [maneja-lite-api](https://github.com/Leafth/maneja-lite-api)

#### Tecnologias

- Node.js
- Express
- Prisma ORM
- SQLite

#### Execução

As instruções de instalação, configuração das variáveis de ambiente, migração do banco de dados e execução da API estão disponíveis na documentação do repositório do backend.

A API deverá estar em execução e acessível ao dispositivo utilizado para executar a aplicação mobile.

#### Entidades

| Entidade | Principais atributos | Responsabilidade |
| --- | --- | --- |
| Usuário | `id`, `nome`, `email`, `senha`| Identificar o usuário e permitir a autenticação. |
| Grupo | `id`, `nome`, `quantidade` | Representar um grupo e sua quantidade de animais. |
| Terreno | `id`, `nome`, `periodoDescanso`, `status`, `disponivelEm` | Representar uma área de pastejo e indicar sua disponibilidade. |
| Ocupação | `id`, `grupoId`, `terrenoId`, `dataEntrada`, `dataSaida`, `descansoAte` | Registrar a entrada e a saída de um grupo em um terreno e o fim do descanso associado à ocupação. |

#### Endpoints

A API local usa a base `http://localhost:3000/api`. As rotas protegidas recebem o cabeçalho `Authorization: Bearer <token>`. Login e cadastro são públicos. Nos exemplos, substitua os IDs pelos valores retornados pela API. Algumas respostas mostram apenas os campos principais.

| Método | Rota | Finalidade | Exemplo de entrada | Exemplo de resposta |
| --- | --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Cadastrar usuário | `{"nome":"Ana","email":"ana@example.com","senha":"exemplo123"}` | `201` · `{"id":"<usuarioId>","nome":"Ana","email":"ana@example.com"}` |
| `POST` | `/api/auth/login` | Entrar e obter um JWT | `{"email":"ana@example.com","senha":"exemplo123"}` | `200` · `{"token":"<jwt>","usuario":{"id":"<usuarioId>","nome":"Ana","email":"ana@example.com"}}` |
| `GET` | `/api/auth/me` | Consultar o perfil autenticado | Cabeçalho Bearer, sem corpo | `200` · `{"id":"<usuarioId>","nome":"Ana","email":"ana@example.com"}` |
| `GET` | `/api/resumo` | Consultar os totais do manejo | Sem corpo | `200` · `{"terrenos":1,"grupos":1,"animais":12}` |
| `GET` | `/api/grupos` | Listar grupos | Sem corpo | `200` · `[{"id":"<grupoId>","nome":"Lote A","quantidade":12}]` |
| `GET` | `/api/grupos/:id` | Consultar um grupo | `:id` do grupo | `200` · `{"id":"<grupoId>","nome":"Lote A","quantidade":12}` |
| `POST` | `/api/grupos` | Cadastrar grupo | `{"nome":"Lote A","quantidade":12}` | `201` · `{"id":"<grupoId>","nome":"Lote A","quantidade":12}` |
| `PATCH` | `/api/grupos/:id` | Editar grupo | `:id` do grupo e `{"quantidade":14}` | `200` · `{"id":"<grupoId>","nome":"Lote A","quantidade":14}` |
| `DELETE` | `/api/grupos/:id` | Inativar grupo | `:id` do grupo, sem corpo | `204` · Sem corpo |
| `GET` | `/api/terrenos` | Listar terrenos | Sem corpo | `200` · `[{"id":"<terrenoId>","nome":"Pasto Norte","periodoDescanso":21,"status":"DISPONIVEL"}]` |
| `GET` | `/api/terrenos/:id` | Consultar um terreno | `:id` do terreno | `200` · `{"id":"<terrenoId>","nome":"Pasto Norte","periodoDescanso":21,"status":"DISPONIVEL","disponivelEm":null}` |
| `POST` | `/api/terrenos` | Cadastrar terreno | `{"nome":"Pasto Norte","periodoDescanso":21}` | `201` · `{"id":"<terrenoId>","nome":"Pasto Norte","periodoDescanso":21,"status":"DISPONIVEL"}` |
| `PATCH` | `/api/terrenos/:id` | Editar terreno | `:id` do terreno e `{"periodoDescanso":28}` | `200` · `{"id":"<terrenoId>","nome":"Pasto Norte","periodoDescanso":28}` |
| `DELETE` | `/api/terrenos/:id` | Inativar terreno | `:id` do terreno, sem corpo | `204` · Sem corpo |
| `POST` | `/api/ocupacoes` | Alocar ou mover um grupo | `{"grupoId":"<grupoId>","terrenoId":"<terrenoId>"}` | `201` · `{"id":"<ocupacaoId>","grupoId":"<grupoId>","terrenoId":"<terrenoId>","dataEntrada":"2026-12-03T16:00:00.000Z","dataSaida":null}` |
| `GET` | `/api/ocupacoes/:id` | Consultar uma ocupação | `:id` da ocupação | `200` · `{"id":"<ocupacaoId>","grupo":{"nome":"Lote A"},"terreno":{"nome":"Pasto Norte"}}` |
| `GET` | `/api/grupos/:id/ocupacao/atual` | Consultar o terreno atual do grupo | `:id` do grupo | `200` · `{"id":"<ocupacaoId>","terreno":{"nome":"Pasto Norte"},"dataSaida":null}` |
| `GET` | `/api/terrenos/:id/ocupacao/atual` | Consultar o grupo que ocupa o terreno | `:id` do terreno | `200` · `{"id":"<ocupacaoId>","grupo":{"nome":"Lote A"},"dataSaida":null}` |
| `GET` | `/api/grupos/:id/ocupacoes` | Consultar o histórico do grupo | `:id` do grupo | `200` · `[{"id":"<ocupacaoId>","terreno":{"nome":"Pasto Norte"}}]` |
| `GET` | `/api/terrenos/:id/ocupacoes` | Consultar o histórico do terreno | `:id` do terreno | `200` · `[{"id":"<ocupacaoId>","grupo":{"nome":"Lote A"}}]` |

Exemplo de erro no login com credenciais incorretas (`401`): `{"mensagem":"Email ou senha inválidos."}`

A documentação completa dos contratos está no Swagger em `http://localhost:3000/api-docs`, com a API em execução.

#### Validações

O aplicativo usa React Hook Form e Zod para validar os campos antes de enviar os dados à API. As mensagens de validação aparecem junto ao campo correspondente. O botão de envio fica desabilitado enquanto o formulário está inválido ou a requisição está em andamento.

##### Login

| Campo | Regra | Mensagem de erro |
| --- | --- | --- |
| E-mail | Obrigatório | `Informe seu e-mail.` |
| E-mail | Deve ter formato de e-mail válido | `Informe um e-mail válido.` |
| Senha | Obrigatória | `Informe sua senha.` |

##### Cadastro de usuário

| Campo | Regra | Mensagem de erro |
| --- | --- | --- |
| Nome | Obrigatório. Espaços no início e no fim são removidos antes da validação. | `Informe seu nome.` |
| E-mail | Obrigatório | `Informe seu e-mail.` |
| E-mail | Deve ter formato de e-mail válido | `Informe um e-mail válido.` |
| Senha | Deve ter pelo menos 6 caracteres | `A senha deve possuir pelo menos 6 caracteres.` |
| Confirmar senha | Obrigatório | `Confirme sua senha.` |
| Confirmar senha | Deve ser igual à senha informada | `As senhas não coincidem.` |

##### Grupos, terrenos e movimentações

| Fluxo | Regra | Mensagem no app |
| --- | --- | --- |
| Grupo | O nome é obrigatório. | `Informe o nome do grupo.` |
| Grupo | A quantidade de animais é obrigatória. | `Informe a quantidade de animais.` |
| Grupo | A quantidade deve ser um número inteiro maior ou igual a zero. | `A quantidade deve ser um número inteiro não negativo.` |
| Terreno | O nome é obrigatório. | `Informe o nome do terreno.` |
| Terreno | O período de descanso é obrigatório. | `Informe o período de descanso.` |
| Terreno | O período de descanso deve ser um número inteiro maior ou igual a zero. | `Informe um número inteiro maior ou igual a zero.` |
| Terreno | O período de descanso não pode ultrapassar `2147483647` dias. | `Período de descanso muito grande.` |
| Movimentação | O grupo e o terreno devem ter identificadores válidos. | `Dados da movimentação inválidos.` |
| Movimentação | O terreno de destino deve estar disponível e ser diferente do terreno atual do grupo. | `Terreno indisponível`. O app orienta a selecionar outro terreno. |

##### Erros de API e conexão

| Fluxo | Situação | Resposta do aplicativo |
| --- | --- | --- |
| Login | E-mail ou senha incorretos (`401`) | Exibe `Email ou senha inválidos.` no formulário. |
| Cadastro | E-mail já cadastrado (`409`) | Exibe `Já existe um usuário cadastrado com este email.` no formulário. |
| Login ou cadastro | O app não consegue se comunicar com a API | Exibe `Não foi possível estabelecer comunicação com o servidor.` |
| Restauração da sessão | A API rejeita o token salvo (`401`) | Encerra a sessão e direciona o usuário para o login. |
| Restauração da sessão | Falha de conexão ao consultar o perfil | Exibe `Não foi possível restaurar sua sessão` e oferece o botão `Tentar novamente`. |
| Cadastro ou edição de grupo ou terreno | A API rejeita os campos enviados (`400`) | Exibe a mensagem de validação devolvida pela API. |
| Exclusão de grupo ou terreno | Existe uma ocupação ativa (`409`) | O modal informa que o registro não pode ser inativado enquanto estiver em ocupação. |
| Consulta de ocupação atual | O grupo não possui terreno alocado (`404` na consulta de ocupação) | Mostra `Sem terreno alocado` nos detalhes do grupo. |
| Movimentação | A API rejeita o registro com `400` ou `404` | Exibe o erro no formulário de confirmação. Quando a resposta não traz `mensagem` ou `message`, o app usa `Dados inválidos.` para `400` e `Recurso não encontrado.` para `404`. |

#### Persistência

Os dados serão persistidos no banco de dados SQLite da API REST, utilizando o Prisma ORM para acesso e gerenciamento das informações.

### Aplicação mobile

A aplicação mobile está sendo desenvolvida utilizando React Native, Expo e TypeScript, com execução em dispositivos físicos por meio do Expo Go.

**Protótipo:** [Link do Figma](https://www.figma.com/design/dR2a6QE0C6r6LQHtgH9QZs/App?node-id=0-1&t=1h1nOjhN9UqIg8CJ-1)

#### Funcionalidades implementadas

- **Autenticação:** cadastro de conta, login, restauração da sessão e saída da conta.
- **Início:** resumo do manejo com os totais de grupos, animais e terrenos, além da situação das áreas disponíveis, em uso ou em descanso.
- **Rebanho:** listagem, cadastro, edição e exclusão de grupos, com consulta da quantidade de animais e do terreno atual.
- **Terrenos:** listagem, cadastro, edição e exclusão de áreas, com consulta do status, do período de descanso e da disponibilidade.
- **Ocupações:** alocação inicial de um grupo, movimentação entre terrenos e consulta ao histórico por grupo ou por terreno.
- **Navegação e feedback:** abas Início, Rebanho e Terrenos, indicadores de carregamento, mensagens de sucesso, estados de lista vazia e opções de tentar novamente em caso de falha.

### Organização Git

O desenvolvimento utiliza Git e GitHub para versionamento, integração e acompanhamento das contribuições individuais.

| Branch      | Responsabilidade                                               |
| ----------- | -------------------------------------------------------------- |
| `main`      | Versão estável e entregável da aplicação                       |
| `develop`   | Integração das funcionalidades em desenvolvimento              |
| `feature/*` | Desenvolvimento de funcionalidades e configurações específicas |

As branches de funcionalidades são criadas a partir da `develop` e integradas por meio de Pull Requests.

#### Contribuições da equipe

| Integrante | Responsabilidade | Referência |
|---|---|---|
| Carlos Eduardo | Configuração inicial do frontend | [Pull Request #1](https://github.com/Leafth/maneja-lite-frontend/pull/1) |
| Carlos Eduardo | Publicação na main da configuração inicial do projeto | [Pull Request #2](https://github.com/Leafth/maneja-lite-frontend/pull/2) |
| Carlos Eduardo | Implementação da infraestrutura e autenticação | [Pull Request #3](https://github.com/Leafth/maneja-lite-frontend/pull/3) |
| Lizandra Pinheiro | Implementação de gerenciamento de grupos de animais | [Pull Request #4](https://github.com/Leafth/maneja-lite-frontend/pull/4) |
| Henrique Nunes | implementação de gerenciamento de terrenos | [Pull Request #5](https://github.com/Leafth/maneja-lite-frontend/pull/5) |
| Henrique Nunes | atualização da navegação e detalhes do rebanho | [Pull Request #6](https://github.com/Leafth/maneja-lite-frontend/pull/6) |
| Felipe Lima | Implementação de gerenciamento de ocupações | [Pull Request #7](https://github.com/Leafth/maneja-lite-frontend/pull/7) |
| Tobias Alves | implementação da navegação por abas entre os módulos | [Pull Request #8](https://github.com/Leafth/maneja-lite-frontend/pull/8) |
| Tobias Alves | implementação da tela inicial com resumo do manejo | [Pull Request #9](https://github.com/Leafth/maneja-lite-frontend/pull/9) |

As contribuições serão atualizadas durante o desenvolvimento do projeto.

---

## Tecnologias utilizadas

| Tecnologia       | Finalidade                           |
| ---------------- | ------------------------------------ |
| Expo             | Ambiente de desenvolvimento mobile   |
| React Native     | Construção das interfaces            |
| TypeScript       | Tipagem estática                     |
| Expo Router      | Navegação entre telas                |
| NativeWind       | Estilização dos componentes          |
| Axios            | Comunicação com a API REST           |
| TanStack Query   | Gerenciamento de requisições e cache |
| React Hook Form  | Gerenciamento de formulários         |
| Zod              | Validação de dados                   |
| Expo SecureStore | Armazenamento seguro de credenciais  |

## Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js em versão compatível com o Expo SDK 58.
- npm.
- Git.
- Expo Go instalado no dispositivo móvel.
- Acesso à API REST do Maneja Lite.

Recomenda-se utilizar uma versão LTS do Node.js compatível com o SDK adotado.

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/Leafth/maneja-lite-frontend.git
```

### 2. Acessar o diretório

```bash
cd maneja-lite-frontend
```

### 3. Acessar a branch de desenvolvimento

```bash
git switch develop
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Configurar o .env
```env
EXPO_PUBLIC_API_URL=http://SEU_IP:3000/api
```

### 6. Executar a aplicação

```bash
npx expo start
```

Após iniciar o servidor de desenvolvimento e a api, escaneie o QR Code utilizando o Expo Go.

O computador e o dispositivo móvel devem estar conectados à mesma rede para utilização da conexão local padrão.

## Documentação complementar

Para facilitar a organização e a manutenção do projeto, a documentação técnica está distribuída nos seguintes arquivos:

| Documento                                              | Descrição                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| [ARCHITECTURE.md](./docs/architecture/ARCHITECTURE.md) | Arquitetura, estrutura de diretórios, responsabilidades e decisões técnicas. |
| [CONTRIBUTING.md](./CONTRIBUTING.md)                   | Guia de contribuição, padrões de código, branches, commits e Pull Requests.  |

Todos os integrantes devem consultar esses documentos antes de iniciar o desenvolvimento de novas funcionalidades.

As telas de Rebanho usam a navegação compartilhada e apresentam quantidade, terreno atual e menu de edição e exclusão nos detalhes. O fluxo e o roteiro de verificação estão em [Rebanho](./docs/groups.md).
