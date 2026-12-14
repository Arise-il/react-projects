# React chatbot

The chat interface sends messages to the SuperSimpleDev chatbot library and saves conversation history in browser storage. Try `goodbye` or `give me a unique id` to test the custom replies in [App.jsx](src/App.jsx).

## Run locally

Use Node.js 22.12+ and npm. From this directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## First visit

If the page is blank and the console reports a JSON parsing error, the app may be trying to read an empty history. Run this in the browser console on the local app page to initialize only a missing history, then refresh.

```js
if (localStorage.getItem('message') === null) {
  localStorage.setItem('message', '[]')
}
```
