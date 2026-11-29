# Guia de contribuição — Maneja Lite

Este documento estabelece os padrões e as orientações de desenvolvimento do Maneja Lite Frontend, com o objetivo de garantir a organização, a qualidade do código e a colaboração entre os integrantes da equipe.

## 1. Fluxo de desenvolvimento

O projeto utiliza Git e GitHub para versionamento e integração das funcionalidades.

### 1.1. Organização das branches

| Branch | Responsabilidade |
|---|---|
| `main` | Versão estável e entregável do projeto. |
| `develop` | Integração das funcionalidades em desenvolvimento. |
| `feature/*` | Desenvolvimento de novas funcionalidades. |
| `fix/*` | Correção de problemas identificados. |
| `refactor/*` | Reorganização e melhoria do código existente. |
| `docs/*` | Criação e atualização da documentação. |

As branches de trabalho devem ser criadas a partir da `develop` atualizada.

```bash
git switch develop
git pull origin develop
git switch -c feature/nome-da-funcionalidade
```

Exemplos de branches:

```text
feature/project-setup
feature/auth
feature/groups
feature/lands
feature/occupations
fix/login-validation
refactor/shared-components
docs/update-readme
```

Não devem ser realizadas alterações diretamente na `main` durante o desenvolvimento das funcionalidades.

## 2. Padronização de commits

O projeto utiliza o padrão Conventional Commits, com descrições objetivas e escritas em português.

### 2.1. Estrutura

```text
tipo: descrição da alteração
```

### 2.2. Tipos de commit

| Tipo | Finalidade |
|---|---|
| `feat` | Implementação de uma funcionalidade. |
| `fix` | Correção de um problema. |
| `refactor` | Reorganização do código sem alteração de comportamento. |
| `chore` | Configurações, dependências e tarefas de manutenção. |
| `docs` | Alterações na documentação. |
| `style` | Alterações exclusivamente relacionadas à formatação do código. |
| `test` | Criação ou atualização de testes. |
| `perf` | Melhorias de desempenho. |
| `ci` | Configurações de integração contínua. |
| `build` | Alterações relacionadas ao processo de build. |

### 2.3. Exemplos

```text
feat: implementa cadastro de grupos
fix: corrige validação do formulário de login
chore: configura dependências do projeto
refactor: reorganiza componentes compartilhados
docs: atualiza documentação da API
test: adiciona testes de validação dos formulários
```

Os commits devem possuir responsabilidades bem definidas, evitando agrupar alterações não relacionadas em um único registro.

## 3. Padrões de código

### 3.1. Nomenclatura

| Elemento | Convenção | Exemplo |
|---|---|---|
| Componentes | PascalCase | `GroupCard.tsx` |
| Telas | PascalCase | `GroupsScreen.tsx` |
| Hooks | camelCase com prefixo `use` | `useGroups.ts` |
| Serviços | camelCase com sufixo `.service` | `groups.service.ts` |
| Schemas | camelCase com sufixo `.schema` | `group.schema.ts` |
| Tipos | camelCase com sufixo `.types` | `group.types.ts` |
| Variáveis e funções | camelCase | `handleSubmit` |
| Interfaces e tipos | PascalCase | `Group`, `GroupFormProps` |
| Constantes globais | UPPER_SNAKE_CASE | `API_URL` |
| Rotas do Expo Router | Convenções do Expo Router | `index.tsx`, `_layout.tsx`, `[id].tsx` |

### 3.2. Organização do código

- Utilizar TypeScript em todos os arquivos relacionados à aplicação.
- Evitar o uso desnecessário de `any`.
- Priorizar componentes pequenos e reutilizáveis.
- Manter as regras específicas dentro das respectivas funcionalidades.
- Evitar concentrar lógica de negócio nos arquivos de rotas.
- Centralizar a comunicação HTTP na infraestrutura da aplicação.
- Utilizar o alias `@/` para importações internas a partir de `src/`.
- Evitar duplicação desnecessária de código.
- Respeitar a arquitetura documentada em [ARCHITECTURE.md](./ARCHITECTURE.md).
- Utilizar o padrão barrel exports para exportações de arquivos.

### 3.3. Estilização

O projeto utiliza NativeWind para estilização dos componentes.

