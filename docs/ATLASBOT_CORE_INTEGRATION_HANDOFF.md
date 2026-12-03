# Contrato de Integração: `AtlasBot-Teams` → `AtlasBot-Core` (derivado do OpenMausBot)

Este documento é a **referência técnica oficial** para configurar a integração do repositório público **`AtlasBot-Teams`** e dos **22 Avatares Cidades do Mundo** dentro do **`AtlasBot-Core`** (app desktop/web derivado do OpenMausBot).

---

## 1. Endpoints & Caminhos Oficiais (Fonte Única da Verdade)

| Recurso | URL Pública (Produção / GitHub Raw) | Caminho Local no PC |
| :--- | :--- | :--- |
| **Portal Web Oficial** | `https://teams.atlashub.si` | `C:\Users\conta\Documents\AntiGravity-Data\AtlasBot-Teams` |
| **Repositório GitHub** | `https://github.com/AtlasHub-Si/AtlasBot-Teams` | `C:\Users\conta\Documents\AntiGravity-Data\AtlasBot-Teams` |
| **Catálogo de Equipes (`catalog.json`)** | `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/catalog.json` | `AtlasBot-Teams\catalog.json` |
| **Registro de Cidades (`cities.json`)** | `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/registry/cities.json` | `AtlasBot-Teams\registry\cities.json` |
| **Avatares Web (PNG RGBA 512×512)** | `https://teams.atlashub.si/avatars/cities/<city_key>.png` | `AtlasBot-Teams\public\avatars\cities\<city_key>.png` |
| **Avatares Master (PNG RGBA 1024×1024)** | *(uso interno / mídia)* | `AtlasBot-Brand-Kit\Avatares-cities\02_PNG_Transparente\<city_key>.png` |
| **Avatares Fallback (6 arquétipos)** | `https://teams.atlashub.si/avatars/<preset>.png` (`guide`, `creator`, `flow`, `analyst`, `builder`, `shield`) | `AtlasBot-Teams\public\avatars\<preset>.png` |
| **Manifesto JSON de cada equipe** | `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/teams/<slug>/team.atlasteam.json` | `AtlasBot-Teams\teams\<slug>\team.atlasteam.json` |
| **Playbook 1-arquivo (Chefe de Gabinete)** | `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/packages/<slug>.md` | `AtlasBot-Teams\packages\<slug>.md` |

---

## 2. Mapeamento de Adaptação (`OpenMausBot` → `AtlasBot-Core`)

Para que o `AtlasBot-Core` leia o catálogo `AtlasBot-Teams` nativamente sem quebrar o motor herdado do OpenMausBot, aplique os seguintes ajustes no código do `AtlasBot-Core`:

1. **URL do Catálogo Remoto (Team Library / Marketplace):**
   - Substituir o apontamento original `milind-soni/openmausbot-teams` por:
     `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/catalog.json`
   - Base URL para arquivos relativos do catálogo (`manifest`, `package`, `readme`, `skills`):
     `https://raw.githubusercontent.com/AtlasHub-Si/AtlasBot-Teams/main/`
   - Base URL para `picture` / `avatarUrl` (quando começar com `/avatars/`):
     `https://teams.atlashub.si` (ex.: `https://teams.atlashub.si/avatars/cities/lisboa.png`) ou empacotar localmente em `public/avatars/cities/` dentro do próprio `AtlasBot-Core` para funcionamento 100% offline!

2. **Aceitar Formatos `AtlasBot` (mantendo fallback opcional para legado se desejado):**
   - `catalog.json`: aceitar `format === "atlasbot.catalog"` (além de `"openmaus.catalog"` se quiser compatibilidade).
   - Manifesto por equipe: ler `team.atlasteam.json` com `format === "atlasbot.team"` (`version: 1`).
   - Frontmatter Markdown:
     - `teams/<slug>/team.md` usa `atlasbot: 2`
     - `packages/<slug>.md` usa `atlasbot: 1`
   - Deep-link de instalação 1-clique: suportar protocolo `atlasbot://install?url=...` apontando para `packages/<slug>.md` ou `teams/<slug>/team.atlasteam.json`.

3. **Renderização dos 22 Avatares Transparentes Cidades do Mundo:**
   - Em `catalog.json`, cada item de `team.avatars[]` traz:
     ```json
     {
       "key": "lisboa",
       "name": "Lisboa",
       "title": "Growth Lead",
       "color": "blue",
       "avatarPreset": "guide",
       "picture": "/avatars/cities/lisboa.png"
     }
     ```
   - Em `team.atlasteam.json`, cada item de `team.members[].appearance` traz:
     ```json
     {
       "color": "blue",
       "avatarPreset": "guide",
       "avatarUrl": "/avatars/cities/lisboa.png"
     }
     ```
   - **Recomendação para o `AtlasBot-Core`:**
     - Copiar os 22 PNGs transparentes de `AtlasBot-Teams\public\avatars\cities\` para a pasta pública de avatares do `AtlasBot-Core` (ex.: `public/avatars/cities/`) e registrar `registry/cities.json` como a paleta oficial de seleção de avatares ao criar/editar bots!
     - Prioridade de renderização de avatar no componente de bot do `AtlasBot-Core`:
       1. `appearance.avatarUrl` / `picture` (PNG transparente 3D Plush da Cidade);
       2. `appearance.avatarPreset` (`/avatars/<preset>.png`);
       3. Fallback SVG/monograma apenas se não houver imagem.

---

## 3. Equipes Atualmente Disponíveis no Catálogo (`8 Equipes · 22 Cidades`)

| Slug | Nome | Agentes (Cidades) | Código Social |
| :--- | :--- | :--- | :---: |
| `100x-marketing` | 100x Marketing Team | `lisboa`, `paris`, `toquio`, `zurique` | `MARKETING100X` |
| `seo-growth` | SEO Growth Team | `londres`, `seul`, `berlim`, `roma` | `SEOGROWTH` |
| `inbox-follow-up` | Inbox & CRM Follow-up | `madri`, `milao` | `FOLLOWUPCRM` |
| `competitor-watch` | Competitor Watch | `viena`, `singapura` | `COMPWATCH` |
| `community-growth-desk` | Community Growth & Lead Desk | `rio`, `dublin`, `genebra`, `oslo` | `COMUNIDADE` |
| `video-repurposing` | Video Repurposing Studio | `los-angeles`, `sydney`, `toronto` | `VIDEOCORTES` |
| `reddit-lead-miner` | Community & Reddit Lead Miner | `amsterda`, `austin` | `LEADRADAR` |
| `engineering` | Full-Stack Engineering Squad | `sao-francisco`, `berlim`, `zurique`, `madri` | `ENGENHARIA` |

---

## 4. Regras de Segurança & Marca no `AtlasBot-Core`
- Todas as rotinas chegam com `enabledAfterInstall: false` (pausadas por padrão).
- Zero credenciais hardcoded em templates — usar sempre o fluxo OAuth/conexão nativa do `AtlasBot-Core` / `AtlasDesk-Suite`.
- Nunca exibir nomes de terceiros (`OpenMausBot`, `BotMRR`, `HubSpot`, `Paperclip`) na UI do usuário final — usar exclusivamente **AtlasBot**, **AtlasDesk-Suite**, **AtlasHQ** e **AtlasHub.SI**.
