import { useState } from "react";
import { ChatPreview } from "./ChatPreview";
import { MiniPreview } from "./MiniPreview";

type Surface = "chat" | "app";

export function App() {
  const [surface, setSurface] = useState<Surface>("chat");

  return (
    <div className="stage">
      <div className="phone">
        <header className="top">
          <p className="brand">ТИУ</p>
          <h1 className="title">Помощник</h1>
          <p className="subtitle">Абитуриентам и студентам</p>
          <div className="modes">
            <button
              type="button"
              className={surface === "chat" ? "active" : undefined}
              onClick={() => setSurface("chat")}
            >
              Чат
            </button>
            <button
              type="button"
              className={surface === "app" ? "active" : undefined}
              onClick={() => setSurface("app")}
            >
              Приложение
            </button>
          </div>
        </header>
        <div className="stripe" />
        {surface === "chat" ? <ChatPreview /> : <MiniPreview />}
      </div>
      <p className="foot">
        Цвета с сайта вуза: тёмно-синий логотипа, яркий синий кнопок, белый фон. Баллы и кабинеты —
        пример, не данные ТИУ.
      </p>
    </div>
  );
}
