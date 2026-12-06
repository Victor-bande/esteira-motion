---
name: stickman-3d
description: ESTILO 2D-EM-3D · transforma QUALQUER ideia (futebol, agricultura, saúde, cozinha, história curiosa) em vídeo 9:16 no estilo dos virais de bonequinho chapado dentro de mundo 3D, com câmera nas curvas medidas quadro a quadro, voz com elenco, legenda de 1 palavra e MP4 pronto. Use quando o dono pedir "faz nesse estilo", "bonequinho em 3D", "estilo dos virais", "2D em cima de 3D", mandar uma ideia/tema para virar vídeo, ou pedir para criar personagem, cenário ou kit novo para esse estilo.
---

# stickman-3d · o cérebro do estilo 2D-em-3D

v1 · 06/12/2026 · orquestrador. **Regra fixa do dono: sempre personagem 2D chapado em cenário 3D, com movimento profissional.**

## Ler antes (e só isto)
1. `01-BASE/STICKMAN/BIBLIOTECA-3D/CEREBRO.md` (1 página: tradutor ideia→vídeo, números medidos, fluxo, checklist).
2. O modelo de cena (copiar e trocar só o conteúdo): vídeo inteiro (~60 s, 8 blocos, 35 planos) = `06-FERRAMENTAS/motor-3d/exemplos/marrecos/cena.js`; trecho curto = `06-FERRAMENTAS/motor-3d/teste/cena.js`.
Consultar sob demanda: `BIBLIOTECA-VISUAL.html` (códigos de expressão, pose, figurino, curvas, receitas), `MOVIMENTO.md` (curvas e receitas), `ROTEIRO-RITMO.md` (8 blocos), `06-FERRAMENTAS/motor-3d/LEIA.md` (API do motor).

## Como roda aqui
1. **Ideia → 7 respostas** (CEREBRO §2) em até 7 linhas no chat. Faltou algo essencial → 1 rodada de perguntas numeradas.
2. **Roteiro** nos 8 blocos (gancho estranho com número → "Sabe por quê?" → cético → escalada → virada → clímax → explicação → soco final + indicação breve se houver produto). ✋ dono aprova (G2), salvo "me entrega pronto".
3. **Pasta do vídeo** `05-VIDEOS/{MATRIZ}/{ÂNGULO}/motion3d/` com `falas.tsv`, `elenco.json`, `cena.js`.
4. **Voz** `python3 06-FERRAMENTAS/motor-3d/voz_elenco.py falas.tsv . elenco.json` (sessão nova: `bash 06-FERRAMENTAS/voz/instalar.sh`).
5. **Assets** (sessão nova): `cd 06-FERRAMENTAS/motor-3d && npm install && python3 baixar_assets.py`. Faltou peça → acrescentar no `assets.json` (Poly Haven CC0) ou criar no kit do tema (`motor/kits/`), nunca desenhar à mão fora do kit.
6. **Quadros de conferência** (1 por plano, `--quadros`) → folha → checklist CEREBRO §5. ✋ G3 se o dono pediu ver antes.
7. **Render** `node render.js <pasta> <pasta>/final.mp4 2` → medir com `06-FERRAMENTAS/analise-quadros/` → `-drive.mp4` no Drive. ✋ G4.
8. Peça nova criada (personagem, kit, efeito, receita) → registrar na biblioteca (elenco.js / kits / catálogo) e regenerar `node gera_catalogo.js`.

## Regras
- Produto: só foto real (regra 3 do CLAUDE.md). Depoimento: regra 4. Rótulo de IA ligado.
- Personagens são NOSSOS (elenco.js); nunca copiar os dos vídeos de referência.
- Google Flow (imagens grátis) entra só para fundo pintado, textura ou placa: ver `BIBLIOTECA-3D/FLOW.md` (precisa do PC do dono logado).
