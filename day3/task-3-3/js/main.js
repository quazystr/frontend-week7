import { createChecks } from "../../../checks.js";

/**
 * Модуль main.js
 * Демонстрация потери контекста в обработчике событий и её исправление через bind.
 */

const logEl = document.getElementById("log");
function log(msg, type = "") {
  const div = document.createElement("div");
  div.textContent = msg;
  if (type === "error") div.style.color = "#f48771";
  if (type === "ok") div.style.color = "#89d185";
  logEl.appendChild(div);
}

// ==========================================
// КОНТРОЛЛЕР
// ==========================================
const panelController = {
  count: 0,
  name: "PanelController",

  handleClick(event) {
    if (this === undefined) {
      log("Отдельный вызов: this === undefined.", "error");
      return this;
    }

    if (this === event?.currentTarget) {
      log(`Прямой обработчик: this === event.currentTarget (#${this.id}).`);
      return this;
    }

    if (this !== panelController) {
      return;
    }

    this.count += 1;
    log(`✅ УСПЕХ: this.name = "${this.name}", count = ${this.count}`, "ok");
    return this;
  },

  init(btnBroken, btnFixed) {
    // 1. Демонстрация проблемы: прямая передача метода
    // В обычном DOM-обработчике this равен event.currentTarget.
    btnBroken.addEventListener("click", this.handleClick);

    // 2. Исправление: создаем привязанную функцию и сохраняем её в свойство
    this.boundHandleClick = this.handleClick.bind(this);

    // 3. Вешаем именно привязанную версию
    btnFixed.addEventListener("click", this.boundHandleClick);

    log("Обработчики добавлены. Попробуйте нажать кнопки 1 и 2.");
  },

  destroy(btnBroken, btnFixed) {
    // Удаляем прямую ссылку (работает, т.к. это та же функция)
    btnBroken.removeEventListener("click", this.handleClick);

    // Удаляем привязанную ссылку (работает, т.к. мы сохранили её в this.boundHandleClick)
    btnFixed.removeEventListener("click", this.boundHandleClick);

    log("Оба обработчика успешно удалены через removeEventListener.", "ok");
  },
};

// ==========================================
// ИНИЦИАЛИЗАЦИЯ И ПРОВЕРКИ
// ==========================================
const btnBroken = document.getElementById("btn-broken");
const btnFixed = document.getElementById("btn-fixed");
const btnRemove = document.getElementById("btn-remove");

// Запускаем инициализацию
panelController.init(btnBroken, btnFixed);

// Обработчик для кнопки удаления
btnRemove.addEventListener("click", () => {
  panelController.destroy(btnBroken, btnFixed);
});

// ==========================================
// АВТОМАТИЧЕСКИЕ ПРОВЕРКИ (console.assert)
// ==========================================

const checks = createChecks();

// Проверка 1: Убедимся, что boundHandleClick действительно существует
checks.assert(
  typeof panelController.boundHandleClick === "function",
  "Привязанная функция должна быть сохранена в свойстве",
);

// Проверка 2: Убедимся, что bind создал НОВУЮ функцию, а не изменил старую
checks.assert(
  panelController.handleClick !== panelController.boundHandleClick,
  "bind должен возвращать новую функцию, а не изменять исходную",
);

// Отдельный вызов в модуле и вызов браузером через DOM дают разный this.
const lostContextFn = panelController.handleClick;
checks.assert(lostContextFn() === undefined, "Отдельный вызов получает undefined");

const initialCount = panelController.count;
btnBroken.click();
checks.assert(
  panelController.count === initialCount && logEl.lastElementChild.textContent.includes("#btn-broken"),
  "Прямой обработчик получает кнопку и не меняет счётчик контроллера",
);
btnFixed.click();
checks.assert(panelController.count === initialCount + 1, "Обработчик с bind меняет счётчик контроллера");
panelController.count = initialCount;

if (checks.passed) {
  log("Все автоматические проверки console.assert пройдены.", "ok");
}
