import { useState } from "react";
import {
  CONTACTS,
  DEADLINES,
  EVENTS,
  FAQ,
  LINKS,
  PROGRAMS,
  TEXT,
  type Block,
} from "./data";

function Card({
  title,
  meta,
  selected,
  onClick,
}: {
  title: string;
  meta: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button type="button" className={selected ? "card selected" : "card"} onClick={onClick}>
      <strong>{title}</strong>
      <span>{meta}</span>
    </button>
  );
}

function Helpful({ onMenu }: { onMenu: () => void }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  if (vote === null) {
    return (
      <div className="stack">
        <p className="lead">Ответ помог?</p>
        <div className="roles">
          <button type="button" onClick={() => setVote("yes")}>
            Да
          </button>
          <button type="button" onClick={() => setVote("no")}>
            Нет, к сотруднику
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="stack">
      <p className="lead">
        {vote === "yes"
          ? "Оценку записал. Так считаем, сколько вопросов бот закрывает сам."
          : "Передал вопрос в беседу сотрудников. Ответ придёт в этот диалог."}
      </p>
      <button type="button" className="key" onClick={onMenu}>
        В меню
      </button>
    </div>
  );
}

export function BlockView({ block, onMenu }: { block: Block; onMenu: () => void }) {
  const [score, setScore] = useState("231");
  const [picked, setPicked] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState(false);

  if (block.kind === "programs") {
    return (
      <div className="stack">
        <p className="lead">Бакалавриат. Нажмите направление, чтобы раскрыть карточку.</p>
        {PROGRAMS.map((program) => (
          <Card
            key={program.name}
            title={program.name}
            selected={picked === program.name}
            meta={
              picked === program.name
                ? `${program.meta}. Стоимость и места — поля базы, на макете не заполнены.`
                : program.meta
            }
            onClick={() => setPicked(picked === program.name ? null : program.name)}
          />
        ))}
        <Helpful onMenu={onMenu} />
      </div>
    );
  }

  if (block.kind === "calculator") {
    const value = Number(score);
    const valid = Number.isFinite(value) && value > 0 && value < 400;
    const pass = valid ? PROGRAMS.filter((program) => value >= program.score) : [];
    const miss = valid ? PROGRAMS.filter((program) => value < program.score) : [];
    return (
      <div className="stack">
        <p className="lead">Сумма баллов ЕГЭ по трём предметам. Сравнение с проходными прошлого года.</p>
        <input
          className="field"
          inputMode="numeric"
          value={score}
          onChange={(event) => setScore(event.target.value)}
          placeholder="Например, 231"
        />
        {valid ? (
          <>
            <p className="group-label">
              {pass.length > 0 ? "Проходите на бюджет" : "На бюджет по этим баллам не проходите"}
            </p>
            {pass.map((program) => (
              <Card key={program.name} title={program.name} meta={`проходной ${program.score}`} />
            ))}
            {miss.length > 0 ? <p className="group-label">Не хватает баллов</p> : null}
            {miss.map((program) => (
              <Card
                key={program.name}
                title={program.name}
                meta={`проходной ${program.score} · не хватает ${program.score - value}`}
              />
            ))}
          </>
        ) : (
          <p className="lead">Введите сумму от 1 до 399.</p>
        )}
        <Helpful onMenu={onMenu} />
      </div>
    );
  }

  if (block.kind === "faq") {
    return (
      <div className="stack">
        {FAQ.map((item) => (
          <Card
            key={item.q}
            title={item.q}
            selected={openFaq === item.q}
            meta={openFaq === item.q ? item.a : "Открыть ответ"}
            onClick={() => setOpenFaq(openFaq === item.q ? null : item.q)}
          />
        ))}
        <Helpful onMenu={onMenu} />
      </div>
    );
  }

  if (block.kind === "ask") {
    return (
      <div className="stack">
        {sent ? (
          <p className="lead">
            Вопрос ушёл сотрудникам: «{question.trim()}». Ответ придёт в этот диалог, а формулировка
            попадёт в список того, чего в базе ещё нет.
          </p>
        ) : (
          <>
            <p className="lead">Напишите вопрос своими словами. Бот не выдумывает ответ.</p>
            <input
              className="field"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Можно ли пересдать экзамен дважды"
            />
            <button
              type="button"
              className="key"
              onClick={() => {
                if (question.trim()) setSent(true);
              }}
            >
              Отправить сотруднику
            </button>
          </>
        )}
        <button type="button" className="key" onClick={onMenu}>
          В меню
        </button>
      </div>
    );
  }

  const pairs =
    block.kind === "links"
      ? LINKS
      : block.kind === "contacts"
        ? CONTACTS
        : block.kind === "events"
          ? EVENTS
          : block.kind === "schedule"
            ? DEADLINES
            : block.kind === "plan"
              ? ([
                  ["Базы данных", "72 часа · экзамен · курсовая"],
                  ["Сети", "54 часа · зачёт"],
                ] as [string, string][])
              : null;

  return (
    <div className="stack">
      {TEXT[block.kind] ? <p className="lead">{TEXT[block.kind]}</p> : null}
      {block.kind === "schedule" ? (
        <p className="lead">Само расписание — ссылка на актуальное. Бот держит рядом сроки.</p>
      ) : null}
      {block.kind === "plan" ? (
        <p className="lead">Дисциплины семестра, часы и форма контроля. Пример строк из базы:</p>
      ) : null}
      {pairs?.map(([title, meta]) => (
        <Card key={title} title={title} meta={meta} />
      ))}
      <Helpful onMenu={onMenu} />
    </div>
  );
}
