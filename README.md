# CinePrimex

Projeto de player web/catalogador de fontes próprias ou autorizadas. A referência de fluxo é o Saimo TV, mas o CinePrimex mantém identidade e código próprios.

## O que existe no protótipo atual

- Interface responsiva com navegação Início, Filmes, Séries, Animes, Doramas, Kids, Novelas, Documentários, Ao vivo, Rádios, Favoritos e Fontes.
- Busca local nos itens importados.
- Favoritos salvos no navegador.
- Addons Stremio: valida manifest, importa catálogos com paginação limitada, consulta catálogos de busca enquanto digita e carrega meta/vídeos de séries sob demanda.
- Playlist M3U/M3U8: importação por URL ou arquivo local, leitura de nome, logo, grupo, tvg-id e classificação básica de canais/filmes/séries.
- XMLTV EPG opcional: importação de programação para canais com tvg-id correspondente.
- API Xtream: tentativa de consultar VOD, séries e canais usando servidor, usuário e senha.
- Formato Saimo: lê `catalogo.txt` de canais, `indice.txt`, arquivos de filmes/séries por letra, fontes com bases numeradas, temporadas/episódios e arquivos opcionais `fichas.txt`, `detalhes.txt`, `categorias.txt` e `destaques.txt` (limite local de importação de 15 mil itens).
- Ficha de título e consulta a fontes de reprodução de addons.
- Player HTML5 com Hls.js (HLS), mpegts.js (MPEG-TS), dash.js (DASH aberto) e tracks de legenda VTT compatíveis.
- Xtream: navegação básica de séries por temporadas e episódios.
- Retomada local de vídeo quando a fonte permite buscar posição.
- Filtros por gênero para filmes e séries.
- Manifesto PWA, ícone e service worker para instalação/cache estático básico.
- Dados locais por navegador via localStorage.
- Exportação e restauração de backup JSON local (inclui URLs e credenciais; arquivo sensível).

## Como usar

1. Abra a página CinePrimex publicada.
2. Em **Fontes / Addons**, cole o `manifest.json` de um addon Stremio público/autorizado e conecte.
3. Para listas, cole uma URL M3U ou escolha um arquivo M3U/M3U8 do computador.
4. Para Xtream, informe endereço do servidor, usuário e senha do seu serviço autorizado.
5. Para listas no formato Saimo, informe a pasta que contém `catalogo.txt` e/ou a pasta com `indice.txt`.
6. Se tiver guia XMLTV, cole a URL opcional junto da importação M3U.
7. Abra um título e use **Buscar fontes de reprodução**; para canais e listas Saimo, escolha a fonte desejada.

## Publicar com GitHub Pages

1. Abra Settings no repositório.
2. Entre em Pages.
3. Em Build and deployment, escolha GitHub Actions como origem.
4. O workflow `.github/workflows/pages.yml` roda o smoke test e publica o site sempre que houver push na branch `main`.
5. Aguarde o workflow terminar e o endereço Pages aparecer. Se Actions não estiver habilitado no repositório, habilite-o em Settings → Actions.

## Testes estáticos

Execute `node scripts/smoke-test.js` na raiz do projeto para verificar sintaxe JavaScript, referências DOM, assets PWA e exemplos dos parsers M3U/Saimo. As fixtures usam domínios `example.invalid`, sem streams reais.

## Limitações conhecidas — não considerar produção ainda

- Não existe backend. O catálogo, favoritos, fontes, progresso, EPG e credenciais Xtream ficam no navegador atual e não sincronizam entre aparelhos; existe botão para apagar os dados locais.
- A API Xtream e M3U precisam de CORS liberado pelo servidor. Não há relay de servidor no projeto.
- Alguns servidores Xtream não permitem consultas via navegador; a URL de vídeo pode exigir headers ou formato especial.
- O parser Saimo importa o índice e arquivos por letra, mas não implementa todos os arquivos opcionais, cache por letra, atualizações automáticas, Roku shards, fontes DASH com chave ou catálogo de 40 mil itens completo.
- A importação M3U classifica itens por metadados, grupo, extensão e padrão de episódio, mas pode errar em playlists com tags incomuns.
- O protocolo Stremio é parcialmente implementado: leitura de manifest/catalog e busca simples de stream. Extras de catálogo, recursos alternativos, sincronização de meta/episódios entre fontes, autenticação e streams torrent/DRM não estão completos. Meta e vídeos/episódios Stremio são carregados sob demanda.
- HLS depende da biblioteca externa Hls.js e de uma fonte que permita acesso; nem todo formato toca no navegador.
- O EPG XMLTV é básico e não tem grade completa por horário, atualização automática nem sincronização.
- Não há múltiplas telas, Chromecast, controle remoto TV, sincronização de conta, perfil, controle parental, histórico/retomar, filtros por ano/nota/classificação, legendas ou instalação PWA completa.
- O código foi verificado com compilação sintática do JavaScript inline; ainda precisa de testes manuais em Chrome/Firefox/TV e com fontes autorizadas reais.

## Privacidade e conteúdo

CinePrimex não fornece nem hospeda filmes, séries, canais ou addons. Adicione somente fontes e mídia que você tenha autorização para usar. Não salve credenciais em dispositivos compartilhados. URLs Xtream com usuário e senha podem ficar guardadas no armazenamento local do navegador.

## Referência de produto

O Saimo TV documenta suporte a M3U, Xtream, listas próprias, addons Stremio, EPG, catálogo on-demand, favoritos e conta opcional. CinePrimex está construindo funcionalidades equivalentes de forma independente; esta versão não é uma réplica completa nem tem integração com serviços privados do Saimo.
