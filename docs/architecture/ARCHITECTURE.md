# Arquitetura — Maneja Lite Frontend

## 1. Visão geral

O Maneja Lite Frontend utiliza uma arquitetura Feature-Based, organizando o código-fonte em módulos relacionados às funcionalidades de negócio.

A arquitetura busca estabelecer uma separação clara entre navegação, funcionalidades, infraestrutura, componentes compartilhados e identidade visual, facilitando a manutenção, a colaboração e a evolução da aplicação.

## 2. Objetivos arquiteturais

- Promover a separação de responsabilidades.
- Organizar o código por funcionalidades.
- Reduzir o acoplamento entre os módulos.
- Facilitar a reutilização de componentes.
- Centralizar configurações de infraestrutura.
- Facilitar a manutenção e a evolução do sistema.
- Permitir o desenvolvimento paralelo das funcionalidades.
- Evitar complexidade arquitetural desnecessária.

## 3. Estrutura de diretórios

A estrutura inicial do código-fonte está organizada da seguinte maneira:

```text
src/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── features/
├── infrastructure/
│   ├── api/
│   └── storage/
├── shared/
│   ├── components/
│   ├── providers/
│   └── utils/
└── styles/
```

## 4. Responsabilidades dos diretórios

### 4.1. App

```text
src/app/
```

Responsável pelo gerenciamento das rotas, layouts e navegação da aplicação por meio do Expo Router.

Os arquivos de rota devem delegar a implementação das interfaces às respectivas funcionalidades, evitando concentrar regras de negócio e comunicação HTTP diretamente nessa camada.

### 4.2. Features

```text
src/features/
```

Responsável por concentrar os módulos relacionados às funcionalidades de negócio.

Cada feature poderá possuir seus próprios componentes, telas, hooks, serviços, schemas e tipos, conforme sua necessidade.

Funcionalidades previstas:

- Autenticação.
- Dashboard.
- Gerenciamento de grupos.
- Gerenciamento de terrenos.
- Gerenciamento de ocupações.
- Histórico de movimentações.

### 4.3. Infrastructure

```text
src/infrastructure/
├── api/
└── storage/
```

Responsável pelos mecanismos técnicos utilizados pelas funcionalidades da aplicação.

#### API

```text
src/infrastructure/api/
```

Responsabilidades previstas:

- Configuração do cliente HTTP Axios.
- Definição da URL base da API.
- Configuração de interceptors.
- Inclusão de credenciais nas requisições autenticadas.
- Padronização do tratamento de erros HTTP.

#### Storage

```text
src/infrastructure/storage/
```

Responsabilidades previstas:

- Armazenamento seguro de tokens utilizando SecureStore.
- Persistência de preferências não sensíveis utilizando AsyncStorage.
- Centralização das operações de leitura, escrita e remoção de dados locais.

### 4.4. Shared

```text
src/shared/
├── components/
├── providers/
└── utils/
```

Responsável pelos recursos reutilizados entre diferentes funcionalidades.

#### Components

Componentes de interface que não pertencem exclusivamente a uma funcionalidade.

Exemplos previstos:

- Button.
- Input.
- AppText.
- Loading.
- EmptyState.
- ErrorState.
- Modal.

#### Providers

Responsável pelos providers globais utilizados pela aplicação.

Exemplos previstos:

- TanStack Query Provider.
- Composição dos providers globais.

#### Utils

Responsável pelas funções utilitárias independentes das funcionalidades de negócio.

Exemplos previstos:

- Formatação de datas.
- Formatação de valores.
- Combinação de classes do NativeWind.
- Manipulação de informações compartilhadas.

### 4.5. Styles

```text
src/styles/
```

Responsável pelas configurações relacionadas à identidade visual da aplicação.

Exemplos previstos:

- Paleta de cores.
- Tipografia.
- Espaçamentos.
- Tokens de design.

## 5. Organização interna das funcionalidades

Cada funcionalidade deve possuir uma estrutura interna adequada às suas necessidades.

O exemplo abaixo representa a organização prevista para o módulo de gerenciamento de grupos:

```text
features/
└── groups/
    ├── components/
    │   ├── GroupCard.tsx
    │   └── GroupForm.tsx
    ├── screens/
    │   ├── GroupsScreen.tsx
    │   └── CreateGroupScreen.tsx
    ├── hooks/
    │   ├── useGroups.ts
    │   └── useCreateGroup.ts
    ├── services/
    │   └── groups.service.ts
    ├── schemas/
    │   └── group.schema.ts
    └── types/
        └── group.types.ts
```

| Diretório     | Responsabilidade                                          |
| ------------- | --------------------------------------------------------- |
| `components/` | Componentes específicos da funcionalidade.                |
| `screens/`    | Interfaces e composição das telas.                        |
| `hooks/`      | Consultas, mutations e comportamentos reutilizáveis.      |
| `services/`   | Operações relacionadas à comunicação com a API.           |
| `schemas/`    | Schemas e regras de validação.                            |
| `types/`      | Tipos e interfaces específicos do módulo.                 |
| `stores/`     | Estados específicos da funcionalidade, quando necessário. |

