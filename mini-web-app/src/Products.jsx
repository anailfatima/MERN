import React from 'react'
import './Products.css'
// import { faSpinner } from '@fortawesome/free-solid-svg-icons/faSpinner';


export default function Products({ categoryItems }) {

    return (
        <div className='parent'>
            {
                categoryItems.length === 0 ? 
                    <p className='noData'>No data found!</p>
                :
                categoryItems.map((v, i) => {
                    return <p key={i} className='product'>{v.title}</p>
            })
        }
        </div>
    )
}
