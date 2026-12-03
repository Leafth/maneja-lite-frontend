# Terrenos

O módulo `src/features/lands` implementa listagem, cadastro, detalhes, edição e exclusão de terrenos, utilizando os componentes compartilhados, Axios autenticado, TanStack Query, React Hook Form e Zod.

## Rotas

- `/(privado)/terrenos`: lista, estado vazio, carregamento, erro e atualização manual.
- `/(privado)/terrenos/novo`: formulário de cadastro e confirmação por toast.
- `/(privado)/terrenos/[id]`: detalhes com status atual e menu de opções Editar e Excluir.
- `/(privado)/terrenos/[id]/editar`: formulário preenchido com nome e período de descanso atuais.

Os detalhes utilizam cabeçalho escuro e cartão de resumo, conforme a referência visual. A edição mantém o cabeçalho da conta e o menu inferior. O indicador de status é compartilhado com a listagem para preservar textos e cores. A listagem e os detalhes consultam novamente a API ao ganhar foco e a cada minuto; o status nunca é alterado apenas pela contagem local de dias. Histórico e último grupo não fazem parte desta etapa.

O dashboard e as telas de terrenos compartilham cabeçalho e navegação inferior, com acesso a Início, Rebanho e Terrenos. Alimentação aparece desabilitada, pois não há módulo correspondente na API Lite. O círculo da conta abre o menu do perfil, com a opção Sair da conta e confirmação antes de encerrar a sessão.

O componente compartilhado `BottomNavigation` segue o menu de `Leafth/maneja-frontend`, branch `develop` (`src/shared/components/BottomNavigation`), com os destinos adaptados às rotas do Lite. Mantém ícones de 24, itens de largura 72, pesos e cores de seleção e espaçamento da área segura. O botão de adicionar e o círculo da conta medem 48 × 48.

## Contratos

- `GET /terrenos`: lista nome, status, período de descanso e disponibilidade.
- `POST /terrenos`: envia `{ nome, periodoDescanso }`, com nome preenchido e período inteiro não negativo.
- `GET /terrenos/:id`: consulta os dados e o status atual do terreno.
- `PATCH /terrenos/:id`: atualiza nome e período de descanso, sem editar o status.
- `DELETE /terrenos/:id`: exclui após confirmação. Erros e restrições da API aparecem no modal.
- `GET /terrenos/:id/ocupacao/atual`: consulta o nome do grupo para terrenos ocupados.

Os caminhos usam a base `EXPO_PUBLIC_API_URL`, incluindo `/api`. As informações são reais; os exemplos das referências não são inseridos no banco. O clique no cartão abre os detalhes. Cadastro, edição e exclusão atualizam o cache da listagem.

## Verificação manual no Expo Go

1. Execute a API e configure `.env` com seu endereço acessível pelo dispositivo.
2. Execute `npm start`, entre na conta e abra Terrenos pelo dashboard.
3. Sem terrenos cadastrados, confira o texto e a ilustração de estado vazio.
4. Toque em `+`, tente enviar valores inválidos e confira as mensagens.
5. Cadastre nome e período válidos; confira o retorno à lista e o toast.
6. Confira os estados Disponível, Ocupado e Em Descanso com dados da API.
7. Puxe a lista para atualizar e confira a navegação inferior.
8. Abra um cartão e confira o status, as cores e o período de descanso. Em terrenos ocupados, confira o grupo atual; em descanso, confira a data de disponibilidade.
9. Abra os três pontinhos e escolha Editar. Altere nome e período, salve e confira os detalhes e a listagem.
10. Abra Excluir e cancele; o terreno deve permanecer. Confirme a exclusão de um terreno de teste disponível e confira a remoção na listagem. Para terrenos ocupados, confira a mensagem de bloqueio da API.

A validação em dispositivo físico deve ser realizada antes de abrir o Pull Request, conforme CONTRIBUTING.md.
