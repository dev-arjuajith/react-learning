import { useState } from 'react'
import "./App.css"

function App() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  let onClick = (e) => {
    console.log(e.target.id);

    if (e.target.id === 'increase') {
      setSelectedIndex(selectedIndex + 1);
    } else {
      setSelectedIndex(selectedIndex - 1);
    }
  }

  return <div>
    <h1>Hello world - {selectedIndex}</h1>
    <button className='counter-button' id='increase' onClick={onClick}>Increase count</button>

    <button className='counter-button' id='decrease' onClick={onClick}>Decrease count</button>

  </div>

}

export default App
