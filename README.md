```markdown
# ⚡ AssamSent: The Assamese NLP Platform (Client)

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

> Building NLP infrastructure for regional Indian languages shouldn't mean compromising on the developer experience. 

Welcome to the frontend client for **AssamSent**—a production-ready SaaS interface for Assamese sentiment analysis. This repository houses the sleek, dark-mode landing page, the interactive model playground, and the developer documentation portal. 

It is designed to consume the AssamSent FastAPI backend, providing users with a sub-50ms experience while testing state-of-the-art Transformer and Deep Learning models entirely in Assamese.

## ✨ Features

* **Interactive Playground:** Test 5 different AI architectures (MuRIL, indicBERT, XLM-R, CNN-BiLSTM, SVM) in real-time.
* **Premium Developer Docs:** A Stripe/Vercel-inspired documentation portal featuring multi-language code tabs (cURL, Python, Node.js), scroll-spying TOC, and one-click copy functionality.
* **Dynamic Leaderboard:** A transparent breakdown of model parameters, accuracy, and F1-scores.
* **Sleek UI/UX:** Built with Tailwind CSS, featuring custom animated backgrounds (`DarkVeil`), responsive layouts, and a heavily optimized dark mode.

## 🛠 Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **Data Fetching:** Native `fetch` API

## 🚀 Quick Start (Local Development)

To run this frontend locally, follow these steps. 

### 1. Clone the repository
```bash
git clone [https://github.com/yourusername/assamsent-frontend.git](https://github.com/yourusername/assamsent-frontend.git)
cd assamsent-frontend

```

### 2. Install dependencies

```bash
npm install
# or
yarn install

```

### 3. Start the development server

```bash
npm run dev

```

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) in your browser to see the application.

---

### ⚠️ Crucial: Connecting the Backend

This repository is **only the UI client**. If you try to analyze text in the playground right now, it will fail because it cannot find the AI models.

To make the playground work, you **must** run the AssamSent backend concurrently:

1. Clone the backend repository (insert your backend repo link here).
2. Start the FastAPI server on port 8000 (`uvicorn app.main:app --reload`).
3. The Next.js client is pre-configured to send POST requests to `http://127.0.0.1:8000/api/v1/analyze`.

## 📂 Project Structure

A quick look at how the main components are organized:

```text
src/
├── app/
│   ├── layout.tsx         # Global layout and fonts
│   ├── page.tsx           # The main Landing Page & Playground
│   └── docs/
│       └── page.tsx       # The API Documentation Portal
├── components/
│   └── DarkVeil.tsx       # Custom animated background component
└── services/
    └── api.ts             # (Optional) Centralized API fetching logic

```

## 💡 The "Why" behind the project

Most NLP research focuses heavily on English and major global languages, leaving regional languages like Assamese severely under-resourced. AssamSent was built not just to train models that understand Assamese text, but to package them into an accessible, easily integrated API for modern developers.

Whether you are building customer support bots, analyzing political sentiment on social media, or categorizing e-commerce reviews, this UI is the gateway to integrating regional NLP into your stack.

## 🤝 Contributing

Contributions are always welcome! If you have ideas for improving the UI, adding new language support, or fixing accessibility bugs, feel free to open a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👤 Author

**Jyotishman Pathak**

* Twitter: [@yourtwitter](https://www.google.com/search?q=https://twitter.com/yourtwitter)
* LinkedIn: [Jyotishman Pathak](https://www.google.com/search?q=https://linkedin.com/in/yourlinkedin)

---

*Built with ❤️ in Assam, India.*


```
