# CORREÇÕES · o treino da máquina

v1 · 20/11/2026 · orquestrador. Toda correção do dono entra aqui. Repetiu 2 vezes, ou o dono disse "vira regra" → sobe para a seção "Como roda aqui" da skill e a linha ganha `→ promovida`.

| Data | Skill | O que estava errado | Regra nova | Status |
|---|---|---|---|---|
| 14/11/2026 | cardapio-matriz | No MG2, ganchos G2 e G4 não emendavam na 1ª fala do corpo | O gancho termina numa frase que a 1ª fala seguinte continua | → promovida (regra 3 do ORIGINAL) |
| 20/11/2026 | todas | Esforço indo para o visual (galeria de estilos, perícia) | O motion só visualiza; o trabalho é a copy. Visual = template fixo do KIT-VISUAL; entre skills só os cartões de ENTREGAS.md; pedir ao dono só o necessário | → promovida (CLAUDE.md, Leis da venda 1, 7, 8) |
| 21/11/2026 | voz | ElevenLabs travou na chave | Voz local Kokoro, sem chave | → promovida (VOZ.md, CLAUDE.md) |
| 21/11/2026 | extrair-dna | Marquei "pobre/rico" como risco | Rótulos sociais (rica/pobre) estão dentro das diretrizes; não sinalizar | pendente |
| 21/11/2026 | voz | Voz rápida e com tom alterado: dicção pouco clara | Velocidade ≤ 1,12, sem mudar o tom; o ritmo vem dos cortes | → promovida (VOZ.md) |
| 21/11/2026 | cardapio-matriz | Marca falada no meio do corpo (E4) | Produto vira "essa aqui" no corpo; marca só no fim, junto do CTA | → promovida (regra 9 da skill) |
| 21/11/2026 | motion | Vídeo 1 pouco dinâmico: faltam elementos, exemplos, desenhos e storytelling visual | Cada frase com desenho que mostra o que é dito; algo novo a cada 1–2 s; mascotes reagem | → promovida (KIT-VISUAL, Dinamismo) |
| 21/11/2026 | motion | Elementos e legenda na área dos ícones/legenda/âncora do TikTok | Margens seguras: zona útil x120–960 (y240–840) e x120–780 (y840–1260) | → promovida (KIT-VISUAL, Margens) |
| 21/11/2026 | cardapio-matriz | A1 fiel por bloco, mas perdeu funções de frase do viral (o "mais barato", a prova visual, a urgência) | Fidelidade frase a frase; regra que proíbe uma frase troca por outra com a mesma função | → promovida (regra 10 da skill) |
| 22/11/2026 | orquestrador | Esperar o dono mandar o viral | Puxar viral, gancho e corpo SEMPRE do hub do Nick (mvm-wellness.pages.dev · `06-FERRAMENTAS/mvm/atualizar.sh`); o vídeo do viral vem do link do Drive da biblioteca | → promovida (dono: "sempre"; CLAUDE.md) |
| 22/11/2026 | orquestrador | Portões a cada etapa | Quando o dono pede "me entrega pronto", rodar viral → roteiro → motion direto, marcar os ⚠️ no ROTEIRO e entregar o MP4 | pendente |
| 22/11/2026 | motion | Visual 2D escuro e chapado, "muito feio", pouco desenho, tela vazia | Estilo REF-02: fundo claro + manchas pastel, ilustração 3D colorida a cada ~1 s, legenda com palavra amarela, ocupando a zona útil | → promovida (KIT-VISUAL v2, template v3) |
| 22/11/2026 | voz | Kokoro "robótica e sem graça" | Voz neural Microsoft (Thalita), texto inteiro de uma vez, tempo real por palavra | → promovida (VOZ.md v2) |
| 27/11/2026 | orquestrador | Venda no meio do vídeo; ferramentas pagas sugeridas pelo LicbeAI (Clippie, Seedance, VidIQ) | Formato STICKMAN: educa primeiro, produto é o meio e entra no fim; só ferramentas grátis (Claude, voz neural, motor em código; Nano Banana/Flow só se preciso) | → promovida (FORMATO.md, skill stickman, CLAUDE.md) |
| 27/11/2026 | stickman | Vídeo 1 com cara de amador: fundo claro/branco, pouco acabamento | Fundo sempre cheio, cenário ou cor (nunca liso claro); mais acabamento, parecido com REF-S01/S02 | pendente |
| 27/11/2026 | stickman | Bonequinho sempre igual | Variações de corpo e rosto conforme a fala (gordinho, barriga inchada, espinhas, cabelo…) | → feito no motor: `barriga`, `inchado`, `marcas:['espinhas']` (skill stickman) |
| 27/11/2026 | stickman | Motion antes do roteiro aprovado | Sempre roteiro primeiro (✋ G2), como no master prompt; depois motion | pendente |
| 27/11/2026 | stickman/roteiro | Ganchos secos e cortados ("Repara: quando a sua calça…") | Gancho é CONVERSA com a pessoa, frase completa: "Ei, você acorda e se sente assim?", "Já aconteceu isso com você?", "Já reparou que…?". Nada de frase recortada | pendente |
| 27/11/2026 | stickman | Emojis 3D com cara de amador ("emoji de pobre") | Sair dos emojis; ilustração com acabamento de motion profissional | pendente |
| 27/11/2026 | stickman | Bonequinho diferente do vídeo do LicbeAI | Bonequinho no estilo exato da REF-S05/print do dono (rosto expressivo, luva branca de 4 dedos, sapato, acessório no pescoço) | → feito: persona Nano Banana (33 poses) no motor, `persona()` |
| 27/11/2026 | extrair-dna | DNA sem a psicologia por bloco | Todo DNA: o que foi dito, na ordem, a função de venda, a psicologia e o visual de CADA bloco (como E11) | pendente |
| 27/11/2026 | stickman | Vídeo com cara de venda; sem informação nova | Toda aula traz 1 fato novo com nome + analogia do dia a dia; produto só como resposta no fim (FORMATO v2 §0) | → promovida (FORMATO v2, skill stickman) |
| 27/11/2026 | stickman | Foto do produto no motion | Produto animado/desenhado na cena como nos virais (⚠️ fiel ao pote real; foto 1 s no CTA) | pendente (dono decide o ⚠️) |
| 27/11/2026 | stickman | Motion sem roteiro antes | Antes de todo vídeo: Produto + Resumo + Roteiro (tabela) e esperar o ok | → promovida (FORMATO v2 §0c, skill) |
| 27/11/2026 | stickman | Visual 2D chapado | Cena 3D de massinha igual aos virais (three.js, grátis) + persona por cima, à esquerda/centro | → teste V-C01-MG3-E11-A1-G1 |
| 27/11/2026 | roteiro | Gancho começando com "Ei" | Começar falando com a pessoa direto: "Você já…?" | pendente |
| 27/11/2026 | roteiro | Emagrecimento proibido | Pode citar como "pode ajudar a emagrecer", explicando o mecanismo, sem promessa (decisão do dono; ⚠️ política) | pendente |
| 28/11/2026 | stickman | Pose com braço a mais flutuando (apontando_a/c tinham o braço do vizinho da folha) | Poses limpas; conferir toda pose na folha de checagem | → corrigido nas poses |
| 28/11/2026 | stickman | Pote no CTA descentralizado e pequeno | Produto centralizado e grande no CTA; boneco ao lado sem cobrir | → promovida (skill stickman, CTA) |
| 28/11/2026 | roteiro | Final só emocional | Fechar com razão: preço BF quase metade, "tá acabando", "vale testar pelo preço", "nesse link", "se sair do vídeo talvez não ache" (⚠️ envelhece: trocar após a BF) | → promovida (skill stickman, CTA) |
| 01/12/2026 | roteiro | Dor ambígua ("estufada"), pouco humano | Uma ideia por frase, um sentido só, fala de amiga; gancho passa/fica; ritmo de música | → promovida (FORMATO §0a, skill stickman) |
| 06/12/2026 | stickman (biblioteca 3D) | análise feita em 1 quadro por segundo; legenda estimada em 55–60% da altura | **Análise de referência é quadro a quadro (30 fps)**: medir todos os quadros com código + olhar a 30 fps os trechos-chave. Legenda medida = 70% |
| 06/12/2026 | todas (formato) | vídeo saía em bonequinho 2D chapado no fundo 2D | **Sempre personagem 2D chapado em cenário 3D**, movimento profissional na pegada dos virais, qualquer ideia | → promovida (CLAUDE.md formato fixo, skill stickman-3d) |
| 07/12/2026 | stickman-3d | dono pediu 100% de fidelidade de textura; revisão medida contra S10–S13 achou sombra escura demais (5º percentil 0,06 × 0,14), árvore de massinha, água de plástico, listras no gramado ao longe | **Regra de capricho:** sombra arejada (`preto` 0,06), chão sem repetição, árvore com folha recortada, água com marola/barro/lentilha, conferir com `VISUAL/20-textura-fidelidade.jpg` | → promovida (CEREBRO §5b, skill stickman-3d, VISUAL/INDICE) |
