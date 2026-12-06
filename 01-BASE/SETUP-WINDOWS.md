# SETUP · rodar a esteira no computador do dono (Windows)
v1 · 06/12/2026 · orquestrador

## Uma vez só (~20 min)
1. **Programas** (PowerShell como administrador):
   winget install Git.Git OpenJS.NodeJS.LTS Python.Python.3.12 Gyan.FFmpeg
2. **Claude Code:** abrir o app Claude (desktop) → aba **Code** (ou: `npm install -g @anthropic-ai/claude-code` e rodar `claude` no terminal).
3. **Projeto:** `git clone https://github.com/victor-bande/esteira-motion.git C:\esteira-motion` (login do GitHub quando pedir).
4. **Dependências** (dentro de C:\esteira-motion):
   npm install playwright
   npx playwright install chromium
   pip install edge-tts faster-whisper soundfile scipy numpy pillow
5. **Navegador para o Flow (Nano Banana grátis):**
   claude mcp add playwright -- npx @playwright/mcp@latest --user-data-dir C:\flow-perfil
   Na 1ª vez o Claude abre o Chrome: o dono entra na conta do Google e no Flow (labs.google/flow) e deixa logado. Esse perfil fica salvo.

## Toda sessão
Abrir o Claude Code na pasta C:\esteira-motion e mandar o pedido (ex.: "faz o G4 do Psyllium com cenários do Flow").

## Regras
- Conta do Flow = a do dono (nunca conta comprada de terceiros).
- Um vídeo por sessão. Ao terminar: commit + push + Drive.
- Scripts escritos para Linux: na 1ª rodada o Claude ajusta para Windows (ex.: `python` no lugar de `python3`).
