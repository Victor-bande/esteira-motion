# GOOGLE FLOW · onde entra no estilo 2D-em-3D (proposta · ativa quando o PC do dono estiver configurado)
v1 · 06/12/2026 · orquestrador

## Para que serve (e para que NÃO serve)
| Usar o Flow para | Não usar para |
|---|---|
| **Fundo pintado** de mundo que não existe em CC0 (estádio cheio, palácio, cidade antiga, consultório): vira um painel grande atrás do 3D (como "matte painting") | o personagem (é sempre o nosso boneco 2D do motor) |
| **Textura/placa no mundo**: cartaz, jornal, rótulo genérico, quadro na parede | o produto (regra 3: só foto real) |
| **Prancha de conceito** para decidir o mundo antes de montar o kit | substituir a câmera 3D (a câmera e a profundidade são do motor) |

## Bloco fixo de estilo (colar no início de todo prompt de imagem)
`Stylized realistic 3D environment render, Unreal Engine look, saturated natural colors, soft sunny daylight, gentle haze toward the horizon, clean surfaces with real material textures, no people, no characters, no text, wide establishing view,` + **[o lugar]** + `, vertical 9:16` (painel de fundo) ou `, seamless top-down texture` (textura).

## Como liga no motor
1. Imagem salva em `06-FERRAMENTAS/motor-3d/assets/flow/<nome>.jpg` (e o prompt em `<nome>.txt`).
2. Na cena: painel de fundo = plano grande longe da câmera (fica desfocado pela profundidade de campo, como nos virais). Função a criar no 1º uso: `mundo.painel(M, 'flow/<nome>.jpg', { dist, larg })`.
3. Precisa: Playwright MCP com o perfil logado (`01-BASE/SETUP-WINDOWS.md`, passo do Flow). Na nuvem não dá (login do Google).
