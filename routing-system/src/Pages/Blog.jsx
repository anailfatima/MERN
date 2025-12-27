import React from 'react'
import { blogsData } from '../Data/blogData'
import Header from '../common/Header'
import { Link } from 'react-router-dom'


export default function Blog() {
    return (
        <div>
            <Header/>
            <h1>Blogs</h1>
            <div className='blogsFlex'>
                {blogsData.map((v) => {
                    return (
                    <div className='oneBlog'>
                        <div className='blogTitle'>{v.title}</div>
                        <button className='ReadMore'><Link to={`/blog/${v.id}`}>Read more</Link></button>
                    </div>
                    )
                })}
            </div>
        </div>
    )
}
