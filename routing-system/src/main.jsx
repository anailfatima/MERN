import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Course from './Pages/Course'
import Blog from './Pages/Blog'
import BlogDetails from './Pages/BlogDetails'
import Error404 from './Pages/Error404'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

let routes = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement:<Error404 />, 
  },
  {
    path: '/about-us',
    element: <About />,
    errorElement:<Error404 />,

  },
  {
    path: '/course',
    element: <Course />,
    errorElement:<Error404 />
  },
  {
    path: '/blog',
    element: <Blog />,
    errorElement:<Error404 />

  },
  {
    path: '/blog/:id',
    element: <BlogDetails />,
    errorElement:<Error404 />
  }
])
createRoot(document.getElementById('root')).render(

  <StrictMode>
<RouterProvider router={routes}/>
  </StrictMode>,
)
