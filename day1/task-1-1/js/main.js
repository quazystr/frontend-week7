// 1. Второй Promise.then
// 2. Вложенная queueMicrotask
// 3. Два таймера с нулевой задержкой

const order = [];

function log(letter, message) {
  order.push(letter);
  console.log(`${letter} ${message}`);
}

log("A", "(Call Stack)");

setTimeout(() => {
  log("B", "(Task: Таймер 1)");
}, 0);

Promise.resolve().then(() => {
  log("C", "(Microtask: Promise 1)");

  // Вложенная microtask
  queueMicrotask(() => {
    log("D", "(Microtask: Вложенная queueMicrotask)");
  });

  // Второй (цепочка) Promise.then
  Promise.resolve().then(() => {
    log("E", "(Microtask: Цепочка Promise 2)");
  });
});

queueMicrotask(() => {
  log("F", "(Microtask: Начальная queueMicrotask)");
});

setTimeout(() => {
  log("G", "(Task: Таймер 2)");
  console.assert(order.join("") === "AHCFDEBG", "Порядок вывода: A H C F D E B G");
}, 0);

log("H", "(Call Stack)");
