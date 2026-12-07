---
name: stickman-3d
description: CRIAÇÃO DE VÍDEO no estilo 2D-em-3D (o formato fixo do dono). Pega QUALQUER ideia (futebol, agricultura, saúde, cozinha, história curiosa, produto) e entrega o vídeo 9:16 pronto, do jeito dos virais de bonequinho chapado dentro de um mundo 3D com textura real. Faz roteiro nos 8 blocos, vozes do elenco, cena no motor, quadros de conferência, render, Drive e commit. Usa as curvas de câmera medidas quadro a quadro, legenda de 1 palavra e a biblioteca visual. Use quando o dono pedir "faz um vídeo", "cria um vídeo de X", "faz nesse estilo", "bonequinho em 3D", "estilo dos virais", "2D em cima de 3D", "me entrega pronto", ou mandar uma ideia/tema para virar vídeo. Use também quando pedir personagem, cenário, bicho ou kit novo para esse estilo.
---

# stickman-3d · criação de vídeo 2D-em-3D (da ideia ao MP4 no Drive)

v2 · 07/12/2026 · orquestrador (v1 06/12 → Histórico). **Regra fixa do dono: sempre personagem 2D chapado em cenário 3D, com movimento profissional e o capricho de textura das referências.**

## Ler antes (e só isto)
1. `01-BASE/STICKMAN/BIBLIOTECA-3D/CEREBRO.md`: 1 página com o tradutor ideia→vídeo, os números medidos, a checklist e a regra de capricho.
2. O modelo de cena. Copiar e trocar só o conteúdo.
   - Vídeo inteiro (~60 s, 8 blocos, 35 planos): `06-FERRAMENTAS/motor-3d/exemplos/marrecos/` (`cena.js`, `falas.tsv`, `elenco.json`, `ROTEIRO.md`).
   - Trecho curto: `06-FERRAMENTAS/motor-3d/teste/cena.js`.
3. `01-BASE/STICKMAN/BIBLIOTECA-3D/VISUAL/INDICE.md`: diz qual prancha JPG abrir em cada etapa. Abrir **só a prancha que a etapa pede**.

Consultar só sob demanda:
- `06-FERRAMENTAS/motor-3d/LEIA.md`: a API do motor.
- `MOVIMENTO.md`: curvas e receitas.
- `ROTEIRO-RITMO.md`: os 8 blocos.

## Como roda aqui (passo a passo)
0. **Sessão nova (1 vez):**
   - `bash 06-FERRAMENTAS/voz/instalar.sh`
   - `cd 06-FERRAMENTAS/motor-3d && npm install && python3 baixar_assets.py`
1. **Ideia → 7 respostas** (CEREBRO §2), até 7 linhas no chat. Faltou algo essencial → 1 rodada de perguntas numeradas, com opções.
2. **Roteiro nos 8 blocos** (`ROTEIRO-RITMO.md`).
   - Os blocos: gancho estranho com número → "Sabe por quê?" → cético → escalada → virada → clímax → explicação → soco final. Com produto, entra uma indicação breve no fim (lei 6).
   - Salvar em `ROTEIRO.md` na tabela `# | Bloco | Fala | O que se vê | Câmera`, igual à do marrecos.
   - Toda frase tem uma palavra que vira imagem; 1 imagem nova a cada ~1,7 s.
   - ✋ G2: o dono aprova. Pular só se ele disse "me entrega pronto".
3. **Pasta do vídeo** `05-VIDEOS/{MATRIZ}/{ÂNGULO}/motion3d/`. Vídeo avulso de exemplo vai em `06-FERRAMENTAS/motor-3d/exemplos/{nome}/`.
   - `falas.tsv`: `quem<TAB>frase`, 1 frase por linha. `narr` = narradora.
   - `elenco.json`: a voz de cada `quem`, por exemplo `{ "narr": { "voz": "pt-BR-ThalitaMultilingualNeural", "rate": "+16%" } }`.
