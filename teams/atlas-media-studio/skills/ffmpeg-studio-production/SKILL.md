---
name: ffmpeg-studio-production
description: >-
  Etapa 2: executa atlas_studio_engine.py, atlasnews_daily_builder.py e o motor
  documental com QA visual (--preview) e técnico (ffmpeg -i).
---

# FFmpeg Studio Production (Milão)

1. Descarregar vídeos fonte com `python -m yt_dlp`.
2. Gerar `--preview` PNG e inspecionar visualmente antes de renders longos.
3. Renderizar com `-threads 1 -preset veryfast`, `yuv420p`, `AAC 44.1 kHz stereo` (`192k`), usando 2 passagens em rodapés MP4 em loop (`sm-v2-mp4`).
4. Para carrosséis, aplicar `Avatar_Sergio_Redondo.png` apenas em 1–2 slides (`y=1660`) e `duration=longest` + `tpad` na abertura/fecho.
5. Verificar duração/resolução final com `ffmpeg -i` e gerar `manifest_publicacao.json` (`pending_human_validation`).
