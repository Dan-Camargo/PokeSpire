# Poké Spire

Roguelike de cartas em português, direto no navegador. Escolha seu inicial, monte um baralho de golpes e suba 30 andares até o Campeão.

**Jogar: https://poke-spire-six.vercel.app/**

Feito a partir do [Poké Spire original](https://github.com/ricardorubens1/PokeSpire), de ricardorubens1. As artes e os sprites são os mesmos do original.

## O que tem

- 3 iniciais, cada um com habilidade própria e 3 estágios de evolução
- 3 atos de 10 andares, com líderes de ginásio sorteados, o Campeão e uma luta secreta
- 98 cartas, todas com versão melhorada
- 71 Pokémon adversários, com intenção visível antes de cada golpe
- 42 itens, 12 consumíveis e 16 eventos
- 8 níveis de desafio, 18 conquistas, Pokédex e histórico de jornadas
- Desafio diário e link para um amigo jogar a mesma jornada
- Salva sozinho e continua de onde parou
- Telas próprias para celular em pé, celular deitado e computador

## Como jogar

| | |
|---|---|
| Celular | Toque na carta para ver de perto e toque de novo para usar. Com mais de um inimigo, toque no alvo. Também dá para arrastar. |
| Mouse | Clique ou arraste a carta até o alvo. |
| Teclado | `1` a `9` escolhem a carta, `Enter` usa, setas trocam o alvo, `E` encerra o turno, `M` abre o mapa, `D` abre o deck. |

## Rodar no computador

É um site estático, sem instalação. Abra o `index.html` no navegador, ou:

```sh
python3 -m http.server 4173
```

## Mexer no jogo

| Arquivo | O que tem |
|---|---|
| `js/cards.js` | Cartas |
| `js/enemies.js` | Inimigos, treinadores, atos e níveis de desafio |
| `js/items.js` | Iniciais, itens e consumíveis |
| `js/events.js` | Eventos do mapa |
| `js/battle.js`, `js/run.js` | Regras da batalha e da jornada |
| `js/ui.js`, `js/ui-battle.js` | Telas |

Depois de mudar regras ou números (precisa do Node):

```sh
node tests/regras.js        # confere cartas, itens, eventos, mapas e salvamento
node tests/bot.js 100 0     # um robô joga 100 jornadas por inicial no desafio 0
```

Pokémon é marca da Nintendo, Creatures e GAME FREAK. Projeto de fã, sem fins lucrativos.
