# Как работаем со сценарием

```
правки в viewer → screens.json
        ↓
агент: json в репо + embed
        ↓
ревью → ок или ещё круг
```

Источник правды по **формулировкам UI** — `docs/scenario/`.  
Код бота пока не читает JSON сам: агент синхронизирует.

## Локально без ВК

```bash
open docs/scenario/viewer.html
# или React-превью интерфейса:
npm run preview   # http://127.0.0.1:4173
```

## Что не смешивать

| Слой | Где |
| --- | --- |
| Тексты / кнопки / переходы | `docs/scenario/*` |
| Оформление телефона в viewer | `viewer.css` |
| React-превью Mini App | `miniapp/` |
| Бэкенд Drogon | `server/` |
| Сиды базы знаний | `data/knowledge/` |
