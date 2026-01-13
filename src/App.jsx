import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Nav from './Component/Nav'
import Converter from './Component/Converter'
import Amount from './Component/Amount'
import Table from './Component/Table'



function App() {


  return (
    <>
   <Nav></Nav>
   <Converter></Converter>
 
  
   
   <Table></Table>
      
    </>
  )
}

export default App
