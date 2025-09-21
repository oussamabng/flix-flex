# 🛒 Temtem One – Categories App (Technical Test)

A **React Native (Expo)** application developed as part of the **technical test** for the **Mobile Developer** role at <img src="https://temtemone.com/_next/static/media/Logo-temtemOne.15009a93.svg" alt="Temtem" height="24" style="vertical-align: middle;" />

This app allows users to **explore services available on Temtem One**, displayed in a **modern grid layout** with dynamic fetching from the official API.

[![Watch Demo](https://img.shields.io/badge/▶️%20Watch%20Demo-purple?style=for-the-badge)](https://naviresto-api.s3.eu-west-1.amazonaws.com/temtem-services.mp4)

---

## ✨ Features

- 📦 **Dynamic categories** fetched from Temtem One API
- 🧩 **Grid layout** (3 columns, always left-aligned)
- ➕ **Expandable “Autres services” card** → show more categories
- ➖ **Collapse with “Moins de services” card** → return to compact view
- ⏳ **Skeleton loaders** for smooth loading experience
- ⚡ **API caching** with Redux Toolkit Query (1h cache policy)
- 🛠️ **Clean architecture** using **Feature-Sliced Design** & SOLID principles
- 🎨 **Modern UI/UX** styled with **TailwindCSS via NativeWind**

---

## 🛠️ Tech Stack

- [Expo](https://expo.dev/) (React Native)
- [Redux Toolkit Query](https://redux-toolkit.js.org/rtk-query/overview) - API caching & state management
- [NativeWind](https://www.nativewind.dev/) - TailwindCSS styling
- [TypeScript](https://www.typescriptlang.org/) - static typing

---

## 🚀 Getting Started

### 1. Clone repo

```bash
git clone https://github.com/oussamabng/flix-flex/tree/feat/test2
cd flix-flex
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run the project

1. Start the Expo development server:

   ```bash
   npx expo start
   ```

2. You can then choose how to run the app:
   - Press `i` to launch it on **iOS Simulator** (Mac only).
   - Press `a` to launch it on **Android Emulator**.
   - Scan the QR code in the terminal (or Expo Go app) to run it on a **real device**.
