import React, { useEffect, useState } from 'react'
import Categories from './Categories'
import './App.css'
import axios from 'axios'
import Products from './Products'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

export default function App() {

  let [categoryItems, setCategoryClickItems] = useState([]);
  let [category, setCategory] = useState([])
  let [loading, setLoading] = useState(false);
  let getCategory = () => {
    axios.get("https://dummyjson.com/products/categories")
      .then((res) => res.data)
      .then((res) => {
        // setCategory(res)
        // console.log(res)

        let catgeoryNames = res.map((v, i) => res[i].name);
        // console.log(catgeoryNames);
        setCategory(catgeoryNames)

    }) 
  }
  
  useEffect(() => {
    getCategory()
  }, []);

  let getCategoryClicked = (name) => {
    setLoading(true);
    axios.get(`https://dummyjson.com/products/category/${name}`)
      .then((res) => res.data)
      .then((res) => {
        let categoryItems = res.products;
        setCategoryClickItems(categoryItems);
        setLoading(false);
    })
  }

  return (
    <div className='main'>
      <div className='categories'>
        <p className='headingCategory'>Product Categories</p>
        <Categories finalCategories={category} handleClickedCategory={getCategoryClicked } />
      </div>
      
      <div className='products'>
        <p className='headingProducts'>Products</p>
        {
        loading 
        ? (
            <div className='loadpage'>
            <FontAwesomeIcon icon={faSpinner} spin size="5x" className='icon' />
            </div> 
          )
        : (
            <Products categoryItems={categoryItems} />
          )
      }
      </div>
    </div>
  )
}
