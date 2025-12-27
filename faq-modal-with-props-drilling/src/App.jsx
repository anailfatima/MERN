import React from 'react'
import FaqC from './FaqC'
import './App.css'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {

    let handleClick = () => {

const id = toast.loading("Saving data...");

setTimeout(() => {

    toast.update(id, {
    render: "Data saved successfully!",  // new message
    type: "success",                     // success style
    isLoading: false,                    // stop spinner
    autoClose: 1000,                     // close after 3 sec
    closeOnClick: true,
    draggable: true,
    hideProgressBar:true
});
}, 1000);

    }

    return (
        <>
        <ToastContainer  />
        <button className='SaveButton' onClick={handleClick}>Save</button>
        <FaqC />
        </>
    )
}
