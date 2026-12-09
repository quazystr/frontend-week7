# Входной барьер недели 8

[Focus Timer на GitHub Pages](https://quazystr.github.io/frontend-week7/focus-timer/)

## 1. Завершение сессии и повторный Start

- **Симптом.** Завершённая сессия становилась видна в истории после перезагрузки. После завершения можно было нажать Start у таймера с пустым остатком.
- **Причина.** Интерфейс истории не получал обновление при добавлении записи. Контроллер допускал Start в состоянии `done`. При паузе на границе дедлайна таймер сохранял нулевой остаток без завершения. При уничтожении контроллер менял только внутренний статус.
- **Файлы.** [focus-timer/js/main.js](focus-timer/js/main.js), [focus-timer/js/controller.js](focus-timer/js/controller.js), [focus-timer/js/timer.js](focus-timer/js/timer.js).
- **Коммиты.** [Обновление истории](https://github.com/quazystr/frontend-week7/commit/576a1bc), [блокировка Start](https://github.com/quazystr/frontend-week7/commit/8cce806).
- **GitHub Pages.** Результат повторного запуска будет в сценарии 7 ниже.

## 2. Настройки, перерыв и длительность сессии

- **Симптом.** Reset оставлял отложенную запись настроек. У фокуса и перерыва были отдельные поля, но переключателя режима не было. Изменение поля во время отсчёта меняло записанную в историю длительность.
- **Причина.** Кнопка Reset управляла только отсчётом. Переменная `mode` всегда равнялась `"focus"`. При завершении контроллер запрашивал текущее значение поля вместо длительности, с которой создан таймер.
- **Файлы.** [focus-timer/index.html](focus-timer/index.html), [focus-timer/js/main.js](focus-timer/js/main.js), [focus-timer/js/controller.js](focus-timer/js/controller.js), [focus-timer/js/settings.js](focus-timer/js/settings.js).
- **Коммиты.** [Обновление длительности в idle](https://github.com/quazystr/frontend-week7/commit/7874ee8). [Reset, перерыв и длительность истории](https://github.com/quazystr/frontend-week7/commit/8a1af37).
- **GitHub Pages.** Результат повторного запуска будет в сценариях 7, 10 и 12 и в дополнительной проверке перерыва.

## 3. Честные проверки

- **Симптом.** Логи 3.3, 3.4 и 5.1 содержали неверные объяснения. Часть проверок всегда проходила или всегда падала. Ряд страниц сообщал об успехе даже после провала проверки.
- **Причина.** Проверки принимали литерал `true`, снимали ожидаемое состояние слишком поздно или проверяли порядок до завершения асинхронных действий. В 3.3 сравнивались две разные функции, созданные двумя вызовами `bind`. Итоговые сообщения не зависели от результатов `console.assert`.
- **Файлы.** [checks.js](checks.js), скрипты затронутых заданий в `day1`–`day5`, [day3/README.md](day3/README.md), [day5/README.md](day5/README.md), [day7/review.md](day7/review.md), [focus-timer/README.md](focus-timer/README.md). Добавлены [README дня 4](day4/README.md) и оглавление в [корневом README](README.md).
- **Коммит.** [Исправление учебных проверок](https://github.com/quazystr/frontend-week7/commit/8a1af37).
- **GitHub Pages.** Повторный прогон опубликованной версии ожидается после развёртывания.
