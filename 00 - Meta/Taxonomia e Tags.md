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
- `#complexidade/casual`: Qualquer pessoa consegue jogar, baixa punição por erros.
- `#complexidade/tranquilo`: Regras simples, poucos minutos para aprender, há margem para erros.
- `#complexidade/moderado`: Precisa de um pouco de familiaridade com controles e atenção aos padrões, pune descuidos leves.
- `#complexidade/dificil`: Exige reflexos rápidos, boa leitura de jogo e pouca margem de erros.
- `#complexidade/implacavel`: Exige paciência e pune severamente cada erro.
- `#sessao/partida-avulsa`: Não tem história contínua, cada sessão é única e independente.
- `#sessao/runs-roguelite`: Tentativas do zero até completar ou morrer, com melhorias progressivas entre partidas.
- `#sessao/campanha-curta`: Começo, meio e fim definidos; dá para fechar em poucos encontros.
- `#sessao/campanha-longa`: Exige várias sessões; recomendado assumir compromisso até o final.
- `#status/instalado`: Pronto para rodar.
- `#status/testar`: Instalado, pendente teste de controles ou mapeamento.
- `#status/wishlist`: Na lista de desejos.

## Propriedades (Frontmatter)
- `tipo`: `jogo` | `sessao` | `setup` | `meta`
- `jogadores_min`: Número inteiro
- `jogadores_max`: Número inteiro
- `modo_coop`: Lista (`couch`, `tela dividida`, `campanha`, `versus-party`)
- `genero`: Lista de gêneros (sabores)
- `plataforma`: Lista de plataformas
- `complexidade`: `casual` | `tranquilo` | `moderado` | `dificil` | `implacavel`
- `estrutura_sessao`: `partida-avulsa` | `runs-roguelite` | `campanha-curta` | `campanha-longa`
- `tempo_sessao`: Duração estimada por partida/run/sessão (ex: `30–45 min / run`)
- `precisa_controle`: `true` | `false`
- `qtd_controles`: Número mínimo de controles necessários
- `status`: `instalado` | `testar` | `wishlist`
