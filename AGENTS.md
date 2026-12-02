# Regras do Projeto

- **Estilo de Escrita**: Direto, sucinto, sem adjetivos desnecessários. Sem enrolação. Tom estritamente neutro, sem emoção ou frases apelativas (evitar "portas abertas", "controles prontos"). Humor sério e seco (ex: "Sem delivery").
- **Estrutura do Obsidian**:
  - Pastas: `00 - Meta`, `01 - Jogos`, `01 - Jogos/Wishlist`, `02 - Sessoes`, `03 - Setup`.
  - Links: sempre `[[wikilinks]]`.
  - Metadados: YAML Frontmatter (Properties) padronizado.
  - Tags: minúsculas, kebab-case (`#coop/local`, `#jogadores/4`, `#status/wishlist`).
- **Skills e Práticas**:
  - Utilizar skills locais em `.agents/skills/` (obsidian-markdown, obsidian-bases, etc.).
  - Buscar skills consolidadas antes de implementar soluções manuais.

## Rotina de Atualização do Cardápio

Quando o usuário pedir para adicionar, remover, mover (Wishlist → Cardápio) ou editar jogos, ou alterar o status/horário da sexta:

1. **Pesquisa (para jogos novos)**:
   - Buscar Steam AppID, `header`, `capsule` (`library_600x900_2x.jpg`) e 4 screenshots representativas de gameplay.
   - Coletar: `min`/`max` jogadores, `controles`, `complexity` (`BAIXO` | `MODERADO` | `ALTO`), `tempo`, `coop`, `genero` e `synopsis` curta seguindo o estilo de escrita acima.
2. **Sincronização dos arquivos**:
   - Atualizar `00 - Meta/games_data.json` (ou `00 - Meta/wishlist_data.json` se for Wishlist).
   - Atualizar `assets/js/games-data.js` (`GAMES_DATA`, `WISHLIST_DATA`) e/ou `status-sexta.js` (`FRIDAY_CONFIG`).
   - Criar, mover ou atualizar a nota correspondente em `01 - Jogos/` (ou `01 - Jogos/Wishlist/`) seguindo `00 - Meta/Templates/Template - Jogo.md` e `00 - Meta/Taxonomia e Tags.md`.
3. **Publicação (GitHub Pages)**:
   - Após revisão do usuário (ou quando solicitado), fazer `git add`, `git commit` descritivo e `git push origin main` para publicar a atualização no site.
