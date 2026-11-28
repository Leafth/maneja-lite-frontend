# Arquitetura — Maneja Lite Frontend

## 1. Visão geral

O Maneja Lite Frontend utiliza uma arquitetura Feature-Based, organizando o código-fonte em módulos relacionados às funcionalidades de negócio.

A arquitetura estabelece uma separação clara entre navegação, funcionalidades, infraestrutura, componentes compartilhados e identidade visual, facilitando a manutenção, a colaboração e a evolução da aplicação.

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

Cada feature poderá possuir seus próprios componentes, telas, hooks, serviços, schemas, tipos e stores, conforme sua necessidade.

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

Responsável pelos mecanismos técnicos compartilhados entre as funcionalidades da aplicação.

#### API

```text
src/infrastructure/api/
```

Responsabilidades previstas:

- Configuração do cliente HTTP Axios.
- Definição da URL base da API.
- Configuração de interceptors.
- Inclusão do token de autenticação nas requisições autenticadas.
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

Responsável pelos recursos reutilizáveis entre diferentes funcionalidades da aplicação.

#### Components

Responsável pelos componentes de interface que não pertencem exclusivamente a uma funcionalidade.

Exemplos previstos:

- Button.
- Input.
- AppText.
- Loading.
- EmptyState.
- ErrorState.
- Modal.

#### Providers

Responsável pela configuração e composição dos providers globais utilizados pela aplicação.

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
src/features/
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

| Diretório     | Responsabilidade                                                           |
| ------------- | -------------------------------------------------------------------------- |
| `components/` | Componentes específicos da funcionalidade.                                 |
| `screens/`    | Interfaces e composição das telas.                                         |
| `hooks/`      | Consultas, mutations e comportamentos reutilizáveis.                       |
| `services/`   | Operações relacionadas à comunicação com a API.                            |
| `schemas/`    | Schemas e regras de validação.                                             |
| `types/`      | Tipos e interfaces específicos da funcionalidade.                          |
| `stores/`     | Gerenciamento de estados específicos da funcionalidade, quando necessário. |

Nem todas as funcionalidades precisam possuir todos os diretórios apresentados. A estrutura deve ser criada conforme a necessidade de cada módulo, evitando abstrações prematuras e diretórios desnecessários.

## 6. Fluxo de comunicação

A comunicação entre a aplicação mobile e o backend seguirá, preferencialmente, o seguinte fluxo:

```mermaid
flowchart TD
    subgraph Frontend
        A[Expo Router] --> B[Screen]
        B --> C[Hook]
        C --> D[Feature Service]
        D --> E[Cliente HTTP Axios]
    end

    subgraph Backend
        F[API REST] --> G[Banco de dados]
    end

    E --> F
```

### 6.1. Responsabilidades no fluxo

1. O Expo Router identifica e disponibiliza a rota solicitada.
2. A tela apresenta a interface e recebe as interações do usuário.
3. Os hooks coordenam consultas e operações de atualização dos dados.
4. Os serviços da feature definem as operações específicas do recurso.
5. O cliente HTTP centraliza a comunicação com a API.
6. A API processa a requisição e aplica as regras de negócio.
7. O backend realiza a persistência ou consulta dos dados.
8. A resposta retorna à aplicação, permitindo a atualização da interface.

## 7. Gerenciamento de estado

O projeto estabelece uma separação entre os dados provenientes do servidor, os estados locais da interface, os estados globais do cliente e os estados dos formulários.

| Categoria    | Tecnologia      | Responsabilidade                                            |
| ------------ | --------------- | ----------------------------------------------------------- |
| Server State | TanStack Query  | Consultas, cache, mutations e atualização dos dados da API. |
| Global State | Zustand         | Estados globais do cliente, como informações da sessão.     |
| Local State  | React Hooks     | Estados específicos de telas e componentes.                 |
| Form State   | React Hook Form | Gerenciamento dos valores e estados dos formulários.        |

Os dados provenientes da API devem ser gerenciados pelo TanStack Query, evitando sua duplicação desnecessária em stores globais.