4. **Voz:** `python3 06-FERRAMENTAS/motor-3d/voz_elenco.py falas.tsv . elenco.json` gera `voz.wav` e `tempos.json` (o tempo de cada palavra manda em tudo).
5. **Cena** `cena.js`, na ordem do modelo:
   1. Tempos presos na fala (`M.p('palavra')`, `M.reacao('palavra')`).
   2. Mundo: céu, chão, grama, árvores, kit do tema, assets CC0.
   3. Elenco: `motor/elenco.js`. Abrir `VISUAL/01-elenco.jpg`.
   4. Ações nas palavras: expressões (`02`), poses (`04`), efeitos (`06`), bando (`07`).
   5. Planos: chaves de câmera com as curvas (`08`, `09`), transições (`10`).
   6. Look por plano: `expo`, `sat`, `contraste`, `vinheta`, `preto`, `balanco`, `tinta`, `ceu`, `sol`, `amb`. Cada um pode ser animado `[t0, t1, de, para]`.

   Bicho em quantidade = `Bando`; nuvem = `Enxame`; virada sombria = look animado, azulado e arejado (nunca preto chapado).
6. **Quadros de conferência:** `node render.js <pasta> <scratchpad>/q --quadros t1,t2,…` (1 quadro por plano, ~3 s cada).
   - Montar uma folha com os quadros e olhar contra a checklist CEREBRO §5.
   - Comparar com `VISUAL/20-textura-fidelidade.jpg` (o capricho a bater).
   - Arrumar enquadramento: personagem cortado, bicho colado na lente, folha na frente do rosto.
   - ✋ G3 se o dono pediu ver antes.
7. **Render:** `node render.js <pasta> <pasta>/final.mp4 4`. São 4 trabalhadores, cada um no seu navegador; 60 s levam ~20 min na nuvem. Rodar em segundo plano e, enquanto isso, adiantar o resto.
8. **Conferir o vídeo:**
   - Folha a 1 fps do MP4 inteiro.
   - Medir o brilho: o 5º percentil deve ficar entre 0,10 e 0,16 nos planos de dia (como S10–S13).
   - Legenda a 70% da altura; nenhum plano morto.
9. **Entregar:**
   - Gerar o `-drive.mp4` com `ffmpeg -i final.mp4 -c:v libx264 -crf 30 -maxrate 280k -bufsize 560k -c:a aac -b:a 64k final-drive.mp4` (≤ 3 MB).
   - Subir para a pasta do Drive do CLAUDE.md.
   - Mandar o MP4 cheio ao dono pelo app.
   - ✋ G4.
10. **Guardar:** commit + push com a mensagem `{etapa}: {código · apelido}`.
11. **Peça nova** (personagem, bicho, kit, efeito, receita):
    - Registrar no motor (`elenco.js`, `motor/kits/`, `fx.js`) e no catálogo (`catalogo/catalogo.js`).
    - Rodar `node gera_catalogo.js` (HTML do dono) e `node gera_pranchas.js` (pranchas da IA).
    - Kit novo segue a regra de capricho (CEREBRO §5b).

## Regras
- Produto: só foto real (regra 3 do CLAUDE.md). Depoimento: regra 4. Rótulo de conteúdo de IA ligado no post. Música: o dono escolhe no app.
- Personagens são NOSSOS (`elenco.js`); nunca copiar os dos vídeos de referência.
- Nada do zero: montar com as peças da biblioteca. Faltou peça → `assets.json` (Poly Haven CC0) ou kit do tema, nunca desenho solto fora do motor.
- Google Flow (imagens grátis) só para fundo pintado, textura ou placa (`BIBLIOTECA-3D/FLOW.md`; precisa do PC do dono logado).
- Correção do dono → `00-SISTEMA/CORRECOES.md` (2× ou "vira regra" → sobe para esta seção).

## Histórico
- v1 · 06/12/2026: cérebro do estilo (ler, 7 respostas, roteiro, voz, quadros, render com 2 trabalhadores).
- v2 · 07/12/2026: vira a skill de criação de vídeo completa. Entram o passo a passo do Drive e do commit, as pranchas `VISUAL/`, o render com 4 navegadores, a conferência de brilho/sombra e a regra de capricho.
