# server (Drogon)

Пока каркас папок. Сборка CMake появится, когда подключим VK Callback / Long Poll.

Планируемые модули:

- `src/controllers` — HTTP: callback ВК, REST Mini App, admin API
- `src/bot` — меню и ответы по сценарию
- `src/services` — база знаний, калькулятор, уведомления
- `src/models` — ORM
- `src/scheduler` — напоминания
- `sql/migrations` — схема PostgreSQL