- Priorizar classes utilitárias do NativeWind.
- Utilizar os padrões visuais definidos pelo projeto.
- Reutilizar componentes compartilhados quando possível.
- Evitar a duplicação de estilos.
- Utilizar estilos nativos quando necessário, especialmente em situações não atendidas pelo NativeWind.

## 4. Qualidade de código

O projeto utiliza ESLint, Prettier e TypeScript para garantir a consistência e a qualidade do código-fonte.

### 4.1. Comandos disponíveis

| Comando | Descrição |
|---|---|
| `npm run lint` | Executa a análise estática do código. |
| `npm run lint:fix` | Corrige automaticamente problemas suportados pelo ESLint. |
| `npm run typecheck` | Verifica a tipagem do código. |
| `npm run format` | Formata os arquivos do projeto. |
| `npm run format:check` | Verifica a formatação dos arquivos. |
| `npm run check` | Executa as verificações de qualidade. |

Antes de abrir um Pull Request, execute:

```bash
npm run check
```

Caso sejam encontrados problemas de formatação:

```bash
npm run format
```

## 5. Gerenciamento de dependências

A instalação de novas dependências deve considerar a necessidade da biblioteca, sua manutenção, segurança e compatibilidade com o Expo SDK utilizado pelo projeto.

Para dependências JavaScript:

```bash
npm install nome-da-biblioteca
```

Para dependências nativas compatíveis com o Expo:

```bash
npx expo install nome-da-biblioteca
```

Após alterações nas dependências, execute:

```bash
npx expo-doctor
npm run check
```

O arquivo `package-lock.json` deve ser versionado para garantir a consistência das instalações entre os integrantes.

Não executar atualizações forçadas de dependências sem verificar os impactos sobre a compatibilidade do projeto.

## 6. Segurança

- Não versionar arquivos contendo credenciais ou informações sensíveis.
- Não armazenar tokens de autenticação no AsyncStorage.
- Utilizar SecureStore para armazenamento seguro de tokens.
- Não desabilitar mecanismos de proteção contra dependências maliciosas.
- Verificar regularmente as vulnerabilidades das dependências.
- Não incluir senhas, tokens ou dados sensíveis em logs.
- Não utilizar variáveis `EXPO_PUBLIC_` para armazenar segredos.

## 7. Pull Requests

As alterações realizadas nas branches de trabalho devem ser integradas à `develop` por meio de Pull Requests.

### 7.1. Checklist antes da abertura

- [ ] A funcionalidade foi implementada conforme os requisitos.
- [ ] A aplicação foi executada e validada no Expo Go.
- [ ] As verificações de qualidade foram executadas.
- [ ] Não existem erros de TypeScript.
- [ ] Os arquivos modificados foram revisados.
- [ ] Os commits possuem mensagens descritivas.
- [ ] A documentação foi atualizada, quando necessário.
- [ ] Não existem credenciais ou informações sensíveis versionadas.
- [ ] O Pull Request está direcionado à branch `develop`.

### 7.2. Modelo de Pull Request

#### Título

O título do Pull Request deve seguir o padrão Conventional Commits, utilizando uma descrição objetiva, em português, que represente o objetivo principal das alterações realizadas.

**Formato:**

```text
tipo(escopo): descrição das alterações
```

**Exemplos:**

```text
feat(auth): implementa autenticação de usuários
```

O corpo do Pull Request deve seguir o modelo abaixo:

```markdown
## Descrição

Descreva o objetivo das alterações realizadas.

## Alterações realizadas

- Alteração 1
- Alteração 2

## Como testar (se houver testes)

1. Passo necessário para executar.
2. Passo necessário para validar.
```

Os Pull Requests das branches de trabalho devem ser direcionados à branch `develop`, enquanto os Pull Requests destinados à publicação de versões estáveis devem partir da `develop` para a `main`.

## 8. Contribuições individuais

Cada integrante deve realizar seus próprios commits e Pull Requests, permitindo a identificação das contribuições individuais.

As responsabilidades e contribuições relevantes devem ser registradas no README, preferencialmente acompanhadas dos links para os respectivos commits ou Pull Requests.

## 9. Considerações finais

Todos os integrantes devem respeitar os padrões estabelecidos neste documento. Alterações nas convenções e na arquitetura devem ser discutidas com a equipe antes de serem adotadas.