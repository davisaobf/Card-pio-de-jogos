---
tipo: meta
tags:
  - meta/brand
  - meta/guidelines
---

# Diretrizes de Identidade Visual e Marca

Documento de referência para interfaces, fichas, templates e representação visual do Cardápio de Jogos Coop.

---

## 1. Princípios Fundamentais
- **Direto e Funcional:** A informação precede a estética. Sem elementos puramente decorativos.
- **Geometria Rígida:** Blocos com arestas retas. Sem cantos arredondados excessivos.
- **Minimalismo Estrito:** Traços reduzidos ao essencial. Sem 3D, sombras, desfoques ou brilho (glow).
- **Sem Logotipo:** Não há logotipo oficial. A identidade apoia-se em tipografia, paleta e espaçamento.

---

## 2. Paleta de Cores e Gradientes

### 2.1 Paleta Ativa (7 Cores)
Baseada na escala Midnight Blue profunda rumo ao preto:

| Cor | Hex | Função e Aplicação |
| :--- | :--- | :--- |
| **Preto Puro** | `#000000` | Fundo principal da página e base mais profunda |
| **Dark Blue Black** | `#06061D` | Fundo base dos cartões e áreas escuras de contraste |
| **Blue Black** | `#101046` | Superfície secundária, topo de gradientes de cartões |
| **Midnight Blue** | `#191970` | Fundo de painéis selecionados, cabeçalhos, barras de controle |
| **Imperial Blue** | `#22229A` | Bordas médias, estados hover de botões |
| **Persian Blue** | `#2C2CC3` | Realce estrutural ativo, linhas de separação |
| **Iris** | `#4B4BD7` | Acentos primários, texto de badges ativas, foco de inputs |

### 2.2 Gradiente Padrão dos Cartões
- **Card Background:** `linear-gradient(180deg, #101046 0%, #06061D 100%)`
- **Card Hover:** `linear-gradient(180deg, #191970 0%, #06061D 100%)`
- **Header:** `linear-gradient(180deg, #0e0e38 0%, #000000 100%)`

### 2.3 Paleta Anterior (Arquivada para Referência e Retorno)
> Caso o usuário deseje reverter a paleta de cores:
- Fundo Principal: `#08070e` / `#131122`
- Fundo de Cartão: `#110d21` / `#1d1936`
- Fundo Base: `#050409` / `#0c0a14`
- Realce Roxo: `#1c1538` / `#2a1f4d`
- Acento Lavanda: `#9d8cd9`
- Gradiente Antigo: `linear-gradient(180deg, #141029 0%, #090812 100%)`

---

## 3. Tipografia e Hierarquia Visual
- **Família:** `Plus Jakarta Sans` ou `Inter` (sem serifa, neutra, sem adornos, moderna e de alta legibilidade).
- **Títulos:**
  - Obrigatoriamente em **MAIÚSCULO** (`text-transform: uppercase`).
  - Obrigatoriamente em **NEGRITO** (`font-weight: 700` ou `800`).
  - Tamanho pronunciado com espaçamento inferior generoso (respiro visual).
- **Corpo de Texto:**
  - Estritamente **SEM NEGRITO** (`font-weight: 400`).
  - Altura de linha confortável (`line-height: 1.6`) para leitura repousante.
- **Hierarquia:** Separação clara entre blocos sem aglomeração de informações. Respiros mínimos de 24px a 40px entre seções.

---

## 3. Tratamento de Imagens e Capas em Fundo Escuro
Para evitar choque de contraste ou recortes serrilhados sobre o fundo escuro (`#131122` / `#1d1936`):
1. **Borda Estrutural Rígida:** Toda imagem recebe borda fina de `1px solid rgba(255, 255, 255, 0.08)`.
2. **Sem Sombra:** Proibido uso de `box-shadow` ou sombras projetadas.
3. **Corte Rígido:** `border-radius: 0px` (arestas retas).
4. **Imagens com Fundo Transparente:** Aplicar fundo neutro sólido `#181528` antes da renderização.

---

## 4. Iconografia
- **Estilo:** Linhas vetoriais finas (1px ou 1.5px), monocromáticas e geométricas.
- **Vedações:** Sem ícones preenchidos pesados, sem efeitos 3D, sem gradientes e sem sombras.
- **Formatos Aceitos:** Formas angulares (retângulos, losangos, cruzes retas, triângulos isósceles).

---

## 5. Dinâmica de Movimento e Animação
- **Duração:** Ultracurta (120ms a 220ms).
- **Curva de Aceleração:** Entrada rápida com chegada suave.
  - Curva padrão: `cubic-bezier(0.16, 1, 0.3, 1)` ou `ease-out`.
- **Transições Permitidas:** Alteração instantânea de opacidade (`opacity: 0 -> 1`) ou deslocamento linear mínimo (`transform: translateY(2px) -> translateY(0)`).
- **Biblioteca Base:** Skill local `animate-css` (`.agents/skills/animate-css`) adaptada para tempos curtos e `@media (prefers-reduced-motion: reduce)`.

---

## 6. Tom de Voz e Comunicação
- **Postura:** Factual, pé no chão, neutra.
- **Vocabulário:** Linguagem simples e direta. Sem gírias, hipérboles ou metáforas poéticas.
- **Formatação:** Foco em dados objetivos (número de controles, tempo por partida, mecânica central).
