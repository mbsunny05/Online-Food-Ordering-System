import React, { useEffect, useState } from 'react'
import { getFoods } from '../services/food'
import { toast } from 'react-toastify'
import config from '../services/config'
import FoodCard from '../components/FoodCard'

function FoodList() {
    const [foodItems, setFoodItems] = useState([])

    useEffect(() => {
        getFoodItems()
    }, [])

    const getFoodItems = async () => {
        const result = await getFoods()
        if (result.status == 'success') {
            setFoodItems(result.data)
        }
        else
            toast.error(result.error)
    }

    return (
        <div className='container'>
            <div className='row'>
                {foodItems.map(f =>
                    <FoodCard fid={f.fid} name={f.name} description={f.description} price={f.price} image={f.image} />)}
            </div>
        </div >
    )
}

export default FoodList
