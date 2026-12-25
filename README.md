# SKY HOP

Jogo de plataforma 3D em terceira pessoa, em **um único arquivo HTML** (Three.js r152 embutido, funciona offline).

**Jogar:** abra `index.html` no navegador (ou ative o GitHub Pages: Settings → Pages → branch `main`, pasta `/`).

## Recursos
- 30 fases em 6 mundos (4 feitas à mão + 21 geradas), 6 temas visuais, mapa de mundos, itens (ímã de moedas, escudo, super pulo), instalável como app (PWA) e offline, mini-chefes e chefes
- Pulo duplo, pisão, rolamento, mergulho, pulo de parede, agachar
- Teclado, gamepad e controles de toque
- Modo fácil para todas as idades: ajuda de borda, seta guia, modo criança, inimigos lentos, velocidade ajustável
- Opções de áudio, câmera, qualidade, daltonismo e legendas; progresso salvo no navegador

## Controles
WASD/setas mover · Espaço pular · Shift correr · X/C/Ctrl pisão · Z rolar/mergulhar · V agachar · Q/E ou mouse câmera · F recentralizar · P pausa · R reiniciar · M mudo · F3 depuração

## Desenvolvimento
O código-fonte editável está em `src/skyhop_src.html` (marcador `<!--THREE-->` no lugar do Three.js).
Para gerar o `index.html` offline: `npm i three@0.152.2`, copie `node_modules/three/build/three.min.js` para a raiz e rode `python3 tools/build.py`.

## Teste de alcançabilidade
`tools/bot_test.js` é um robô que percorre cada fase gerada (5–25) de plataforma em plataforma com a física real do jogo, sem a ajuda de borda, e aponta trechos impossíveis. `tools/bot_run.py` roda o robô no Chrome via Playwright: `python3 tools/bot_run.py 0` (0 = sem ajuda; 1 = com ajuda). Resultado atual: 21 de 21 fases geradas e a fase 4 completáveis. As fases 1 e 2 usam mola, elevador e pulo de parede, que o robô não usa.

## Novidades
- Fases especiais: subida vertical, corrida contra o tempo, chuva de moedas e plataformas que caem.
- Loja de personagem: 6 cores e 6 acessórios, comprados com as moedas das fases.
- Chefes com golpes próprios (onda de impacto e rajada em círculo), nota de 1 a 3 estrelas por fase, confete e destaque de recorde.
- Chefes com aviso no chão (círculo vermelho) antes da onda de impacto; visual próprio por chefe.
- Corrida com barra de tempo e relógios (+5 s). Desafio opcional por fase (sem dano, rápido ou todas as moedas) com bônus de moedas.
- Novos inimigos: atirador em linha e espinhos que sobem e descem.
- Loja com pré-visualização 3D do personagem; clima por mundo (sprinkles, neve, brasas, vaga-lumes, pétalas).
- Bloom opcional (EffectComposer empacotado em `tools/pp.min.js`); fica ligado só na qualidade Alta ou em Opções > Brilho extra.
- Build: `python3 tools/build.py caminho/para/three.min.js`.
- Mundo 6 "Colinas Quadriculadas" (fases 26 a 30): chão e paredes quadriculados, palmeiras e girassóis, rampas de impulso, linhas de velocidade e chefe final.
- Efeitos de cinema (bloom, contraste, saturação e vinheta) ligados automaticamente em PC e na qualidade Alta; desligáveis em Opções.

### Controles melhorados (celular e PC)
- **Celular:** joystick flutuante (aparece onde você toca na metade esquerda, acompanha o dedo), empurrar até o fim corre sozinho, botões maiores com área segura de notch, tamanho ajustável, modo canhoto, vibração e câmera automática.
- **PC:** correr automático opcional (Shift anda), roda do mouse dá zoom, botão esquerdo rola/mergulha e direito faz pisão (com mouse travado), Enter também pula, inverter câmera vertical.
- **Controle (gamepad):** direcional digital, zona morta radial, correr proporcional ao analógico e vibração.

### Novidades (lote 4-14)
- **Tutorial** na fase 1 (andar, pulo, pulo duplo, pisão e rolagem), com bônus de 10 moedas.
- **Checkpoints** mais frequentes nas fases de corrida e a partir da fase 25.
- **Desafio diário** gerado pela data (mesma fase para todos no dia), com bônus de 50 moedas e sequência de dias.
- **Fantasma** da melhor corrida de cada fase e **ranking local** dos 5 melhores tempos.
- **Itens novos:** capacete de voo (segure PULAR no ar) e bota veloz.
- **Mundo 7 · Lagoa Cristalina** (fases 31 a 35): gravidade baixa e água com reflexo em tempo real (PC).
- **Personagem:** roupas por skin, expressões do rosto e comemoração diferente em cada skin.
- **Qualidade:** pausa e aviso ao virar o celular na vertical, tela cheia, botão de instalar, remapear teclas e alto contraste.

## Novidades (lote 15): armas e correção do tremor

