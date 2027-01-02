# ДЗ 6. Приложение на React и NestJS с AI-ассистентом

## Тема

Коллекция книг.

- Тема коллекции: книги
- Сущность и поля: интерфейс `IBook` в `apps/api/src/modules/book/interfaces/book.interfaces.ts` и класс `Book` в `apps/api/src/modules/book/entities/book.entity.ts` с полями `id`, `name`, `createAt`, `updateAt`. Конструктор `Book` принимает `id` и `name`; `createAt` и `updateAt` ставятся при создании. Метод `updateUpdateAt()` обновляет `updateAt`
- Пути клиента: `_заполнить, после появления proxy и fetch_`
- Пути NestJS: `POST /book`, `GET /book`, `GET /book/:id`
- JSON запроса POST: `{ "name": "строка" }`. Поле `name` обязательно: строка, минимум 1 символ, максимум 255 (`CreateBookDto`)
- JSON ответов GET и POST: сервис пока возвращает строки-заглушки, объекта книги в ответах нет

По заданию данные должны храниться в памяти NestJS. База данных, авторизация, деплой и внешние API не требуются. Сейчас в `apps/api` есть `BookRepository` с приватным массивом `Book[]`. `BookService` пока не вызывает репозиторий: HTTP-методы сервиса возвращают строки-заглушки.

В `docs/mockups/` лежат макеты интерфейса с примером коллекции книг. Это не рабочее приложение и не заменяет обязательные скриншоты.

## Текущее состояние проекта

Сейчас в репозитории есть каркас монорепозитория и две части приложения:

- pnpm workspaces: пакеты в `apps/*` и `packages/*`
- Turborepo: общие команды `dev`, `build`, `lint`
- Biome: линт и форматирование
- `apps/web`: React 19 + Vite + TypeScript. Точка входа — `apps/web/src/app/index.tsx`. Компонент `App` показывает `Hello World`
- `apps/api`: NestJS 11. Есть `main.ts` с глобальным `ValidationPipe`, `CoreModule` с `ConfigModule` и `BookModule`. Контроллер `BookController` объявлен на пути `book`. Сервис `BookService` пока возвращает строки-заглушки. Интерфейс книги лежит в `apps/api/src/modules/book/interfaces/book.interfaces.ts`. Класс `Book` в `apps/api/src/modules/book/entities/book.entity.ts` реализует `IBook`. `BookRepository` хранит записи в памяти. `CreateBookDto` принимает только `name`
- Vite слушает порт `3000`, NestJS — порт `3001`. Proxy `/api` в `apps/web/vite.config.ts` пока нет
- Обязательных скриншотов `docs/screenshots/react.png`, `nest.png` и `app.png` пока нет

React-форма, список, загрузка GET, POST и состояния пустого списка / ошибки ещё не реализованы.

## Требования к окружению

- Node.js `>=24.20.0`
- pnpm `11.24.0`

Для NestJS порт задаётся переменной `PORT`. Образец: `apps/api/.env.example` со значением `PORT=3001`. Если `PORT` не задан, `apps/api/src/main.ts` тоже слушает `3001`.

## Структура проекта

```text
homework-6/
  apps/
    web/                          # React-клиент на Vite
      index.html
      package.json
      vite.config.ts              # порт 3000, proxy пока нет
      src/app/index.tsx           # точка входа React
      src/app/app.tsx             # сейчас Hello World
      src/app/styles/
    api/                          # NestJS-каркас и модуль книг
      package.json
      .env.example                # PORT=3001
      src/main.ts                 # listen PORT ?? 3001, глобальный ValidationPipe
      src/core/core.module.ts     # ConfigModule и BookModule
      src/modules/book/           # модуль, контроллер, сервис, repository, DTO, entity Book, интерфейс IBook
      src/shared/                 # пусто, есть .gitkeep
  packages/
    typescript-config/            # общие tsconfig
  docs/
    mockups/                      # макеты UI, не сдаточные скриншоты
    screenshots/                  # добавить перед сдачей: react.png, nest.png, app.png
  package.json
  pnpm-workspace.yaml
  turbo.json
  biome.json
  README.md
```

## Установка и запуск

Из корня репозитория:

```bash
pnpm install
pnpm dev
```

`pnpm dev` запускает Turborepo-задачу `dev` в пакетах, где она есть:

