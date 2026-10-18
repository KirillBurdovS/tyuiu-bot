import { useState } from "react";
import { BlockView } from "./BlockView";
import { blocksOf, findBlock, type Role } from "./data";

type Step =
  | { name: "welcome" }
  | { name: "menu"; role: Role }
  | { name: "answer"; role: Role; blockId: string };

export function ChatPreview() {
  const [step, setStep] = useState<Step>({ name: "welcome" });
  const block = step.name === "answer" ? findBlock(step.role, step.blockId) : null;

  return (
    <div className="screen">
      <div className="thread">
        {step.name === "welcome" ? (
          <div className="bubble bot">
            <p>Здравствуйте! Я помощник университета. Кто вы?</p>
          </div>
        ) : null}
        {step.name === "menu" ? (
          <>
            <div className="bubble user">
              <p>{step.role === "applicant" ? "Абитуриент" : "Студент"}</p>
            </div>
            <div className="bubble bot">
              <p>
                {step.role === "applicant"
                  ? "Раздел для абитуриентов. Выберите, что интересует."
                  : "Раздел для студентов. Выберите, что интересует."}
              </p>
            </div>
          </>
        ) : null}
        {step.name === "answer" && block ? (
          <>
            <div className="bubble user">
              <p>{block.title}</p>
            </div>
            <div className="bubble bot">
              <BlockView
                key={`${step.role}-${block.id}`}
                block={block}
                onMenu={() => setStep({ name: "menu", role: step.role })}
              />
            </div>
          </>
        ) : null}
      </div>
      {step.name === "welcome" ? (
        <div className="keys">
          <button type="button" className="key" onClick={() => setStep({ name: "menu", role: "applicant" })}>
            Абитуриент
          </button>
          <button type="button" className="key" onClick={() => setStep({ name: "menu", role: "student" })}>
            Студент
          </button>
        </div>
      ) : null}
      {step.name === "menu" ? (
        <div className="keys">
          {blocksOf(step.role).map((item, index, items) => (
            <button
              key={item.id}
              type="button"
              className={index === items.length - 1 && items.length % 2 === 1 ? "wide" : "key"}
              onClick={() => setStep({ name: "answer", role: step.role, blockId: item.id })}
            >
              {item.title}
            </button>
          ))}
          <button type="button" className="wide" onClick={() => setStep({ name: "welcome" })}>
            Назад
          </button>
        </div>
      ) : null}
    </div>
  );
}
