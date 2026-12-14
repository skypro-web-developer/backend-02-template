# REST API библиотеки (Express + MongoDB)

## Запуск

1. Установить и запустить MongoDB.
2. `npm install`
3. Создать `.env` по образцу `.env.example`.
4. `npm run dev` (разработка) или `npm start`.

API: http://127.0.0.1:3005

## Роуты

| Метод | Путь | Действие |
| --- | --- | --- |
| GET | /users, /books | список |
| POST | /users, /books | создание |
| GET | /users/:id, /books/:id | получение по id |
| PUT, PATCH | /users/:id, /books/:id | изменение |
| DELETE | /users/:id, /books/:id | удаление |

## Поля

- Пользователь: `name`, `surname` (2–20 символов), `username` (ровно 5 символов).
- Книга: `title`, `author` (2–20 символов), `year` (число).
