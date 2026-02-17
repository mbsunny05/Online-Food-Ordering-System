import axios from "axios";
import config from "./config";
import { toast } from "react-toastify";

export async function getFoods() {
    const url = config.BASE_URL + '/food'
    try {
        const response = await axios.get(url)
        return response.data
    } catch (error) {
        toast.error(error)
    }
}

export async function addFoodItem(name, description, price, image) {
    const url = config.BASE_URL + '/food'
    const headers = {
        token: window.sessionStorage.getItem('token')
    }
    const body = new FormData()
    body.set("name", name)
    body.set("description", description)
    body.set("price", price)
    body.set("image", image)
    try {
        const response = await axios.post(url, body, { headers })
        return response.data
    } catch (error) {
        toast.error(error)
    }

} 