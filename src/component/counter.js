import { useState } from 'react';
import crazySound from "../sound/crazy.mp3";


function Counter() {
  var [count, setCount] = useState(0)
  const [message, setMessage] = useState("");


  var increment = () => {
    setCount(count + 1)
    setMessage("")
  }

  const sound = new Audio(crazySound);
  var decrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
    else {
      setMessage("😂 Crazy! You can't go below zero!");
      sound.play();
    }
  }
  var reset = () => {
    setCount(0)
    setMessage("")
  }

  return (
    <div className="container">
      <h1>COUNTER</h1>
      <h2>{count}</h2>
      {message && <div className=''> <p className="message">{message}</p>
        <img
          src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2hhMHdjbHNodnQ2NXJlcXpoMjVkZjluYjJxbGFsY2F1eXB3dWF0NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/JsKV3HRpmmbKRHXy5E/giphy.gif"
          alt="GIF"
          width="250"

        /></div>}

      <div className="buttons">
        <button onClick={increment}>INC</button>
        <button onClick={reset}>RESET</button>
        <button onClick={decrement}>DEC</button>
      </div>
    </div>
  )
}
export default Counter