- **Tremor nas plataformas corrigido:** em plataformas que sobem e descem, o personagem agora fica colado no topo (antes era empurrado de um lado para o outro). Plataformas que desmoronam tremem menos e o personagem treme junto.
- **Caixas de arma 📦** espalhadas pelas fases (e nas fases geradas e no desafio diário). Tecla **B** ou **K**, botão 🔫 no celular, botão quadrado/X do controle, ou botão esquerdo do mouse (com o mouse travado). **Mira automática** com marcador no alvo.
  - 🫧 **Bolhas**: tiro rápido, segure para metralhar. Espinhosos precisam de 2 acertos.
  - ❄️ **Raio Gelado**: congela por 5,5 s. Inimigos congelados (até os espinhosos) podem ser pisados ou estilhaçados ao encostar: +3 🪙 no cofre.
  - 💣 **Granada Pula-Pula**: arco com quique, explosão em área.
  - ⚡ **Raio em Cadeia**: pula entre até 4 inimigos.
- Cada inimigo derrotado dá +1 🪙 no cofre da loja e +2 de munição. Bolhas e granadas também destroem as bolas de fogo dos inimigos. Contra os chefes, 3 tiros de bolha tiram 1 ponto de vida; a granada tira 1 ponto por explosão.
- Tecla de atirar pode ser remapeada em Opções → Remapear teclas.

## Novidades (lote 16)
- Mira automática é opcional (desligada por padrão); sem ela o tiro vai para onde a câmera aponta, com tolerância maior de acerto e alcance maior.
- Câmera mais baixa/reta e automática também no PC.
- Árvores que atravessavam tijolos/plataformas não bloqueiam mais (bug do tijolo).
- Ao pular de plataforma móvel o impulso dela é mantido (sem deslizar para o lado).
- Nuvens de fundo ficam fora da área de jogo.

## Novidades (lote 17)
- Armas só de curto alcance (~5 m): chegue perto dos inimigos; sem mira que persegue.
- Novas armas: 🔱 Leque (5 tiros), 🔥 Lança-chamas (atravessa inimigos). Raio e granada também com alcance curto.
- Inimigos mais agressivos (perseguem de mais longe, atiram mais rápido); fases feitas à mão com o dobro de inimigos; fases geradas mais difíceis.
- Chefes: mais vida, mais rápidos, sempre usam salto, rajadas e tiros em leque; bolhas precisam de mais acertos.
- Estilo plataforma/Faísca: 🟢 portais de dobra (fique 0,5 s em cima), 🌟 Sol de invencibilidade (9 s), além de blocos ?, tijolos, molas, pads de velocidade e anéis/moedas.

## Novidades (lote 18)
- 🍄 Fruta Gigante (cresce, aguenta 1 golpe), 💚 Coração extra, 🐥 Aliado que ajuda a atacar (25 s), 🐸 Roupa de Sapo (super pulo), 🍃 Traje Folha (planar), 🌟 Estrela; a cada 50 moedas ganha-se uma vida.

## Novidades (lote 19)
- 🐢 Cascos: ao pisar num andador sobra um casco; encoste para chutar (derruba inimigos), pise para parar. Cuidado: casco em movimento machuca.
- ✨ Blocos secretos invisíveis (aparecem ao bater a cabeça por baixo, com moedas).
- 🧢 Bonés temporários (Metálico = imune; Fantasma = imune e inimigos não perseguem).
- 🎩 Chapéu Mágico: arma que captura um inimigo e o torna seu aliado por 22 s.
- 🐢 Pequeno Rei como chefe das fases 10, 20 e 30: lança cascos contra você.

## Novidades (lote 20)
- Meta só libera após derrotar 60% dos bichos (⚔️ no HUD) e o chefe; agora TODAS as fases têm chefe (mini-chefes fora das fases 15, 20, 25, 30, 35).
- 💍 Anéis (moedas) funcionam como escudo: ao ser atingido você perde os anéis; sem anéis perde vida.
- Monitores com escudos elementais: 🌋 Fogo (imune a tiros), 🌊 Água (3 golpes), 🌩️ Raio (ímã).
- 💎 7 Gemas Estelares (fases 5,10,...,35): com as 7 e 50 anéis você vira SUPER (invencível e veloz enquanto houver anéis).
- Personagens (Opções): Faísca, Hélice (voa), Garra (plana).

## Novidades (lote 21)
- 🌀 Looping (anel dourado: impulso + 5 anéis), 🛤️ trilhos para deslizar sobre vãos (pule para sair), 🗺️ rotas secretas laterais com prêmios, ☁️ zonas de gás tóxico com fôlego e bolhas de ar 🫧, 💎 "Fase Especial" (esmeralda só aparece com 60% das moedas).
- Inimigos com cores temáticas por mundo (Moto Bug/Buzz Bomber/Crabmeat adaptados).
- Novos personagens: Martela (pisão gigante), Sombra (20% mais rápido), Titânio (propulsor curto).
- Controles adaptáveis: Opções → Controles (Automático / Toque / Teclado e mouse); troca para toque sozinho se detectar um toque na tela.

