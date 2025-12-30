# My React Application

Сучасний веб-додаток, створений з використанням React, Vite та Material-UI (MUI). Проект демонструє створення адаптивних компонентів та їх інтеграцію в єдиний інтерфейс.

## 🚀 Особливості проекту

- ⚛️ **React 19** - найновіша версія бібліотеки для створення інтерфейсів
- ⚡ **Vite** - швидкий інструмент збірки з HMR (Hot Module Replacement)
- 🎨 **Material-UI v7** - сучасна бібліотека компонентів з адаптивним дизайном
- 📱 **Responsive Design** - повна адаптивність під всі розміри екранів
- ✨ **Custom Components** - власні переviикористовувані компоненти

## 📦 Технології

- React 19.2.0
- Vite 7.2.4
- Material-UI 7.3.6
- Emotion (для стилізації)
- ESLint (для якості коду)

## 🏗️ Структура проекту

```
my-react-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Компонент шапки з AppBar
│   │   ├── Card.jsx        # Адаптивні картки з зображеннями
│   │   └── Form.jsx        # Форма з валідацією
│   ├── App.jsx             # Головний компонент
│   ├── App.css             # Стилі додатку
│   └── main.jsx            # Точка входу
├── public/                  # Статичні файли
└── package.json            # Залежності проекту
```

## 🛠️ Компоненти

### Header
Адаптивна шапка з використанням MUI AppBar:
- Підтримка кнопок дій
- Responsive навігація
- Кастомізація через props

### Card
Картки для відображення контенту:
- Адаптивна сітка (1/2/3 колонки)
- Зображення та опис
- Кнопки дій
- Hover ефекти

### Form
Контактна форма з валідацією:
- Динамічна генерація полів
- Валідація email та обов'язкових полів
- Відображення помилок
- Повідомлення про успішну відправку

## 📋 Встановлення та запуск

### Встановлення залежностей
```bash
npm install
```

### Запуск в режимі розробки
```bash
npm run dev
```
Додаток буде доступний за адресою: `http://localhost:5173`

### Збірка для продакшену
```bash
npm run build
```

### Перегляд збірки
```bash
npm run preview
```

### Перевірка коду (ESLint)
```bash
npm run lint
```

## 🎯 Використання компонентів

### Header
```jsx
<Header 
  title="My Application" 
  actionButtonText="Contact"
  onActionClick={handleClick}
/>
```

### Card
```jsx
<Card
  title="React"
  description="A JavaScript library for building user interfaces"
  image="https://example.com/image.jpg"
  primaryActionText="Learn More"
  secondaryActionText="Share"
  onPrimaryAction={handlePrimaryAction}
  onSecondaryAction={handleSecondaryAction}
/>
```

### Form
```jsx
<Form 
  title="Contact Form"
  fields={[
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'message', label: 'Message', multiline: true, rows: 4 }
  ]}
  onSubmit={handleSubmit}
  submitButtonText="Send"
/>
```

## 🎨 Адаптивність

Додаток повністю адаптивний і коректно відображається на всіх пристроях:
- **Mobile (xs)**: < 600px - 1 колонка
- **Tablet (sm)**: ≥ 600px - 2 колонки
- **Desktop (md+)**: ≥ 900px - 3 колонки

## 🔧 Налаштування

### Тема Material-UI
Тема налаштовується в [App.jsx](src/App.jsx):
```jsx
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});
```

### ESLint
Конфігурація ESLint знаходиться в [eslint.config.js](eslint.config.js)

## 📝 Ліцензія

Приватний проект для навчальних цілей.

## 👨‍💻 Автор

Створено в рамках навчального курсу Hillel IT School

---

**Happy Coding! 🚀**
