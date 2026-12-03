# Rebanho

Esta atualização depende dos componentes compartilhados do [PR #5 — Terrenos](https://github.com/Leafth/maneja-lite-frontend/pull/5). O PR de Grupos deve ser integrado após ele.

A listagem, o cadastro e a edição usam o cabeçalho da conta e o menu inferior compartilhados. Os detalhes usam cabeçalho escuro com nome do grupo, retorno e menu de três pontinhos, conforme a referência visual.

Os detalhes apresentam quantidade de animais e terreno atual, consultado em `GET /grupos/:id/ocupacao/atual`. A ausência de ocupação (404) apresenta “Sem terreno alocado”; falhas da API apresentam erro e opção de tentar novamente. O tempo no terreno é calculado a partir de `dataEntrada`. A consulta é atualizada ao abrir a tela e a cada minuto.

O menu oferece Editar e Excluir. A exclusão usa o mesmo modal de confirmação de Terrenos e exibe as restrições da API. A edição mantém validação e integração existentes, com título, texto e espaçamento alinhados ao formulário de Terrenos.

Necessidade alimentar, ações de alimentação e movimentação e histórico não fazem parte desta tela.

## Validação no Expo Go

1. Abra Rebanho pela navegação inferior e selecione um grupo.
2. Confira a quantidade e o terreno atual com os dados da API. Para grupo sem ocupação, confira a mensagem correspondente.
3. Abra os três pontinhos, escolha Editar, altere os valores e salve. Confira o retorno aos detalhes atualizados.
4. Abra Excluir e cancele. Confirme a exclusão apenas de um grupo de teste e confira o retorno à listagem; se estiver ocupado, confira a mensagem da API.
5. Confira que a listagem e os formulários continuam com o menu inferior.

A verificação visual em dispositivo físico permanece pendente.
