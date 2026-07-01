# GG Editor Survey

Опросники для отбора специалистов Global Generation с анкетами, сохранением откликов и административной панелью.

## Что внутри

- открытая главная страница без PIN-кода;
- анкета по адресу `/s/editor`;
- сохранение ответов в PostgreSQL через Prisma;
- админка из исходного шаблона;
- seed-скрипт для создания опросника монтажеров.
- отдельная вакансия продюсера YouTube-упаковки с кейсами и тестовым.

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
npm run seed:youtube-packaging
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

## Деплой

Проект использует тот же deployment-ready шаблон, что и `GG-Mentor-Survey`:
Next.js standalone build, Prisma + Neon PostgreSQL и multi-stage Dockerfile.

Перед первым запуском в production:

```bash
npx prisma migrate deploy
npm run seed
npm run seed:editor
npm run seed:youtube-packaging
```

Для контейнерного деплоя:

```bash
docker build -t gg-editor-survey .
docker run --env-file .env -p 3000:3000 gg-editor-survey
```

Обязательные переменные окружения перечислены в `.env.example`. AWS/ECR/EC2
скрипт из `GG-Mentor-Survey` намеренно не скопирован: он содержит адреса и имена
старой инфраструктуры и должен настраиваться отдельно для нового сервиса.

## URL

- `/` — лендинг отбора монтажеров
- `/s/editor` — анкета монтажера
- `/youtube-packaging` — лендинг вакансии продюсера YouTube-упаковки
- `/s/youtube-packaging` — анкета продюсера YouTube-упаковки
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
