## Identificação da Equipe

**Disciplina:** Programação para Dispositivos Móveis  
**Período:** 2026.2  
**Projeto:** Maneja Lite  
**Equipe:** [Número da equipe]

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

| Entidade | Responsabilidade                                 |
| -------- | ------------------------------------------------ |
| Usuário  | Gerenciamento de acesso à aplicação              |
| Grupo    | Representação dos grupos de animais              |
| Terreno  | Representação das áreas destinadas ao pastejo    |
| Ocupação | Registro da utilização dos terrenos pelos grupos |

#### Endpoints

Os endpoints utilizados pela aplicação serão documentados conforme a integração com a API REST.

| Método    | Recurso   | Finalidade                      |
| --------- | --------- | ------------------------------- |
| GET       | Grupos    | Consultar grupos cadastrados    |
| POST      | Grupos    | Cadastrar grupos                |
| PUT/PATCH | Grupos    | Atualizar grupos                |
| DELETE    | Grupos    | Excluir grupos                  |
| GET       | Terrenos  | Consultar terrenos cadastrados  |
| POST      | Terrenos  | Cadastrar terrenos              |
| PUT/PATCH | Terrenos  | Atualizar terrenos              |
| DELETE    | Terrenos  | Excluir terrenos                |
| GET       | Ocupações | Consultar registros de ocupação |
| POST      | Ocupações | Registrar movimentações         |

As rotas exatas, os contratos de entrada e saída e os códigos de resposta deverão ser complementados conforme a documentação da API.

#### Validações

[texto das validações]

#### Persistência

Os dados serão persistidos no banco de dados SQLite da API REST, utilizando o Prisma ORM para acesso e gerenciamento das informações.

### Aplicação mobile

A aplicação mobile está sendo desenvolvida utilizando React Native, Expo e TypeScript, com execução em dispositivos físicos por meio do Expo Go.

**Protótipo:** [Llink do Figma]

#### Funcionalidades previstas

- Autenticação de usuários.
- Cadastro e gerenciamento de grupos de animais.
- Cadastro e gerenciamento de terrenos.
- Registro de ocupações e movimentações.
- Acompanhamento da disponibilidade dos terrenos.
- Consulta ao histórico de ocupações.
- Validação de formulários.
- Feedback de carregamento, sucesso e erro.

### Organização Git

O desenvolvimento utiliza Git e GitHub para versionamento, integração e acompanhamento das contribuições individuais.

| Branch      | Responsabilidade                                               |
| ----------- | -------------------------------------------------------------- |
| `main`      | Versão estável e entregável da aplicação                       |
| `develop`   | Integração das funcionalidades em desenvolvimento              |
| `feature/*` | Desenvolvimento de funcionalidades e configurações específicas |

As branches de funcionalidades são criadas a partir da `develop` e integradas por meio de Pull Requests.

#### Contribuições da equipe

| Integrante           | Responsabilidade                 | Referência     |
| -------------------- | -------------------------------- | -------------- |
| [Nome do integrante] | Configuração inicial do frontend | [Pull Request] |
| [Nome do integrante] | [Funcionalidade]                 | [Pull Request] |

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

### 5. Executar a aplicação

```bash
npx expo start
```

Após iniciar o servidor de desenvolvimento, escaneie o QR Code utilizando o Expo Go.

O computador e o dispositivo móvel devem estar conectados à mesma rede para utilização da conexão local padrão.

## Documentação complementar

Para facilitar a organização e a manutenção do projeto, a documentação técnica está distribuída nos seguintes arquivos:

| Documento                                              | Descrição                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| [ARCHITECTURE.md](./docs/architecture/ARCHITECTURE.md) | Arquitetura, estrutura de diretórios, responsabilidades e decisões técnicas. |
| [CONTRIBUTING.md](./CONTRIBUTING.md)                   | Guia de contribuição, padrões de código, branches, commits e Pull Requests.  |

Todos os integrantes devem consultar esses documentos antes de iniciar o desenvolvimento de novas funcionalidades.

### Gerenciamento de terrenos

O módulo de terrenos implementa listagem, cadastro, detalhes, edição e exclusão integrados à API REST. Os contratos e o roteiro de verificação no Expo Go estão em [Terrenos](./docs/lands.md).

Contribuição de Henrique: [integração com a API](https://github.com/Leafth/maneja-lite-frontend/commit/9cfb9fc), [navegação compartilhada](https://github.com/Leafth/maneja-lite-frontend/commit/df449f3) e [telas de terrenos](https://github.com/Leafth/maneja-lite-frontend/commit/950c7fc).

### Atualização do rebanho

As telas de Rebanho usam a navegação compartilhada e apresentam quantidade, terreno atual e menu de edição e exclusão nos detalhes. O fluxo e o roteiro de verificação estão em [Rebanho](./docs/groups.md).

Contribuição de Henrique: [navegação do rebanho](https://github.com/Leafth/maneja-lite-frontend/commit/d61d741) e [detalhes e edição](https://github.com/Leafth/maneja-lite-frontend/commit/436b2c3).
