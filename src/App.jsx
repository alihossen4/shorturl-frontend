import { useState } from 'react'
import './App.css'
import Home from './section/home/Home'
import LinkHistory from './section/history/linkHistory';
const App = () =>{
  const [darkMode, setDarkMode] = useState(false);

  
    const toggleDarkMode =()=>{
      if(!darkMode){
        document.body.classList.add('dark-mode')
      }
      setDarkMode(true);
    }
    const toggleLightMode =() =>{
      if(darkMode){
        document.body.classList.remove('dark-mode')
      }
      setDarkMode(false);
    }
  
  return(
    <>
      <div className='mode float-right m-4 mr-7 block font-[600] w-[200px] flex text-[20px] gap-1 cursor-pointer'>
        <button className='p-4 bg-blue-500 text-white rounded-[20%] cursor-pointer' onClick={toggleDarkMode}>Dark</button>
        <button className='p-4 bg-gray-500 text-white rounded-[20%] cursor-pointer' onClick={toggleLightMode}>Light</button>
      </div>
      <Home />
      <LinkHistory />
    </>
  )
}
export default App