import { useState } from "react";
import { BlockView } from "./BlockView";
import { blocksOf, findBlock, type Role } from "./data";

export function MiniPreview() {
  const [role, setRole] = useState<Role>("applicant");
  const [blockId, setBlockId] = useState<string | null>(null);
  const block = blockId ? findBlock(role, blockId) : null;

  return (
    <div className="screen">
      <div className="panel">
        {block ? (
          <div className="stack">
            <div className="back-row">
              <button type="button" className="key" onClick={() => setBlockId(null)}>
                Назад
              </button>
              <h2>{block.title}</h2>
            </div>
            <BlockView key={`${role}-${block.id}`} block={block} onMenu={() => setBlockId(null)} />
          </div>
        ) : (
          <div className="stack">
            <div className="roles">
              <button
                type="button"
                className={role === "applicant" ? "active" : undefined}
                onClick={() => setRole("applicant")}
              >
                Абитуриент
              </button>
              <button
                type="button"
                className={role === "student" ? "active" : undefined}
                onClick={() => setRole("student")}
              >
                Студент
              </button>
            </div>
            <p className="lead">В приложении блок — карточка: название и зачем он нужен.</p>
            {blocksOf(role).map((item) => (
              <button key={item.id} type="button" className="card" onClick={() => setBlockId(item.id)}>
                <strong>{item.title}</strong>
                <span>{item.hint}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
