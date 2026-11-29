# cizgi-short: kurulum notu

Bu klasöre yalnızca `SKILL.md` yüklendi (hazırlayan: Burak Özer, @burakozerweb). Skill'in bahsettiği `kit/` klasörü bu depoda yok:
- `engine/`: engine.js, cast.js, paint.js, sets.js, three.js r160, Nunito fontu
- `tools/`: new_project.py, timing.py, audio.py, render.py, sheet.py, finish.py
- `example/`: Mona Lisa örneği

Kit gelene kadarki geçici yol:
- İş akışı bu skill'e göre ilerler: Aşama 1-4, Türkçe senaryo, 10 fikir, tek kelimelik altyazı, sese dokunmama kuralı, kontak sayfası.
- Görüntü motoru olarak aynı "2D kart karakter + 3D boyalı dünya" stilindeki `.claude/skills/cartoon-3d-short` (three.js + Remotion) kullanılır.
- Kelime zamanlaması için `stick-figure/engine/tools/align.py` (Parakeet) kullanılır.

Kit eklenince `kit/` klasörü bu dizine konmalı. Sonra `python3 kit/tools/new_project.py ~/cizgi/<ad>` ile proje kurulur.
