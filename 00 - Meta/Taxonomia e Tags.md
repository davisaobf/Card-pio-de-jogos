---
tipo: meta
tags:
  - meta/taxonomia
---

# Taxonomia e Tags do Vault

## Tags
- `#coop/local`: Jogo cooperativo local.
- `#coop/versus`: Party game ou versus local.
- `#jogadores/2`, `#jogadores/3`, `#jogadores/4`, `#jogadores/8`: Capacidade suportada.
- `#complexidade/baixa`: Regras explicadas em até 2 minutos (ideal para novatos).
- `#complexidade/media`: Exige familiaridade prévia com videogames.
- `#complexidade/alta`: Regras complexas, campanhas longas ou alta exigência mecânica.
- `#status/instalado`: Pronto para rodar.
- `#status/testar`: Instalado, pendente teste de controles ou mapeamento.
- `#status/pendente`: Precisa baixar ou comprar.

## Propriedades (Frontmatter)
- `tipo`: `jogo` | `sessao` | `setup` | `meta`
- `jogadores_min`: Número inteiro
- `jogadores_max`: Número inteiro
- `modo_coop`: Lista (`couch`, `tela dividida`, `campanha`, `versus-party`)
- `genero`: Lista de gêneros
- `plataforma`: Lista de plataformas
- `complexidade`: `baixa` | `media` | `alta`
- `tempo_sessao`: Duração estimada por partida/rodada (ex: `15min`, `30min`)
- `precisa_controle`: `true` | `false`
- `qtd_controles`: Número mínimo de controles necessários
- `status`: `instalado` | `testar` | `pendente`
