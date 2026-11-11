# Архитектура (черновик)

```
Пользователь ВК
   ├─ сообщения сообщества ──► Callback / Long Poll ──► Drogon (server/)
   └─ Mini App (miniapp/) ─────────────────────────────► REST API
                                                              │
                                                         PostgreSQL
                                                              │
                                              беседа сотрудников (эскалация)
```

- **Сценарий UI** живёт в `docs/scenario/screens.json` — правим во viewer.
- **Превью без ключей** — `miniapp/` (React) и `docs/scenario/viewer.html`.
- **Правда данных** — таблицы базы; сиды-черновики в `data/knowledge/`.
