import React from 'react'
import './categories.css'

export default function Categories({ finalCategories , handleClickedCategory }) {

    return (
        <div>
            <ul>
                {
                finalCategories.map((v,i) => {
                    return <li  key={i} onClick={()=>handleClickedCategory(v)} className='categories2'>{v}   </li>
                })
                }
            </ul>
        </div>
    )
}
