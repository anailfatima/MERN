import React, { useState } from 'react'
import { questions } from './Data/faq'

export default function FaqC() {

    let [currentState, setCurrentState] = useState();

    let items = questions.map((itemData, i) => {
        let allItems = {
        currentState, setCurrentState, itemData
    }

    return (
    <div>
        <FaqItem key={i} allItems={allItems} />
    </div>
    )
})

return (
    <div>
        <div className='parent'>
        <h1 className='headingFAQ'> Frequenlty Asked Questions</h1>
            {items}
        </div>
    </div>
)
}

function FaqItem({ allItems }) {
    
    let { currentState, setCurrentState, itemData } = allItems;
    return (
        <div>
            <h2 className='ques' onClick={()=>setCurrentState(itemData.id)}>{itemData.question}</h2>
            <p className={`ans ${currentState===itemData.id ? 'showAns' : ''}`}>{itemData.answer }</p>
        </div>
    )
}