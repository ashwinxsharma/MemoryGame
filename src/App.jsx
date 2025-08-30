import React from 'react'


import Home from './Components/Home'


import Memorygame from './Components/Memorygame'
import SplashCursor from './Components/SplashCursor'



const App = () => {
  return (
    <div >
    <div>
      <SplashCursor />
      <Home />
    </div>
    <div>
      <Memorygame />
    </div>

       
    </div>
  )
}

export default App
