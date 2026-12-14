import { useState, useEffect } from "react";
import { ChatMessages } from "./components/ChatMessages";
import { ChatInput } from "./components/ChatInput";
import { Chatbot } from "supersimpledev";
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(() => {
    try {
      const history = JSON.parse(localStorage.getItem('message') ?? '[]');
      return Array.isArray(history)
        ? history.filter(item => typeof item?.message === 'string')
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    });
  }, []);
  useEffect(() => {
    try {
      // The temporary loading spinner is a React element, not a saved message.
      const history = chatMessages.filter(item => typeof item.message === 'string');
      localStorage.setItem('message', JSON.stringify(history));
    } catch {
      // Chat still works in memory when browser storage is unavailable.
    }
  }, [chatMessages]);
  return (
    <div className="app-container">
      {chatMessages.length === 0 ? (
        <p className="title">
          Welcome to the chatbot project, use the textbox below to send a
          message
        </p>
      ) : (
        <></>
      )}
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
