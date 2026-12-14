# E-commerce

This project pairs a React storefront with an Express API. Use the catalog, checkout, orders and tracking pages to follow a purchase from product selection to delivery.

## Run locally

Use Node.js 22.12+ and npm. Open two terminals in this directory.

**1. Start the API** and leave it running.

```sh
cd ecommerce-backend
npm ci
npm run dev
```

Check that [the products endpoint](http://localhost:3000/api/products) returns JSON.

**2. Start the storefront** in the second terminal.

```sh
cd ecommerce-project
npm ci
npm run dev
```

Open the URL printed by Vite. If products or images are missing, check that the API is listening on port 3000.

## Project guides

- [Storefront and routes](ecommerce-project/README.md)
- [Backend setup and original tutorial](ecommerce-backend/README.md)
- [API documentation](ecommerce-backend/documentation.md)
- [Backend troubleshooting](ecommerce-backend/troubleshooting.md)
