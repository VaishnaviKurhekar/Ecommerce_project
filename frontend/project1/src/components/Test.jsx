import React, { useState } from 'react'
import { products as prods } from '../data/data'
import './Test.css'
import CategoryBar from './CategoryBar'
import SearchBar from './SearchBar'


const Test = () => {
    // console.log(products)
    // const productTitles = products.map(
    //     (product) => (product.title)
    // )
    // console.log(productTitles)
    const [products, setProducts] = useState(prods)
    const [buproducts, setBuproducts] = useState(prods)

    const productCategories = buproducts.map(
        (product) => (product.category)
    )
    console.log(productCategories)

    const distinctCategories = new Set(productCategories)
    console.log(distinctCategories)

    const allCategories = [...distinctCategories, "All"]
    console.log(allCategories)

    function filterByCategory(selectedCategory) {
        if (selectedCategory != 'All') {
            const filteredProductsByCategory = buproducts.filter(
                (product) => (product.category === selectedCategory)
            )
            setProducts(filteredProductsByCategory)
        }
        else {
            setProducts(buproducts)
        }
    }
    function searchByTitle(event)
    {
            let searchText=event.target.value.toLowerCase()
            console.log(searchText)
            const searchedProducts=buproducts.filter(
                (product)=>product.title.toLowerCase().includes(searchText)
            )
            setProducts(searchedProducts)
    }
    return (
        <>
        <CategoryBar list= {allCategories} handleClick={filterByCategory} />
        <SearchBar handleChange={searchByTitle} />
        <div className='parent-container'>
        {
         products.map(
            (product, index)=>{
                return <div key={index} className="card" style={{'width':'18rem'}}>
                <img className="card-img-top " src={product.image} alt="Card image cap" />
                <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>
                    <a href="#" className="btn btn-primary">ADD TO CART</a>
                </div>
            </div>
            }
         )   
        }
        </div>
        </>
    )
}

export default Test