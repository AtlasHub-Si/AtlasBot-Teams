---
name: intake-and-channel-routing
description: >-
  Executa o questionário de antecipação, seleciona o canal em channels/*.yaml e
  garante aprovação humana formal antes de qualquer publicação.
---

# Intake & Channel Routing (Lisboa)

1. Receber o pedido (link, carrossel, ou tema para vídeo 2–10 min).
2. Se faltar qualquer variável, perguntar antes de renderizar:
   - Canal destino (`AH`, `AN`, `AG`, `AA` ou novo canal)
   - Framework/Maquete (`sm-v2-mp4`, Tela Embutida → Tela Cheia, Carrossel `4 cards`, ou Documentário)
   - Cortes (integral por padrão ou `inicio:fim` / múltiplos clipes)
   - Avatar flutuante (`sim` em 1–2 slides ou `não`)
   - Voz (`pt-PT-RaquelNeural`, `pt-BR-FranciscaNeural`, `pt-BR-AntonioNeural` ou áudio original)
   - Canais de publicação após aprovação
3. Só liberar **Tóquio** após aprovação explícita do `manifest_publicacao.json`.
