# Vending Machine

A modern vending machine simulator built with Next.js and TypeScript.

## Features

- **Drink Selection**: Cola (₩1,100), Water (₩600), Coffee (₩700)
- **Payment Methods**: Cash and card payments
- **Cash Denominations**: ₩100, ₩500, ₩1,000, ₩5,000, ₩10,000
- **Inventory Management**: Real-time stock tracking
- **Change Calculation**: Automatic change return
- **Loading States**: Visual feedback during dispensing

## Tech Stack

- Next.js 15.3.1
- TypeScript
- NextUI (HeroUI)
- Tailwind CSS
- React Context + useReducer

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## How to Use

1. Select a drink
2. Choose payment method (cash or card)
3. Complete payment
4. Wait for dispensing
5. Collect your drink and change

## Build for Production

```bash
npm run build
npm start
```

## License

MIT License