- `apps/web`: `vite`
- `apps/api`: `nest start --watch`

Клиент и API должны работать одновременно.

Отдельный запуск:

```bash
pnpm --filter web dev
pnpm --filter api dev
```

Сборка и линт:

```bash
pnpm build
pnpm lint
```

Для NestJS при необходимости скопируйте окружение:

```bash
cp apps/api/.env.example apps/api/.env
```

## Адреса клиента и API

По текущей конфигурации:

- Клиент: `http://localhost:3000`
- NestJS напрямую: `http://localhost:3001`
- Маршруты NestJS: `http://localhost:3001/book` (`POST`, `GET`), `http://localhost:3001/book/:id` (`GET`)

Клиент пока не делает `fetch`, а proxy `/api` в `apps/web/vite.config.ts` нет. Адреса вида `/api/book` ещё не заданы.

После добавления proxy адреса в React и README должны совпасть с `vite.config.ts` и `PORT` NestJS. Если клиент будет ходить на `/api/...`, proxy должен направлять запрос на `http://localhost:3001`.

## Память NestJS

По заданию записи должны храниться в процессе NestJS. Обновление страницы при работающем сервере запись не стирает. Перезапуск NestJS очищает массив в памяти.

Записи хранятся в `BookRepository`: приватное свойство `books` типа `Book[]`. Обновление страницы при работающем сервере массив не очищает. Перезапуск NestJS очищает этот массив в памяти. `BookService` пока репозиторий не использует и возвращает строки-заглушки.

## Работа с AI-ассистентом

- Тема и коллекция; пути GET/POST и JSON: коллекция книг; поля `IBook` и `Book`: `id`, `name`, `createAt`, `updateAt`; NestJS-пути `/book`; JSON POST: `{ "name": "строка" }`; ответы GET и POST пока строки-заглушки.
- Источник каркаса: репозиторий начат с пустого README. Дальше в нём собраны pnpm workspaces, Turborepo, Biome, React + Vite в `apps/web` и каркас NestJS в `apps/api`.

Вклад AI для React-формы и списка в README пока не зафиксирован. Для NestJS зафиксированы четыре промпта: интерфейс книги, сущность книги, repository и CreateBookDto.

Одна строка = один промпт, один ассистент, фактические изменения этого промпта и проверка по нему. Колонка «Часть» общая для всех строк этой части.

| Часть | Ассистент | Требования | Фактические изменения | Проверка |
|---|---|---|---|---|
| React | `_заполнить_` | `_заполнить: полный текст промпта_` | Сейчас есть каркас: `apps/web/src/app/app.tsx` показывает `Hello World`. Форма, список и загрузка записей не приняты | см. GET, POST и обновление страницы в «Проверки приложения» |
| NestJS | Cursor | @homework-readme<br><br>Ты nest-js ращработчик<br><br>Требования:<br>1) необходимо в modules/book реализовать в book/interfeces book.intefaces.ts<br>2) интерфейс должне содержать следующие поля id, name, createAt, updateAt поля | `apps/api/src/modules/book/interfaces/book.interfaces.ts`: принят интерфейс `IBook` с полями `id`, `name`, `createAt`, `updateAt` | код принят; `pnpm --filter api lint` завершился без ошибок; сценарий GET/POST в этом шаге не проверялся |
|  | Cursor | тебе необходимо реализовать entity/book<br><br>1) сущность должно имплементировать интерфейс book;<br>2) конструктор должен принимать id и name, createAt и updateAt должны создаваться при вызове конструктора;<br>3) необходим публичный метод для того чтобы обновлять updateAt | `apps/api/src/modules/book/entities/book.entity.ts`: класс `Book` реализует `IBook`; конструктор принимает `id` и `name`, даты ставятся при создании; метод `updateUpdateAt()` обновляет `updateAt` | код принят; `pnpm --filter api lint` завершился без ошибок; сценарий GET/POST в этом шаге не проверялся |
|  | Cursor | @homework-readme<br><br>требования:<br><br>1) необходимо реализовать class repository используя паттер;<br>2) в данном классе должны быть реализованы методы для создания записи, возвращение одной записи по id (findById) и метод который возращает все записи;<br>3) записи храняться в памяти, то есть в классе необходимо добавить приватное свойство для book-entity которая будет хранить массив записией | `apps/api/src/modules/book/repository/book.repository.ts`: принят `BookRepository` с массивом `books`, методами `create`, `findById` и `findAll`. `apps/api/src/modules/book/book.module.ts`: `BookRepository` добавлен в providers | код принят; `pnpm --filter api lint` и `pnpm --filter api build` завершились без ошибок; сценарий GET/POST в этом шаге не проверялся |
|  | Cursor | необходимо добавить обновить dto create-book<br><br>требования:<br>1) используй class-validator и согласно entity book реализуй обязательные поля которые необходимы будут для запроса create<br>2) у нас будет один post запрос который будет отправлять только name<br>3) валидация min 1 символ должен быть в строке, само поле строка, максимальная длина строки 255 символов | `apps/api/src/modules/book/dto/create-book.dto.ts`: в `CreateBookDto` добавлено обязательное поле `name` с `@IsString()`, `@MinLength(1)` и `@MaxLength(255)` | `class-validator`: `{ name: 'Dune' }` и строка из 255 символов прошли; пустая строка, отсутствие `name`, число и строка из 256 символов отклонены. `pnpm --filter api lint` и `pnpm --filter api build` завершились без ошибок. HTTP POST в этом шаге не проверялся |

