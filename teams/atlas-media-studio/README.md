# Atlas Media Studio (AMS)

Fábrica audiovisual automatizada e multi-canal da **AtlasHub.SI**: transforma links (Instagram, TikTok, YouTube, X), carrosséis diários ou temas em vídeos prontos (`9:16`, `4:5`, `16:9` e documentários `2–10 min` a custo zero) com rodapés animados, maquetes com tela embutida, avatar flutuante opcional, QA visual rigoroso e fila de validação humana antes de publicar.

**Stack:** AtlasHub-Si/atlas-media-studio · FFmpeg · yt-dlp · edge-tts/Piper · Google Drive · Composio · Metricool · **Código Comentário:** `MEDIASTUDIO` · **Idioma:** `PT-BR / PT-PT`

## Agentes (Cidades do Mundo)

- **Lisboa** (`lisboa`) — AMS Director & Intake Strategist (Questionário de antecipação, roteamento por canal e gate de validação humana)
- **Berlim** (`berlim`) — Editorial Researcher & Documentary Planner (Pesquisa de fontes, B-roll licenciado, `roteiro.json` e `timeline.json`)
- **Milão** (`milao`) — FFmpeg Production & Visual QA Engineer (Motores `atlas_studio_engine.py`, `atlasnews_daily_builder.py`, maquetes embutidas, `--preview` e QA técnico)
- **Tóquio** (`toquio`) — Multi-Channel Distributor (Drive limpo, Instagram, Facebook, TikTok e YouTube Shorts via Metricool após aprovação)

## Skills

- **`intake-and-channel-routing`:** Executar o questionário de antecipação, mapear o canal (`channels/*.yaml`) e bloquear qualquer publicação sem aprovação humana formal.
- **`research-and-timeline-curation`:** Separar pesquisa de montagem; validar fontes, licenças (CC0/Pexels/NASA/Archive) e montar `roteiro.json` / `timeline.json`.
- **`ffmpeg-studio-production`:** Operar `atlas_studio_engine.py`, `atlasnews_daily_builder.py` e `atlas-documentary-engine` com `-threads 1 -preset veryfast`, `--preview` e QA pós-render.
- **`multichannel-studio-distribution`:** Subir o MP4 aprovado no Drive (`03_PUBLICACAO_TEMP/`), publicar no IG/FB e agendar TikTok/YouTube via Metricool.

## Como Instalar

Importe `teams/atlas-media-studio/team.atlasteam.json` no **AtlasBot / AtlasDesk-Suite** ou use o playbook em [`packages/atlas-media-studio.md`](../../packages/atlas-media-studio.md) ligado ao repositório [`AtlasHub-Si/atlas-media-studio`](https://github.com/AtlasHub-Si/atlas-media-studio).

---
*© AtlasHub.SI · Propriedade & Arquitetura de Agentes*
