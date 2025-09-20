React + Redux Toolkit Starter

Це приклад проєкту, який показує, як переписати існуючу логіку Redux на Redux Toolkit для спрощення коду та зменшення бойлерплейту.

Що всередині

React 18 + Vite – сучасна збірка

Redux Toolkit (@reduxjs/toolkit) – сучасний state-management

React-Redux – інтеграція Redux з React

Todos Demo – приклад slice зі звичайними та асинхронними діями

Встановлення
npm install

Запуск у режимі розробки
npm run dev


Відкрий у браузері http://localhost:5173/

Структура проєкту
src/
  app/              # Store, hooks
  features/
    todos/          # Слайс Todos + компонент
  App.jsx           # Головний компонент
  main.jsx          # Точка входу