## Correções (lote 22)
- Bichos "embaixo do mapa": (1) o limite da arena do chefe puxava todos os inimigos para a ilha do chefe; (2) a perseguição deixava andadores saírem da ilha sobre ilhas mais baixas; (3) patrulhas passavam da borda. Agora há verificação de chão ao montar a fase e na perseguição.

## Melhorias (lote 23)
- Escolha de dificuldade na primeira jogada (Fácil/Normal/Difícil): muda velocidade dos inimigos, vidas e % de bichos para liberar a meta.
- Botão "Reportar bug" (menu e pausa): copia fase, personagem, aparelho, FPS e últimos erros.
- Rede de segurança: inimigo/item/casco que cai abaixo do mapa volta ao lugar ou some.
- Meta travada: após 45 s sem progresso, aponta o bicho mais perto; após 150 s com até 3 faltando, libera a meta.
- Dicas únicas das mecânicas novas (anéis, escudo, looping, trilho, gás, cano) e resumo dos controles na pausa.
- Modo desempenho automático (sem sombras/reflexo, menos partículas) se o FPS continuar baixo.

## Personagens (lote 24)
- 4 novos: Cosmo (planador), Luna (pulo alto), Rocky (pesadão), Zefir (veloz).
- "Meu personagem": nome (aparece sobre a cabeça), 3 cores e habilidade à escolha; no menu e em Opções.

## Visual original (lote 25)
- Canos viraram Portais de dobra (pedestal roxo com aro de energia); bloco "?" virou bloco de runa ✦; cascos viraram esferas âmbar; Fruta Gigante 🍐, Coração extra ❤️ e Sol ☀️ no lugar de cogumelo, 1-up e estrela; arcos de loop em azul-energia.

## Modo vertical (lote 26)
- O celular agora joga em pé: HUD reorganizado, botões e joystick na parte de baixo, avisos no alto e câmera com campo de visão ampliado em telas estreitas. Não pausa mais ao girar.

## Câmera mais lenta e suave (lote 27)
- Sensibilidade base ~40% menor no mouse, ~55% no toque; teclas e analógico mais lentos; movimento suavizado e com limite de velocidade. A opção "Velocidade da câmera" (Opções) vai de 0,25 a 2,5.

## Polimento de jogabilidade (lote 28)
- Câmera dá foco ao chefe quando ele está perto; títulos de fase animados.
- Física por personagem (aceleração e gravidade); inclinação do corpo nas curvas.
- Inimigos e chefes piscam antes de atirar/atacar; chefes entram em "fase furiosa" com metade da vida (mais projéteis).
- Arma repetida sobe de nível (até 3): tiro mais rápido e mais munição.
- Música acelera perto de chefe ou com 1 vida; botão "Desafiar um amigo" ao vencer fase.

## Câmera que segue o boneco (lote 29)
- Opção "Câmera" (Opções): Automática suave, Segue o boneco (a câmera vai atrás da direção em que você corre; a direção do boneco fica travada enquanto você segura a tecla, então não gira em círculo) ou Manual.

## Zoom acidental no iPhone (lote 30)
- Bloqueio de zoom por pinça e toque duplo no Safari (iOS ignora `user-scalable=no`) e reset automático se a página ficar ampliada.

## Lote 31 — originalidade (auditoria de marcas)
- Rótulo do chefe "BOWSER JR." → "PEQUENO REI".
- Moeda dourada → cristal violeta (octaedro); ícone do HUD e emoji 🪙 → 🔮.
- Meta: estrela dourada + bandeira → cristal ciano com anel giratório.
- IDs internos renomeados: sonic→faisca, tails→helice, knuckles→garra, amy→martela, shadow→sombra, metal→titanio, cosmo→astra, cappy→chapeu, emerald→gema, mushroom→fruta, oneup→coracao. Saves antigos migram sozinhos (`window.__MIGC`).

## Lote 32–33 — tela ampliada / "tela cheia" no celular
- Campos (input/select/textarea) com fonte ≥16px: o iOS não amplia mais a página ao focar neles.
- `html{position:fixed}` + guarda de zoom reforçada (checa a cada 1 s e ao tocar, girar, voltar ao app).
- Botão TELA CHEIA só trava paisagem se o aparelho já estiver deitado (em retrato não gira mais a tela).
- Cartões de aviso/tutorial menores no modo retrato; rótulo de versão (v32) visível nos menus e no relatório de bug.
- v33: bloqueio de duplo toque também nos botões de jogo (antes só ignorava botões), `touchstart` com 2+ dedos cancelado, viewport recriado (meta substituída) ao detectar zoom, e botão vermelho "Toque aqui para restaurar a tela" se o zoom insistir (recarrega como último recurso).

## Lote 34 — câmera estilo Roblox + salto triplo
- Câmera mais rápida e direta: mouse/toque 0,0026 rad/px (400 px ≈ 60°), teclas 2,3, analógico 2,8/1,7, suavização mais curta e teto de velocidade maior; câmera que segue o boneco e a automática também ficaram mais ágeis. O controle "Velocidade da câmera" continua nas opções.
- Salto triplo: no ar, 3º toque em PULAR dá um impulso maior com giro para trás e anel dourado (vale após pulo normal, quique em inimigo ou parede).
