# GG Editor Survey

Опросник для отбора монтажеров Global Generation с анкетой, сохранением откликов и административной панелью.

## Что внутри

- открытая главная страница без PIN-кода;
- анкета по адресу `/s/editor`;
- сохранение ответов в PostgreSQL через Prisma;
- админка из исходного шаблона;
- seed-скрипт для создания опросника монтажеров.

## Быстрый старт

```bash
npm install
cp .env.example .env
```

Заполнить в `.env`:

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
ADMIN_EMAIL="admin@globalgeneration.com"
ADMIN_PASSWORD="your-secure-password"
ADMIN_NAME="Admin"
```

Применить миграции и создать данные:

```bash
npx prisma migrate deploy
npm run seed
npm run seed:editor
```

Запуск локально:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

## URL

- `/` — лендинг отбора монтажеров
- `/s/editor` — анкета монтажера
- `/admin` — админка
- `/admin/surveys/[id]/responses` — отклики по конкретному опросу
- `/admin/surveys/[id]/responses/[rid]` — детальный просмотр отклика

## Где смотреть отклики

1. Откройте `/admin`.
2. Войдите под пользователем из `.env`: `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
3. В списке опросов найдите `editor`.
4. Нажмите `Ответы`.
5. Внутри можно открыть конкретный отклик, поменять статус, добавить заметку или выгрузить CSV.

## Тестовое в анкете

В анкету добавлен блок с тестовым заданием:

- смонтировать фрагмент на 40-50 секунд;
- обыграть референс в стилистике канала Global Generation;
- использовать только ассеты Global Generation;
- After Effects 2025 обязателен для работы с ассетами;
- стоки запрещены;
- нужен аккуратный саунд-дизайн;
- сдача: MP4, 1920x1080, файл `Имя_Фамилия_Test_Edit`.

Материалы и референс уже вставлены в текст вопроса в `prisma/seed-editor.ts`.
