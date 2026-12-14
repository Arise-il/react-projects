# React storefront

Start the API using the [full project setup](../README.md) before opening the storefront.

Use Node.js 22.12+ and npm. From this directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The [Vite configuration](vite.config.js) forwards requests for `/api` and `/images` to `http://localhost:3000`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Browse products |
| `/Checkout` | Review the cart and delivery options |
| `/Orders` | View past orders |
| `/Tracking/:orderId/:productId` | Track a product from a specific order |

[App.jsx](src/App.jsx) defines the routes and shares cart data between pages.
