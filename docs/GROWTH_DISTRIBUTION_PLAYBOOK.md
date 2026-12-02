# Playbook de Crescimento, Automação de Comentários & Distribuição — AtlasBot-Teams

Guia operacional para transformar cada equipe do catálogo **AtlasBot-Teams** em um motor de captação de leads, construção de comunidade e monetização em **AtlasDesk-Suite CRM**, **Whop**, **Hotmart** e **AtlasClub**.

---

## 1. Fluxo "Escreva `XXXX` nos Comentários" (Agente de Captação + DB de Comunidade)

Cada equipe do catálogo já possui um `triggerCode` único registrado em `catalog.json`:
- `100x-marketing` → **`MARKETING100X`**
- `seo-growth` → **`SEOGROWTH`**
- `inbox-follow-up` → **`FOLLOWUPCRM`**
- `competitor-watch` → **`COMPWATCH`**

### Arquitetura Recomendada (Compliance Meta + CRM Nativo)

```text
[Reel 45s / Carrossel 4:5 no Instagram, Facebook, LinkedIn, TikTok]
       │  CTA: "Comente MARKETING100X para receber o Blueprint + JSON completo"
       ▼
[Webhook Oficial Meta / ManyChat / n8n]
       │  Filtra comentários com a palavra-chave (case-insensitive)
       ▼
[Agente AtlasBot — "Concierge de Comunidade"]
   1. Responde publicamente ao comentário (curto e humano: "Enviei no seu Direct! 🚀")
   2. Envia DM automático com link personalizado da página da equipe no AtlasBot-Teams
      + opção de receber o PDF completo por e-mail/WhatsApp
   3. Registra o contato na tabela `community_leads` no AtlasDesk-Suite CRM:
      - handle / plataforma / código comentado (`MARKETING100X`) / interesse / data / idioma
   4. Segmenta automaticamente para convite da comunidade (Whop / AtlasClub / Hotmart)
```

> **Regra de Segurança:** Usar sempre a **API oficial da Meta** (via ManyChat ou webhook próprio aprovado) para evitar bloqueio de conta. O agente nunca envia mensagens frias — apenas responde a quem comentou explicitamente o código.

---

## 2. Estratégia de Distribuição: GitHub Público + Whop + Hotmart + AtlasClub

| Canal | Papel Estratégico | O que entregar lá |
| :--- | :--- | :--- |
| **GitHub Público (`AtlasBot-Teams`) + Portal Web** | **Topo de Funil & Autoridade Técnica** | Catálogo aberto (MIT) com os arquivos `team.md`, `SKILL.md`, `.atlasteam.json`, prévia do infográfico 4K e Reel 45s. Gera tráfego orgânico, estrelas e confiança técnica. |
| **Whop (Comunidade Internacional & Recorrência)** | **Hub de Membros + Produtos Digitais (PT-BR / FR / EN)** | Ideal para entregar **Packs Premium** (acesso imediato aos Blueprints PDF de 4 páginas, atualizações semanais de novas equipes Cidades do Mundo, aulas curtas de instalação no AtlasBot e chat de membros). Excelente para público global/francófono. |
| **Hotmart (Mercado Lusófono — Brasil & Portugal)** | **Escala Comercial PT-BR / Afiliados / PIX & Parcelamento** | Empacotar como *"Biblioteca Atlas-WorkForce: Equipes Prontas de Agentes IA"* ou bônus de entrada (Tripwire / Assinatura) com PDFs, vídeos passo a passo e acesso ao portal. |
| **AtlasClub (Ecossistema Proprietário AtlasHub.SI)** | **Casa Definitiva de Longo Prazo** | O projeto local `AtlasClub` já possui estrutura full-stack (`apps/api`, `apps/web`, `apps/collab`, `docker`), mas exige operação/deploy próprio. **Recomendação prática:** começar a captar e monetizar **imediatamente** no **GitHub Público + Whop + Hotmart** (zero atrito de checkout/pagamento) enquanto o **AtlasClub** recebe um módulo nativo que consome diretamente o `catalog.json` do `AtlasBot-Teams` via API/GitHub Raw! |

---

## 3. Próxima Equipe Interna a Criar no `AtlasBot-Teams`

Podemos criar a **5ª Equipe do Catálogo** dedicada exatamente a este funil:
- **`community-lead-engine`** (ex: **Rio** · *Social Listener* + **Dublin** · *CRM Qualifier & Delivery*): monitora comentários com os códigos (`MARKETING100X`, `SEOGROWTH`, etc.), grava na base do **AtlasDesk-Suite CRM** e dispara a entrega do Blueprint PDF + convite Whop/Hotmart/AtlasClub com aprovação/auditoria no **AtlasHQ**.

---
*© AtlasHub.SI · AtlasBot-Teams Growth Architecture*
