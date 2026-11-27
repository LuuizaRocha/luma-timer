# LUMA — Focus Space

Um timer de foco responsivo, feito com HTML, CSS e JavaScript puros.

## Arquivos

- `index.html` — estrutura da página.
- `styles.css` — layout, cores e responsividade.
- `app.js` — timer, ciclos, tarefas, wallpapers, sons e Spotify.

## Como abrir

Abra `index.html` no navegador. Para publicar no GitHub Pages, envie os três arquivos para a mesma pasta do repositório e ative **Settings → Pages**. Não há backend nem chave privada.

## Personalização

No início de `app.js`:

- `WALLPAPERS`: substitua os links e nomes das imagens. Use URLs diretas para imagens.
- `AMBIENT_SOUNDS`: substitua os links de áudio por arquivos MP3/OGG hospedados em local que permita hotlink, ou por caminhos relativos a arquivos incluídos no repositório.
- `MODES`: ajuste as durações padrão de foco e pausas.

## Spotify

O LUMA já abre automaticamente a playlist configurada no iframe de `index.html`. Não existe campo para inserir outra playlist.

Para trocar a playlist, substitua o ID `63XyODtHtxreqHCqEPdjll` nas duas URLs do bloco Spotify em `index.html` (a URL do embed e o link "Abrir no Spotify"). Use uma playlist pública para que qualquer pessoa que abrir o LUMA consiga vê-la. Playlists privadas não ficam disponíveis publicamente; links compartilhados para acesso privado podem expirar.

O player oficial do Spotify inclui os próprios controles de reprodução. A disponibilidade de faixas completas ou prévias é decidida pelo Spotify e pode variar de acordo com a conta e a sessão de cada visitante.

## Armazenamento

Tarefas, wallpaper, transparência, volume dos sons e sessões do dia são armazenados localmente no navegador usando `localStorage`.
