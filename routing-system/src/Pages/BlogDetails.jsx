import React from 'react'
import Header from '../common/Header'
import { useLocation } from 'react-router-dom'
import {blogsData} from '../Data/blogData'


export default function BlogDetails() {
    let location = useLocation();
    let pathName = location.pathname.split("/");
    let blogId = pathName[2];
    let currentBlog = blogsData.find((v) => v.id == blogId);
    return (
        <div>
            <Header />
            <p>{currentBlog.body }</p>
        </div>
    )
}
