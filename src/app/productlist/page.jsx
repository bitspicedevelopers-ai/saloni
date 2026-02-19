"use client"
import { useEffect, useState } from "react"

export default function Page(){ 
    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products")
                const data = await res.json()
                console.log(data)
                setProducts(data.products)
            } catch (error) {
                console.error("Error fetching products:", error)
            }
        }
        fetchProducts()
    }, [])
    return (
        <div>
            <h1>Product List</h1>
            {products.map((item) => (
                <div key={item.id}>
                    {item.title},Price:{item.price}
                </div>
            ))}
        </div>
    )
}
