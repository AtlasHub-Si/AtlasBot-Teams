# AtlasBot-Teams

> **Equipes reais de agentes de IA prontas para operar no AtlasBot, AtlasDesk-Suite e AtlasHQ — construídas e curadas pela [AtlasHub.SI](https://atlashub.si).**

Cada equipe do catálogo é nomeada com **Cidades do Mundo** (Lisboa, Paris, Tóquio, Zurique, Londres, Seul, Berlim, Roma, Madri, Milão, Viena, Singapura), equipada com **avatares 3D oficiais do AtlasBot**, arquivos `SOUL.md` e `SKILL.md` auditáveis, **infográfico arquitetural 4K**, **Reel explicativo de 45s**, **Dossiê Executivo em PDF (4 páginas)** e **Prompt pronto para o Chefe de Gabinete**.

---

## Equipes Flagship Disponíveis (`PT-BR`)

| Equipe | Agentes (Cidades do Mundo) | Stack Atlas | Código Comentário | Blueprint |
| :--- | :--- | :--- | :---: | :--- |
| **[100x Marketing Team](./teams/100x-marketing)** | **Lisboa** · **Paris** · **Tóquio** · **Zurique** | `AtlasDesk-Suite` · `AtlasBot` · `AtlasHQ` | `MARKETING100X` | [PDF](./public/media/100x-marketing/blueprint-pt-br.pdf) |
| **[SEO Growth Team](./teams/seo-growth)** | **Londres** · **Seul** · **Berlim** · **Roma** | `AtlasDesk-Suite` · `AtlasBot` | `SEOGROWTH` | [PDF](./public/media/seo-growth/blueprint-pt-br.pdf) |
| **[Inbox & CRM Follow-up](./teams/inbox-follow-up)** | **Madri** · **Milão** | `AtlasDesk-Suite CRM` · `AtlasBot` | `FOLLOWUPCRM` | [PDF](./public/media/inbox-follow-up/blueprint-pt-br.pdf) |
| **[Competitor Watch](./teams/competitor-watch)** | **Viena** · **Singapura** | `AtlasHQ` · `AtlasDesk-Suite` · `AtlasBot` | `COMPWATCH` | [PDF](./public/media/competitor-watch/blueprint-pt-br.pdf) |
| **[Community Growth & Lead Desk](./teams/community-growth-desk)** | **Rio** · **Dublin** · **Genebra** · **Oslo** | `AtlasDesk-Suite CRM` · `AtlasBot` · `AtlasHQ` | `COMUNIDADE` | [Playbook](./packages/community-growth-desk.md) |
| **[Video Repurposing Studio](./teams/video-repurposing)** | **Los Angeles** · **Sydney** · **Toronto** | `AtlasDesk-Suite` · `AtlasBot` | `VIDEOCORTES` | [Playbook](./packages/video-repurposing.md) |
| **[Community & Reddit Lead Miner](./teams/reddit-lead-miner)** | **Amsterdã** · **Austin** | `AtlasDesk-Suite CRM` · `AtlasBot` | `LEADRADAR` | [Playbook](./packages/reddit-lead-miner.md) |
| **[Full-Stack Engineering Squad](./teams/engineering)** | **São Francisco** · **Berlim** · **Zurique** · **Madri** | `AtlasBot` · `AtlasHQ` · `AtlasDesk-Suite` | `ENGENHARIA` | [Playbook](./packages/engineering.md) |

---

## Como Rodar Localmente

```bash
npm install
npm run catalog
npm run validate
npm run dev
```

Abra `http://localhost:3012` no navegador para explorar o portal **AtlasBot-Teams**.

---

## Estrutura do Repositório

```text
AtlasBot-Teams/
├── teams/<slug>/
│   ├── team.md                  # Definição oficial (atlasbot: 2) com agentes, SOUL, sala e governança
│   ├── skills/<skill>/SKILL.md  # Playbooks operacionais auditáveis
│   ├── team.atlasteam.json      # Manifesto JSON gerado automaticamente (importação 1-clique)
│   └── README.md                # Resumo legível no GitHub
├── packages/<slug>.md           # Playbook completo em 1 arquivo para o Chefe de Gabinete
├── public/
│   ├── avatars/                 # Avatares 3D oficiais AtlasBot (guide, creator, flow, analyst, builder, shield)
│   ├── brand/                   # Logos oficiais AtlasBot, AtlasDesk e AtlasHub.SI
│   └── media/<slug>/            # Infográfico 4K (4:5), Reel 45s PT-BR e Blueprint Executivo PDF
├── scripts/
│   ├── build-catalog.mjs        # Compila catalog.json, packages/*.md e team.atlasteam.json
│   └── validate.mjs             # Auditoria de segurança (zero segredos, rotinas pausadas, schema válido)
└── docs/
    └── GROWTH_DISTRIBUTION_PLAYBOOK.md  # Automação de comentários + CRM + Whop/Hotmart/AtlasClub
```

---

## Regras de Segurança & Governança

1. **Zero credenciais em texto plano:** `npm run validate` bloqueia qualquer token ou chave acidental.
2. **Rotinas sempre pausadas:** toda rotina sugerida chega com `enabledAfterInstall: false` até aprovação humana explícita.
3. **Controle humano nos pontos críticos:** nenhum agente publica, envia e-mails ou movimenta orçamento sem aprovação em 1 clique.

---

## Roadmap (Próximas Fases)

- [ ] **Fase 2 — Alinhamento Visual de Mídia:** Re-renderizar os infográficos 4K, Reels 45s e PDFs embutidos em `public/media/` já exibindo os nomes das **Cidades do Mundo** e os **Avatares 3D AtlasBot**.
- [ ] **Expansão Internacional (`/FR`):** Adicionar tradução completa (textos + narração `fr-FR-YvesNeural`) lado a lado com `PT-BR`.
- [ ] **Novas Equipes Curadas:** Integrar próximo lote de equipes de alto impacto (mídia IA, prospecção, CS, engenharia, automação de comentários).

---

*© AtlasHub.SI · Propriedade & Arquitetura de Agentes · Licenciado sob MIT (ver [LICENSE](./LICENSE)).*
