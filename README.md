# SystemGuard — сайт

Статика без сборки: `index.html` (RU/EN переключатель), `styles.css`, `app.js`, `privacy.html`, `eula.html`.

## Где хостить
- **GitHub Pages** (быстро и бесплатно): запушить эту папку в отдельный репо `systemguard-site` → Settings → Pages.
- **VPS/Beget**: скопировать содержимое в web-root nginx (`deploy/BEGET.md` описывает контур).
- **Cloudflare Pages**: просто подключить репо, build command — пустой.

## Перед публикацией заменить
- `Marik1337leet/SystemGuard-Releases` — на финальный релизный репо;
- `app.mattrixguard.ru` / `security@mattrixguard.ru` — на живой домен (сейчас DNS домена не резолвится);
- в `index.html` блок `hero-shot`/`shot-card` — вставить реальные скриншоты (2-3 PNG из приложения).

## Тест локально
```powershell
python -m http.server 8080 -d website   # любой статический сервер
```
