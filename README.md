# React Projects

A collection of projects I built while learning React. Each project explores a different part of building a web app, from handling a button click to connecting a storefront to an API.

## Projects

| Project | What to try | React concepts |
| --- | --- | --- |
| [Login form](login-form/README.md) | Toggle password visibility without losing the typed value. | Component state and event handlers |
| [Chatbot](chatbot/README.md) | Compare the single-page version with the Vite app, then refresh the Vite app to see saved messages. | Components, effects and browser storage |
| [E-commerce](ecommerce/README.md) | Browse products, review a cart and track an order. | Routing, shared state and API requests |

## Run a project

Clone the repository and enter its directory.

```sh
git clone https://github.com/Arise-il/react-projects.git
cd react-projects
```

Choose a project below. Start each command block in a terminal opened at the repository root (`react-projects/`).

All projects except the standalone chatbot use Node.js 22.12+ and npm. Run `npm ci` once in each app directory to install dependencies. On later runs, you can skip that step. Press **Ctrl+C** in a terminal to stop its server.

### Login form

```sh
cd login-form
npm ci
npm run dev
```

Open the local URL printed by Vite. Enter a sample password and click the button beside it to toggle visibility. Login and Sign up are placeholders.

### Chatbot — standalone HTML

Open [chatbot/chatbot-html/chatbot.html](chatbot/chatbot-html/chatbot.html) from your local copy in a browser. You need an internet connection to load the libraries. No installation or local server is required.

Type a message and press **Enter** to send it.

### Chatbot — React and Vite

```sh
cd chatbot/ChatBot-project
npm ci
npm run dev
```

Open the local URL printed by Vite and send `give me a unique id` to test a custom reply. If the page is blank on the first visit, see the [chat history workaround](chatbot/ChatBot-project/README.md#first-visit).

### E-commerce

Use two terminals so the backend and storefront can run together.

#### Terminal 1 — Start the Express API

```sh
cd ecommerce/ecommerce-backend
npm ci
npm run dev
```

Open [the products endpoint](http://localhost:3000/api/products) and check that it returns product data. Leave this terminal running.

#### Terminal 2 — Start the React storefront

Open a second terminal at the repository root.

```sh
cd ecommerce/ecommerce-project
npm ci
npm run dev
```

Open the local URL printed by Vite to browse the store. If products or images are missing, check that the API is running on port 3000. Vite forwards both product and image requests to that port.
