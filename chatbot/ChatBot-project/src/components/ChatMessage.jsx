import RobotImageProfile from '../assets/robot.png'
import UserImageProfile from '../assets/user.png'
import './ChatMessage.css';

export function ChatMessage({ message, sender, time }) {
  let numstr ;
  
  if (time)
    numstr = time.split(":");
  console.log(numstr)
  
  let count;
  if (numstr)
    count = Number(numstr[0]);
  console.log(count);
  // if ( number <= 12)
  //   sign = "AM";
  // else 
  //   sign = "PM";
  // console.log(sign);


  

  return (
    <div className={
      sender === 'user'
        ? 'chat-message-user'
        : 'chat-message-robot'
    }>
      {sender === 'robot' && (
        <img src={RobotImageProfile} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {message}
        <p className='time'>{time}{count <= 12 ? "am" : "pm"}</p>
      </div>
      {sender === 'user' && (
        <img src={UserImageProfile} className="chat-message-profile" />
      )}
      
    </div>
  );
}