# Bu ortamda çalıştırma notları

- Python: `/home/user/Claufe-main/animation-skills/kit/.venv/bin/python` (numpy, Pillow ve playwright kurulu).
- Chromium: `CHROME=/opt/pw-browsers/chromium` ortam değişkeniyle render et (`playwright install` gerekmez).
- Hız: CPU'da (SwiftShader) kare başına ~2,5 sn. 35 sn'lik video ≈ 1050 kare ≈ 45 dk render.
- Duman testi (2026-11-29): `new_project.py`, `timing.py` (sessizlik+hece yedeği), `render.py stills` ve `sheet.py` çalıştı. Mona Lisa örneği doğru render edildi.
- `audio.py`, `sound.json` içindeki `voice` yolunu kullanır. Ses dosyası `work/voice.mp3` değilse yolu düzelt.
- Kelime zamanlaması için daha isabetli bir seçenek: `stick-figure/engine/tools/align.py` (Parakeet, İngilizce). Türkçe seste `timing.py` kullanılır.
