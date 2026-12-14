import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import dayjs from 'dayjs';
import LoadingSpinner from '../assets/loading-spinner.gif'
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');
  const time = dayjs().valueOf();

  function saveInputText(event) {
    setInputText(event.target.value);
  }
  function enter(event){
    if (event.key === "Enter")
      sendMessage();
  }

  async function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        time: dayjs(time).format('HH:MM'),
        id: crypto.randomUUID()
      }
    ];
    setInputText('');

    setChatMessages(newChatMessages);
    setChatMessages([
      ...newChatMessages,
      {
        message: <img className="image" src={LoadingSpinner}/>,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages(previousItems => {
      return previousItems.map((item, index) => {
        if (index === previousItems.length - 1){
          return {
            message: response,
            sender: 'robot',
            time: dayjs(time).format('HH:MM'),
            id: crypto.randomUUID()
            
          };
        }
        return item;
      });
    });
  }

  function clearMessage(){
    setChatMessages([]);
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        onKeyDown={enter}
        value={inputText}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
      <button
        onClick={clearMessage}
        className="clear-button"
      >Clear</button>
    </div>
  );
}