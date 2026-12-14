# Login form

A React exercise in using state to control password visibility. The [LoginForm component](src/composents/LoginForm.jsx) switches the input between text and password modes when you click the button beside it.

<img src="docs/login-form.png" width="390" alt="Login form with a sample email, masked password, and Login and Sign up buttons">

## Run locally

Use Node.js 22.12+ and npm. From this directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Try the toggle

Enter a sample email and a dummy password. The password starts visible. Click the adjacent button twice to mask and reveal the same value.

The Login and Sign up buttons are visual placeholders. This demo has no authentication service.
