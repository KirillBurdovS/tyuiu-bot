<h1><img src="docs/assets/icon.jpg" alt="tyuiu-bot icon" width="48" align="center"> tyuiu-bot</h1>

![tyuiu-bot](docs/assets/banner.jpg)

![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?logo=cplusplus&logoColor=white)
![Drogon](https://img.shields.io/badge/Drogon-framework-2E8B57)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![CMake](https://img.shields.io/badge/CMake-3.20+-064F8C?logo=cmake&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![VKUI](https://img.shields.io/badge/VKUI-Mini%20App-0077FF?logo=vk&logoColor=white)
![VK API](https://img.shields.io/badge/VK-Bot%20API-0077FF?logo=vk&logoColor=white)
![Status](https://img.shields.io/badge/status-planning-lightgrey)

VK chat bot and VK Mini App for applicants and students of the Industrial University of Tyumen. A single place to get answers about admission, studies, documents and contacts, right in the university's VK community messages, 24/7.

| field         | value                                            |
| ------------- | ------------------------------------------------ |
| type          | vk-mini-app + bot                                |
| slug          | `tyuiu-bot`                                      |
| status        | planning                                         |
| repo          | `KirillBurdovS/tyuiu-bot`                        |
| repo_remote   | `https://github.com/KirillBurdovS/tyuiu-bot.git` |
| shared        | —                                                |
| shared_remote | —                                                |
| created       | 2026-10-14                                       |

## Why

- **The same questions every day.** Curators and the admissions office keep answering about deadlines, certificates, schedules and passing scores.
- **Information is scattered.** University site, department sites, group chats, notice boards. Hard to navigate, especially for first-year students.
- **Answers only during working hours.** An applicant writing in the evening or on a weekend waits until the next working day.

The bot answers typical questions instantly and forwards everything it can't answer to a staff member.

## Audience

| Who        | What they get                                                                     |
| ---------- | --------------------------------------------------------------------------------- |
| Applicants | Programs, tuition, passing scores, admission documents, dormitory, FAQ            |
| Students   | Curriculum, schedule and deadlines, certificates, contacts, scholarships, events  |
| Staff      | Fewer repetitive questions, announcements, statistics on what people ask the most |

## Features

### Applicants

- **Programs** — bachelor's and master's: description, study form, tuition, passing score, state-funded places.
- **Admission chances calculator** — enter Unified State Exam scores, get programs you pass to based on last year's scores, where points are missing, and paid options.
- **Admission documents** — required documents, deadlines, submission methods (in person, online, via Gosuslugi).
- **Dormitory** — conditions, cost, check-in procedure.
- **FAQ** — ready answers for typical admission questions.
- **Contact the admissions office** — if the bot has no answer, the question goes to a staff member.

### Students

- **Curriculum** — disciplines per semester, hours, assessment forms.
- **Schedule and deadlines** — link to the current schedule, reminders about exams and submissions.
- **Documents and certificates** — how and where to get them, processing time.
- **Contacts** — departments, curators, teachers: office hours, email.
- **Scholarships and dormitory** — types, conditions, application deadlines.
- **Events** — conferences, olympiads, clubs, sports: announcements and sign-up.

### Common

- **Feedback loop** — every answer ends with "Did this help?". If not, the user can forward the question to staff.
- **Useful links** — university and department sites, VK community, applicants' chat, schedule, student account.

### VK Mini App

A richer interface on top of the same backend:

- program catalog and admission chances calculator with filters;
- admin panel for staff: edit the knowledge base (scores, contacts, FAQ, deadlines, events), send announcements, view statistics — no programmer needed.

## Architecture

```mermaid
flowchart LR
    U[VK user] -->|messages| VK[VK community<br/>Bot API]
    U -->|opens| MA[VK Mini App<br/>React + VKUI]
    VK -->|Callback API| S[Drogon server]
    S -->|replies| VK
    MA -->|REST API| S
    S <--> DB[(PostgreSQL<br/>knowledge base)]
    S -->|unanswered questions| AC[Admin chat]
    AC -->|staff reply| S
    SCH[Scheduler] -->|reminders| S
```

- The bot receives events through the VK **Callback API** and replies via VK API methods.
- The Mini App talks to the same Drogon server over REST; requests are authenticated by verifying VK launch params signature.
- All data lives in the database, not in code: staff update it through the admin panel.
- Reminders are run by Drogon event loop timers.

## Tech stack

| Layer     | Technology                                      |
| --------- | ----------------------------------------------- |
| Backend   | C++20, [Drogon](https://github.com/drogonframework/drogon) |
| VK        | VK Bot API (Callback API), VK Bridge            |
| Database  | PostgreSQL, Drogon ORM                          |
| Mini App  | React, Vite, [VKUI](https://github.com/VKCOM/VKUI), TypeScript |
| Build     | CMake                                           |

## Project structure

```
tyuiu-bot/
├── docs/
│   ├── scenario/           # editable bot screens (viewer.html + screens.json)
│   ├── mockups/            # PNG screenshots for sharing
│   ├── architecture/       # high-level diagrams
│   ├── ideas.md            # backlog of product/tech ideas
│   └── assets/             # icon, banner
├── miniapp/                # React preview / future VK Mini App
├── data/knowledge/         # seed FAQ, programs (not wired to DB yet)
├── server/                 # Drogon layout (stub)
├── scripts/
│   └── scenario_embed.py   # embed screens.json into viewer.html
└── package.json            # npm run build / preview for miniapp
```

### Scenario viewer (from spex)

Edit texts and buttons without touching code:

```bash
npm run scenario
# same as: open docs/scenario/viewer.html

# after editing screens.json:
npm run scenario:embed
```

See [docs/scenario/README.md](docs/scenario/README.md) and [docs/ideas.md](docs/ideas.md).

## Getting started

> The Drogon server is still a target layout. The Mini App in `miniapp/` is a local preview: mock data, TIU blue and white, no VK keys.

### Requirements

- C++20 compiler (GCC 11+ / Clang 14+)
- CMake 3.20+
- [Drogon](https://github.com/drogonframework/drogon/wiki/ENG-02-Installation) with PostgreSQL support
- PostgreSQL 14+
- Node.js 20+

### Database

```bash
createdb tyuiu_bot
psql -d tyuiu_bot -f server/sql/migrations/001_init.sql
```

### Server

```bash
cd server
cp config.example.json config.json   # fill in DB credentials
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j
./build/tyuiu-bot
```

Environment variables:

| Variable               | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `VK_GROUP_TOKEN`       | Community access token                          |
| `VK_GROUP_ID`          | Community ID                                    |
| `VK_CONFIRMATION_CODE` | Callback API confirmation string                |
| `VK_CALLBACK_SECRET`   | Callback API secret key                         |
| `VK_ADMIN_PEER_ID`     | Admin chat peer ID for forwarded questions      |
| `VK_APP_SECRET`        | Mini App secret key for launch params signature |

### Mini App

```bash
npm install --prefix miniapp
npm run dev
```

Open http://localhost:5173. Switch between the community chat and the Mini App. Both read the same mock blocks. Keys in `.env.example` are for the later server hookup, not for this preview.

Production build from the repository root:

```bash
npm run build
npm run preview
```

`npm run build` typechecks and writes `miniapp/dist`. `npm run preview` serves that folder at http://localhost:4173. The `dist` folder is not committed.

## Database

Main entities of the knowledge base:

| Table          | Contents                                              |
| -------------- | ----------------------------------------------------- |
| `programs`     | Programs: level, study form, tuition, budget places   |
| `pass_scores`  | Passing scores by program and year                    |
| `faq`          | Questions, answers, section, last update date         |
| `contacts`     | Departments, curators, teachers, office hours         |
| `deadlines`    | Exam sessions, submission and application deadlines   |
| `events`       | Conferences, olympiads, clubs                         |
| `users`        | VK ID, role (applicant / student), group, consent     |
| `questions`    | Forwarded questions, status, staff reply              |
| `feedback`     | "Did this help?" ratings                              |

Personal data is kept to a minimum (VK ID and group), with consent requested on first launch (Federal Law 152-FZ).

## Roadmap

- [ ] **Analysis** (2 weeks) — collect typical questions from curators and the admissions office, design the menu.
- [ ] **MVP** (4 weeks) — applicant and student menus, FAQ, contacts, links, forwarding to staff.
- [ ] **Extension** (4 weeks) — chances calculator, reminders, dormitory and scholarships, events, Mini App admin panel.
- [ ] **Growth** — smart search over university documents (RAG with GigaChat / YandexGPT), schedule and student account integration.

## Success metrics

Targets for the first semester:

- ≥ 70% of questions resolved without staff
- < 3 s response time for typical questions
- −40% repetitive requests to curators
- ≥ 4 / 5 average answer rating

## Author

Kirill Burdov, group SMARTb-24-1, Industrial University of Tyumen
