# E. Vilde tee 60 Korteriühistu Website

Современный веб-сайт для жилищного товарищества, построенный на React + Vite.

## Технологии

- **React 18** - UI библиотека
- **Vite** - Сборщик и dev-сервер
- **React Router** - Маршрутизация
- **CSS3** - Стилизация с CSS переменными

## Установка и запуск

1. Установите зависимости:
```bash
npm install
```

2. Запустите dev-сервер:
```bash
npm run dev
```

3. Соберите для production:
```bash
npm run build
```

4. Предпросмотр production сборки:
```bash
npm run preview
```

## Структура проекта

```
src/
├── components/          # Переиспользуемые компоненты
│   ├── Layout.jsx      # Основной layout с навигацией
│   ├── Footer.jsx      # Футер
│   ├── ScrollToTop.jsx # Кнопка прокрутки вверх
│   ├── Hero.jsx        # Hero секция
│   ├── EmergencyBanner.jsx
│   ├── QuickActions.jsx
│   ├── NewsSection.jsx
│   ├── AboutSection.jsx
│   ├── NewsletterSection.jsx
│   └── MultiStepForm.jsx # Многошаговая форма
├── pages/              # Страницы приложения
│   ├── HomePage.jsx
│   ├── MeterReadingPage.jsx
│   ├── ContactUpdatePage.jsx
│   ├── ParkingPage.jsx
│   ├── InvoicePage.jsx
│   ├── BoardPage.jsx
│   ├── ReportsPage.jsx
│   ├── ProtocolsPage.jsx
│   └── DocumentsPage.jsx
├── App.jsx             # Главный компонент с роутингом
├── main.jsx            # Точка входа
└── index.css           # Глобальные стили
```

## Особенности

- ✅ Адаптивный дизайн для всех устройств
- ✅ Многошаговые формы с валидацией
- ✅ Плавные анимации и переходы
- ✅ Оптимизированная навигация
- ✅ Современный UI/UX дизайн
- ✅ Доступность (ARIA labels)

## Улучшения Phase 1

Все улучшения из плана Phase 1 реализованы:
- Hero секция с приветствием
- Быстрые действия (Quick Actions)
- Виджет новостей
- Баннер экстренных контактов
- Оптимизированные формы
- Мобильная оптимизация