### Проверки приложения

Базовые сценарии пока нельзя проверить: клиент не запрашивает список, сервер не отдаёт коллекцию.

- GET: загрузка, пустое состояние и заполненный список; фактический результат: не проверялось, потому что GET коллекции и экраны загрузки ещё не реализованы
- POST через форму: ответ сервера и запись в списке без перезагрузки; фактический результат: не проверялось, формы и POST пока нет
- Обновление страницы при работающем NestJS: повторный GET и та же запись в списке; фактический результат: не проверялось, сохранение записей ещё не реализовано
- Выполненные дополнения: пока нет

Если делаете дополнения, распишите только выбранные пункты:

#### Пустые значения

- Форма на `''`: `_заполнить_`
- Форма на `' '`: `_заполнить_`
- Прямой POST с пустой строкой, статус: `_заполнить_`
- Прямой POST с пробелами, статус: `_заполнить_`
- Список после этих запросов: `_заполнить_`
- Файл и изменение: `_заполнить_`

#### Недоступность и восстановление сервера

- Отправка при остановленном NestJS: `_заполнить фактическую ошибку_`
- Обновление страницы при остановленном NestJS: `_заполнить фактическую ошибку загрузки_`
- После повторного запуска NestJS: `_заполнить результат загрузки и отправки_`
- Файл и изменение: `_заполнить_`

#### Дополнительная функция с AI

- Ассистент: `_заполнить_`
- Фактический запрос: `_заполнить_`
- Файл и принятое изменение: `_заполнить_`
- Результат проверки: `_заполнить_`

#### Ручной вклад

- Причина правки: `_заполнить_`
- Файл и изменение: `_заполнить_`
- Результат проверки: `_заполнить_`

### Скриншоты

Обязательные файлы пока не добавлены. Перед сдачей положите их в `docs/screenshots/` и оставьте рабочие ссылки. Допустим `.jpg`; тогда поправьте имена в ссылках. Со снимков уберите секреты и личные данные.

- [React: инструмент, запрос и фрагмент ответа](docs/screenshots/react.png).
- [NestJS: инструмент, запрос и фрагмент ответа](docs/screenshots/nest.png).
- [Приложение после обновления: форма, список и GET в Network](docs/screenshots/app.png).

На `react.png` и `nest.png` должны быть видны название инструмента, фактический запрос и фрагмент ответа.

На `app.png` после добавления записи и обновления страницы должны быть видны форма, список с этой записью и вкладка Network. Network открывают до обновления страницы, выбирают повторный GET и показывают ту же запись в Response.

## Что дописать после реализации

1. Тема, поля, пути и JSON.
2. React-компоненты: страница, форма и список.
3. NestJS: модуль, контроллер, сервис и массив в памяти.
4. Vite proxy и фактические адреса `/api`.
5. Два фактических запроса к AI: React и NestJS.
6. Результаты GET, POST и обновления страницы.
7. Выбранные дополнения, если их делаете.
8. Три скриншота, рабочие ссылки и публикация `docs/screenshots/` в git.
