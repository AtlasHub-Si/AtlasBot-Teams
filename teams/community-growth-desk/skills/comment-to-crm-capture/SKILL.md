---
name: "comment-to-crm-capture"
description: "Captura comentários com códigos de projeto via webhook oficial, entrega o Blueprint por DM e grava o lead qualificado no AtlasDesk-Suite CRM."
---

# Skill: `comment-to-crm-capture`

**Resumo:** Converte comentários com palavras-chave (`MARKETING100X`, `SEOGROWTH`, `FOLLOWUPCRM`, `COMPWATCH`, `COMUNIDADE`) em entrega imediata por DM e registro limpo no AtlasDesk-Suite CRM.  
**Quando usar:** Sempre que um post/Reel/carrossel publicado usar CTA de comentário para entrega de material.

## Processo Operacional
1. Receber o evento do webhook oficial (Meta API / ManyChat / n8n) contendo plataforma, handle, texto do comentário e ID do post.
2. Validar o código contra o `catalog.json` oficial do `AtlasBot-Teams` (case-insensitive) e verificar se o usuário não possui flag de opt-out.
3. Publicar resposta curta e variada no comentário (*"Enviei o link no seu Direct!"*) e disparar a DM com o link da equipe em `teams.atlashub.si` + convite opcional para a comunidade.
4. Criar ou atualizar o registro em `community_leads` no **AtlasDesk-Suite CRM** (deduplicando por handle/e-mail e acumulando tags de interesse e idioma `PT-BR` / `FR` / `EN`).
5. Se o contato responder na DM demonstrando necessidade B2B (implantação, agência, empresa), sinalizar handoff para a equipe **Inbox & CRM Follow-up** (`Madri` e `Milão`).

## Entregável Obrigatório
Registro deduplicado no AtlasDesk-Suite CRM + confirmação de entrega DM + fila de handoffs B2B quentes para aprovação humana.

## Guardrails (Nunca Fazer)
Nunca enviar DM para quem não comentou explicitamente o código; nunca usar scraping não oficial; nunca ignorar pedidos de opt-out; nunca gravar tokens em texto plano.
