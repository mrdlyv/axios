import {useState, useEffect} from 'react'
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Home() {
    const [data , setData] = useState([])
    const nav = useNavigate()
    useEffect(() => {
        axios
            .get('https://fakestoreapi.com/products')
            .then(res => setData(res.data))
    })
    
  return (
    <div>
        <h1>My-SHOP</h1>
        {
            data?.map((product,i) =>(
                <div onClick={() => nav(`product/${product?.id}`)} key={i}>
                    <h3>{product?.title}</h3>
                    <img src={product?.image} />
                    <h1>Qiymeti: {product?.price} AZN</h1>
                </div>
            ))
        }
    </div>
  )
}

export default Home