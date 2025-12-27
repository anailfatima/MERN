import React, { useState } from 'react'
import './App.css'
import { tab } from './Data/tab';

export default function App()
{
  let [activeBtn, setActiveBtn] = useState(0);
  let [activeDescrip, setActiveDescrip] = useState(tab[0].description);

  function active(index) {
    setActiveBtn(index);
    setActiveDescrip(tab[index].description);
  }

  return (
    <div>
      <ul>
        {
          tab.map((v, i) =>
          {
            return (
                <li>
                <button className={(activeBtn===i)?'activeBtn' : ''}
                  onClick={() => active(i)}>{v.buttonLabel}</button>
                </li>
            )
          })
        }
      </ul>
      <p>{activeDescrip}</p>
      
    </div>
  )
}
