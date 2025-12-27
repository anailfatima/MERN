import React, { useState } from 'react'
import './App.css';
import { lc, num, symb, uc } from './assets/data';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function App()
{
  let [uppercase, setUppercase] = useState(false);
  let [lowercase, setLowercasee] = useState(false);
  let [length, setLength] = useState();
  let [symbols, setSymbols] = useState(false);
  let [numbers, setNumbers] = useState(false);
  let [final, setFinal] = useState("");

  let generatePassword = () => {
    let allChars = "";

    if (uppercase) allChars += uc;
    if (lowercase) allChars += lc;
    if (symbols) allChars += symb;
    if (numbers) allChars += num;

    let finalPass = "";
    if (uppercase || lowercase || symbols || numbers ) {
      for (let i = 0; i < length; i++) {
        finalPass += allChars.charAt(Math.floor(Math.random() * allChars.length));
      }
      setFinal(finalPass);
    }
    else
    {
      toast.error("Check at least one box!")      }

  };

  let onCopy = () => {
    navigator.clipboard.writeText(final);
    toast.success("Copied");
  }

  return (
    <div className='main'>
      <ToastContainer /> 
    <div className='card'>
        <h3>Password Generator</h3> 
        <input type="text" className='pw' readOnly value={final} />
        <button className='copy' onClick={onCopy}>Copy</button>
        
        <div className='row'>
        <p className='length'>Password length :</p>
          <input type="number" max={25} min={6} className='inputNumber' value={length} onChange={(e)=>setLength(e.target.value)} />
        </div>

        
        <div className='row'>
          <p>Include Uppercase Letters : </p>
          <input type="checkbox" name="upper" checked={uppercase} onChange={() => setUppercase(!uppercase)} />
        </div>
        <div className='row'>
          <p>Include Lowercase Letters : </p>
          <input type="checkbox" name="lower" checked={lowercase} onChange={()=>setLowercasee(!lowercase)} />
        </div>
        <div className='row'>
          <p>Include Symbols  : </p>
          <input type="checkbox" name="symbols" checked={symbols} onChange={()=>setSymbols(!symbols)} />
        </div>
        <div className='row'>
          <p>Include Numbers  : </p>
          <input type="checkbox" name="symbols" checked={numbers} onChange={()=>setNumbers(!numbers)} />
        </div>


        <button className='createpw' onClick={generatePassword} >Create password</button>
    </div>

  </div>)
}