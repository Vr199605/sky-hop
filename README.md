# SKY HOP

Jogo de plataforma 3D em terceira pessoa, em **um único arquivo HTML** (Three.js r152 embutido, funciona offline).

**Jogar:** abra `index.html` no navegador (ou ative o GitHub Pages: Settings → Pages → branch `main`, pasta `/`).

## Recursos
- 25 fases (4 feitas à mão + 21 geradas), 6 temas visuais, mini-chefes e chefes
- Pulo duplo, pisão, rolamento, mergulho, pulo de parede, agachar
- Teclado, gamepad e controles de toque
- Modo fácil para todas as idades: ajuda de borda, seta guia, modo criança, inimigos lentos, velocidade ajustável
- Opções de áudio, câmera, qualidade, daltonismo e legendas; progresso salvo no navegador

## Controles
WASD/setas mover · Espaço pular · Shift correr · X/C/Ctrl pisão · Z rolar/mergulhar · V agachar · Q/E ou mouse câmera · F recentralizar · P pausa · R reiniciar · M mudo · F3 depuração

## Desenvolvimento
O código-fonte editável está em `src/skyhop_src.html` (marcador `<!--THREE-->` no lugar do Three.js).
Para gerar o `index.html` offline: `npm i three@0.152.2`, copie `node_modules/three/build/three.min.js` para a raiz e rode `python3 tools/build.py`.
