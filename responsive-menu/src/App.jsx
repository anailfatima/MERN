import { useState } from 'react';
import './App.css'

export default function App() {

  let [menuStatus, setMenu] = useState(false);
  
  return (
    <>
      <button className='btn' onClick={() => setMenu(!menuStatus)}>&#9776;</button>
      <div className={`menu ${menuStatus ? 'Activemenu' : ''}`}>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Newsletter</li>
          <li>Email</li>
      </div>
    </>
    
  )
}

