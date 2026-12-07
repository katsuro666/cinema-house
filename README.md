# КиноДом

Frontend онлайн кинотеатра на Nuxt 4 и Nuxt UI.

## Стек

- **Фреймворк:** Nuxt 4 + TypeScript
- **UI и стили:** Tailwind CSS 4 + Nuxt UI 4, Swiper, VueUse
- **Состояние и API:** Pinia, Orval
- **Витрина компонентов:** Storybook 11
- **Тестирование:** Vitest + Happy DOM
- **Качество кода:** Oxlint + Oxfmt + Lefthook

## Быстрый старт

```bash
pnpm install
pnpm dev
```

Приложение откроется по адресу `http://localhost:3000`.

## Команды

### Разработка и сборка

```bash
pnpm dev              # запуск dev-сервера (http://localhost:3000)
pnpm build            # сборка продакшн-версии
pnpm preview          # предпросмотр продакшн-сборки
pnpm generate:api     # генерация API-типов и клиентов через Orval
```

### Storybook

```bash
pnpm storybook        # запуск витрины компонентов (http://localhost:6006)
pnpm storybook:build  # сборка статической версии Storybook
```

### Тесты и проверка кода

```bash
pnpm test             # запуск юнит-тестов (Vitest)
pnpm test:ui          # запуск тестов с визуальным интерфейсом
pnpm lint             # проверка кода линтером (Oxlint)
pnpm lint:fix         # автоисправление ошибок линтера
pnpm fmt              # форматирование кода (Oxfmt)
pnpm fmt:check        # проверка форматирования
pnpm typecheck        # проверка типов TypeScript
```

## Структура проекта

```text
.storybook/    # конфигурация Storybook
app/
  api/         # автоматически сгенерированные типы и запросы
  assets/      # стили и импортируемые ресурсы
  components/  # переиспользуемые Vue-компоненты и их .stories.ts + test.ts
  composables/ # переиспользуемая логика
  constants/   # проектные константы
  layouts/     # шаблоны страниц
  pages/       # маршруты приложения
  stores/      # сторы приложения
  stories/     # истории Storybook (компоненты Nuxt UI)
  utils/       # переиспользуемые утилиты-хэлперы
public/
  fonts/       # локальные шрифты
  images/      # статичные изображения
```

Для установки и обновления зависимостей используйте только `pnpm`: это зафиксированный менеджер пакетов проекта.
