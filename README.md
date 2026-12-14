# Playwright E2E Tests

Автотесты для веб-сервиса [playwright.dev](https://playwright.dev), написанные на [Playwright](https://playwright.dev/).

## Требования

- Node.js 18+
- npm

## Установка

```bash
npm install
npx playwright install chromium
```

## Запуск тестов

```bash
npm test
```

Или напрямую:

```bash
npx playwright test
```

## Просмотр HTML-отчёта

```bash
npm run report
```

Отчёт также сохраняется в папку `playwright-report/` после каждого запуска.

## Что тестируется

1. **Наличие текстов на странице** — проверка главного заголовка и ключевого слогана на главной странице playwright.dev.
2. **Интерактивные элементы и форма поиска** — открытие поиска, ввод запроса `locator`, проверка введённого значения и закрытие поиска клавишей `Escape`.
3. **Переход на другую страницу сайта** — клик по ссылке «Get started», проверка изменения URL и заголовка на странице установки.

## Структура проекта

```text
playwright-e2e-tests/
├── tests/
│   └── example.spec.ts   # три теста
├── playwright.config.ts  # конфигурация Playwright
├── package.json
├── README.md
└── docs/
    ├── test-results1.png  # скриншот успешного прогона
    └── test-results2.png  # show-report
```

## Результат прохождения тестов

![Результат прогона](./docs/test-results1.png)
![show-report](./docs/test-results2.png)

## Автор

Быканов Андрей, группа 01-23.ИСИП.ОД.9