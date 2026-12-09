const order = [];

function log(step, message) {
  order.push(step);
  console.log(step, message);
}

async function first() {
  log(2, "first: ДО await");
  await Promise.resolve();
  log(6, "first: ПОСЛЕ await");
}

async function second() {
  log(3, "second: ДО await");
  Promise.resolve();
  log(4, "second: СРАЗУ после (await больше нет)");
}

log(1, "Старт скрипта");

first();
second();

Promise.resolve().then(() => {
  log(7, "Promise.then");
});

setTimeout(() => {
  log(8, "setTimeout");
  console.assert(order.join("") === "12345678", "Без await шаг 4 выполняется до конца синхронного кода");
}, 0);

log(5, "Конец синхронного кода");
