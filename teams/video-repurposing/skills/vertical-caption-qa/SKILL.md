---
name: "vertical-caption-qa"
description: "Valida enquadramento 9:16, safe-zones de legendas, loudness de áudio (-16 LUFS) e integridade do MP4 antes da entrega."
---

# Skill: `vertical-caption-qa`

**Resumo:** Garante que todo corte vertical 9:16 saia com legibilidade impecável no celular, áudio equilibrado e identidade visual consistente da marca.  
**Quando usar:** Antes de aprovar ou publicar qualquer MP4 vertical exportado.

## Processo Operacional
1. Conferir especificações técnicas: `1080×1920`, `30fps`, `H.264 + AAC`, `+faststart`, áudio normalizado em `-16 LUFS`.
2. Inspecionar frames de amostra (início, meio e fim) validando que legendas e rodapés respeitam as safe-zones do Instagram, TikTok e Shorts.
3. Revisar ortografia de nomes de marca (`AtlasDesk`, `AtlasBot`, `AtlasHQ`, `AtlasHub.SI`) e sincronia entre voz e legenda.
4. Organizar os arquivos aprovados por pasta e idioma no Google Drive e anexar copy + código de comentário para a equipe de distribuição.

## Entregável Obrigatório
Checklist de QA aprovado + caminhos dos MP4s validados + metadados prontos para publicação humana/supervisionada.

## Guardrails (Nunca Fazer)
Nunca aprovar corte com legenda cortada pela interface do app, áudio dessincronizado ou volume estourado; nunca publicar automaticamente.
