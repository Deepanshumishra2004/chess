import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from "react-router";
import { Landing } from './Screens/Landing';
import { Game } from './Screens/Game';


function App(){

  return <div  className='bg-black w-screen
     h-screen text-white'>
    <BrowserRouter>
      <Routes>
        <Route path="/"  element={<Landing/>}/>
        <Route path="/game"  element={<Game/>}/>
      </Routes>
  </BrowserRouter>
  </div>
}

export default App