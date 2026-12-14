import { useState } from 'react'
import './LoginForm.css'

function LoginForm() {
  const [bool, setBool] = useState(false);
  function set() {
    if (!bool) setBool(true);
    else setBool(false);
  }
  return (
    <>
      <div>
        <input class="input-text" placeholder="Email" />
      </div>
      <div>
        <input
          type={bool === true ? "password" : "text"}
          class="input-text"
          placeholder="Password"
        />
        <button onClick={set} class="show">
          {bool === true ? "hiden" : "show"}
        </button>
      </div>
      <button class="btn">Login</button>
      <button class="btn">Sign up</button>
    </>
  );
}

export default LoginForm;