Nem todas as funcionalidades precisam possuir todos os diretórios. A estrutura deve ser criada conforme a necessidade, evitando abstrações prematuras.

## 6. Fluxo de comunicação

A comunicação entre a aplicação mobile e o backend seguirá, preferencialmente, o seguinte fluxo:

```mermaid
flowchart TD
    A[Expo Router] --> B[Screen]
    B --> C[Hook]
    C --> D[Feature Service]
    D --> E[Cliente HTTP Axios]
    E --> F[API REST]
    F --> G[Banco de dados]
```

### 6.1. Responsabilidades no fluxo

1. O Expo Router identifica e disponibiliza a rota solicitada.
2. A tela apresenta a interface e recebe as interações do usuário.
3. Os hooks coordenam consultas e operações de atualização.
4. Os serviços da feature definem as operações específicas do recurso.
5. O cliente HTTP centraliza a comunicação com a API.
6. A API processa a requisição e aplica as regras de negócio.
7. O backend realiza a persistência ou consulta dos dados.
8. A resposta retorna à aplicação, permitindo a atualização da interface.

## 7. Gerenciamento de estado

O projeto estabelece uma separação entre dados provenientes do servidor, estados locais da interface e estados globais do cliente.

| Categoria    | Tecnologia      | Responsabilidade                                            |
| ------------ | --------------- | ----------------------------------------------------------- |
| Server State | TanStack Query  | Consultas, cache, mutations e atualização dos dados da API. |
| Global State | Zustand         | Estados globais do cliente, como informações da sessão.     |
| Local State  | React Hooks     | Estados específicos de telas e componentes.                 |
| Form State   | React Hook Form | Gerenciamento dos valores e estados dos formulários.        |

Os dados provenientes da API não devem ser duplicados desnecessariamente em stores globais.

## 8. Validação de dados

A aplicação utilizará Zod e React Hook Form para a validação dos formulários.

Os schemas serão definidos dentro das respectivas funcionalidades, permitindo a organização das regras de validação de maneira modular.

A validação no frontend busca melhorar a experiência do usuário, mas não substitui as validações e regras de negócio realizadas pelo backend.

## 9. Comunicação com a API REST

O projeto utilizará Axios para comunicação com a API REST desenvolvida na primeira etapa da disciplina.

A configuração HTTP será centralizada na infraestrutura, enquanto cada funcionalidade possuirá seus próprios serviços responsáveis pelas operações relacionadas aos seus recursos.

O TanStack Query será utilizado para gerenciar:

- Consultas de dados.
- Cache de respostas.
- Estados de carregamento.
- Operações de cadastro, atualização e exclusão.
- Invalidação de consultas.
- Atualização da interface após alterações nos dados.

## 11. Direção das dependências

A organização dos módulos deverá respeitar as seguintes orientações:

- `app/` pode utilizar funcionalidades, providers e componentes compartilhados.
- `features/` pode utilizar a infraestrutura, recursos compartilhados e estilos.
- `infrastructure/` não deve depender de telas ou componentes de funcionalidades.
- `shared/` não deve depender de módulos específicos de negócio.
- `styles/` deve permanecer independente das funcionalidades.
- Dependências circulares entre módulos devem ser evitadas.

## 12. Estilização e componentes compartilhados

O projeto utiliza NativeWind e Tailwind CSS para estilização das interfaces.

Componentes reutilizáveis devem ser mantidos em `shared/components/`, enquanto componentes específicos de uma funcionalidade devem permanecer dentro da respectiva feature.

As configurações visuais compartilhadas deverão ser centralizadas para garantir consistência entre as interfaces.

## 13. Decisões arquiteturais

| Decisão                   | Justificativa                                             |
| ------------------------- | --------------------------------------------------------- |
| Arquitetura Feature-Based | Facilita a modularização e o desenvolvimento paralelo.    |
| Expo Router               | Organiza a navegação a partir da estrutura de arquivos.   |
| NativeWind                | Favorece a padronização e reutilização dos estilos.       |
| Axios centralizado        | Evita duplicação de configurações HTTP.                   |
| TanStack Query            | Centraliza o gerenciamento dos dados provenientes da API. |
| Zustand                   | Permite gerenciar estados globais com baixa complexidade. |
| Zod e React Hook Form     | Facilitam a validação e o gerenciamento dos formulários.  |
| SecureStore               | Permite o armazenamento seguro de credenciais.            |

## 14. Evolução da arquitetura

A arquitetura deverá evoluir conforme as necessidades reais do projeto, evitando a introdução antecipada de camadas e abstrações que não agreguem valor ao desenvolvimento.

A estrutura inicial e as decisões arquiteturais estão definidas. Os exemplos de módulos, serviços, providers e componentes apresentados neste documento representam a organização prevista para as próximas etapas e não necessariamente funcionalidades já implementadas.

Este documento deverá ser atualizado sempre que ocorrerem mudanças relevantes na organização do código ou nas decisões arquiteturais.
