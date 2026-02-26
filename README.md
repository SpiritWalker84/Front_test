## Тестовое задание: Редактор параметров

### Структура решения

- Все типы (`Param`, `ParamValue`, `Model`, `Props`) и оба компонента (`ParamEditor`, `ParamField`) находятся в одном файле `ParamEditor.tsx`, как требует условие задания: «Решение оформить в виде одного файла со всеми компонентами и типами».

### Как запустить

```bash
npm i && npm test && npm run dev
```

- `npm test` — один прогон тестов (Vitest), процесс завершится.
- `npm run dev` — запуск приложения на `http://localhost:5173`.

Для разработки: `npm run test:watch` — тесты в watch-режиме.

---

### Соответствие критериям

| Требование | Выполнено |
|------------|-----------|
| React (TypeScript), редактирование `Model` по `params` и `model` | ✓ Компонент `ParamEditor`, все параметры видны сразу, редактируемы |
| `getModel()` возвращает полную структуру `Model` со всеми значениями | ✓ |
| Только текстовые параметры (`type: 'string'`, Input) | ✓ В `ParamField` обрабатывается `type: 'string'` |
| Расширяемая архитектура (легко добавить новые типы параметров) | ✓ `ParamField` по `param.type` (switch), добавление number/enum — новая ветка case |
| Один файл со всеми компонентами и типами | ✓ `ParamEditor.tsx`: типы `Param`, `ParamValue`, `Model`, `Props`, `ParamEditor`, `ParamField` |
| Unit-тесты: отображение полей по `params`, инициализация из `model.paramValues`, `getModel()` после изменений | ✓ `ParamEditor.test.tsx` (Vitest + React Testing Library) |
| Корректность, типизация, качество компонентов, работа со state, читаемость | ✓ Типы, один источник правды в state (`valuesByParamId`), тесты проходят |
| История коммитов | Репозиторий/архив — при отправке сделать коммиты по шагам (например: задание, тесты, README) |

---

### Вывод тестов

```text
> npm run test
> vitest run

 RUN  v1.6.1 C:/projects/Study/project D

 ✓ ParamEditor.test.tsx (3)
   ✓ ParamEditor (3)
     ✓ renders inputs for all params
     ✓ initializes values from model.paramValues
     ✓ getModel() returns updated values after change

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Duration  3.40s
```

