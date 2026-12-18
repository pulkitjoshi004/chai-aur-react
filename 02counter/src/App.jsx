import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)


  //let counter = 15

  const addValue=()=>{
    console.log("Clicked", counter);
    //counter = counter+1
    setCounter(counter+1)
  }

  const removeValue=()=>{
    // console.log("clicked",counter);
    setCounter(counter-1)
  }
  return (
    
   <>
   <h1>chai aur react</h1>
   <h2>counter val: {counter}</h2>

   <button
    onClick={addValue}>
     Add Value</button>
   <br />

   <button
    onClick={removeValue}>
      Reomve Value</button>
   </>
  )
}

export default App
