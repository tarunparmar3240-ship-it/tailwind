import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {

  let myObj = {
    userName: "hitesh",
    age:21
  }

  let array = [12 , 14 , 15 , 10 , 20];

  return (
    <>
   <Card fullName="Tarun Parmar" someObj={myObj} Arr={array} userName="TarunCoder"/>
   <Card />
   <Card />
   <Card />
   </>
  )
}

export default App