O Zustand deve ser utilizado quando houver necessidade de compartilhar estados do cliente entre diferentes telas ou funcionalidades.

## 8. Validação de dados

A aplicação utilizará React Hook Form e Zod para o gerenciamento e a validação dos formulários.

A integração entre essas bibliotecas será realizada por meio do `@hookform/resolvers`.

Os schemas serão definidos dentro das respectivas funcionalidades, permitindo a organização das regras de validação de maneira modular.

A validação no frontend busca melhorar a experiência do usuário e evitar o envio de dados inválidos, mas não substitui as validações e regras de negócio realizadas pelo backend.

## 9. Comunicação com a API REST

O projeto utilizará Axios para comunicação com a API REST desenvolvida na primeira etapa da disciplina.

A configuração do cliente HTTP será centralizada na infraestrutura, enquanto cada funcionalidade possuirá seus próprios serviços, responsáveis pelas operações relacionadas aos respectivos recursos.

O TanStack Query será utilizado para gerenciar:

- Consultas de dados.
- Cache de respostas.
- Estados de carregamento.
- Estados de erro das requisições.
- Operações de cadastro, atualização e exclusão.
- Invalidação de consultas.
- Atualização da interface após alterações nos dados.

Os componentes de interface não devem realizar requisições HTTP diretamente. A comunicação com a API deverá ocorrer por meio dos serviços e hooks das respectivas funcionalidades.

## 10. Direção das dependências

A organização dos módulos deverá respeitar as seguintes orientações:

- `app/` pode utilizar funcionalidades, providers, componentes compartilhados e estilos.
- `features/` pode utilizar a infraestrutura, recursos compartilhados e estilos.
- `infrastructure/` pode utilizar funções utilitárias compartilhadas, mas não deve depender de telas ou módulos específicos de negócio.
- `shared/` não deve depender de módulos específicos de negócio.
- `styles/` deve permanecer independente das funcionalidades.
- Dependências circulares entre módulos devem ser evitadas.

A direção das dependências busca preservar a separação de responsabilidades e reduzir o acoplamento entre as diferentes partes da aplicação.

## 11. Estilização e componentes compartilhados

O projeto utiliza NativeWind e Tailwind CSS para estilização das interfaces.

Componentes reutilizáveis devem ser mantidos em `shared/components/`, enquanto componentes específicos de uma funcionalidade devem permanecer dentro da respectiva feature.

As configurações visuais compartilhadas deverão ser centralizadas para garantir consistência entre as interfaces.

Estilos nativos do React Native poderão ser utilizados quando houver necessidades específicas que não sejam adequadamente atendidas pelo NativeWind.

## 12. Decisões arquiteturais

| Decisão                   | Justificativa                                             |
| ------------------------- | --------------------------------------------------------- |
| Arquitetura Feature-Based | Facilita a modularização e o desenvolvimento paralelo.    |
| Expo Router               | Organiza a navegação a partir da estrutura de arquivos.   |
| NativeWind                | Favorece a padronização e a reutilização dos estilos.     |
| Axios centralizado        | Evita a duplicação de configurações HTTP.                 |
| TanStack Query            | Centraliza o gerenciamento dos dados provenientes da API. |
| Zustand                   | Permite gerenciar estados globais com baixa complexidade. |
| Zod e React Hook Form     | Facilitam a validação e o gerenciamento dos formulários.  |
| SecureStore               | Permite o armazenamento seguro de tokens de autenticação. |

## 13. Evolução da arquitetura

A arquitetura deverá evoluir conforme as necessidades reais do projeto, evitando a introdução antecipada de camadas e abstrações que não agreguem valor ao desenvolvimento.

A estrutura inicial e as decisões arquiteturais estão definidas. Os exemplos de módulos, serviços, providers e componentes apresentados neste documento representam a organização prevista para as próximas etapas, não necessariamente funcionalidades já implementadas.

Este documento deverá ser atualizado sempre que ocorrerem mudanças relevantes na organização do código ou nas decisões arquiteturais.
