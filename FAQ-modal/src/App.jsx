import { faq } from "./Data/faq";
import './App.css'
import { useState } from "react";

export default function App() {

  let [showAns, setShowAns] = useState();

  return (
    <div className="parent">
      <h1 className="faqHead">Frequently Asked Questions FAQ</h1>
      {
        faq.map((q) => {
          return (
          <>
          <h2 className="ques" key={q.id} onClick={()=>setShowAns(q.id)} > {q.question} </h2>
          <p className={`ans ${showAns == q.id ? 'showAns' : ''}`}> {q.answer} </p>
              
          </>
        )
        })
      }
      
    </div>
  )
}