# React chatbot

The chat interface sends messages to the SuperSimpleDev chatbot library and saves conversation history in browser storage. Try `goodbye` or `give me a unique id` to test the custom replies in [App.jsx](src/App.jsx).

## Run locally

Use Node.js 22.12+ and npm. From this directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Chat history

The first visit starts with an empty chat. Send a message and refresh the page to see your saved conversation. Select **Clear** to remove it. If browser storage is disabled, messages last only until you reload.
