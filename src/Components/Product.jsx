import {useEffect, useState} from 'react'
import {useParams} from "react-router-dom";
import axios from "axios";

function Product() {
    const [detail, setDetail] = useState()
    const {id} = useParams()

    useEffect(() => {
        axios
        .get(`https://fakestoreapi.com/products/${id}`)
        .then(res => setDetail(res.data))
    },[id])
  return (
    <div>
        <h1>My-SHOP</h1>
        {
            <div>
                <h2>{detail?.title}</h2>
                <h2>{detail?.category}</h2>
                <img src={detail?.image}/>
                <p>
                    Mehsulun reytinqi: {detail?.rating.rate}
                </p>
                <h2>{detail?.descripyion}</h2>
                <h1>Qiymeti: {detail?.price} AZN</h1>

            </div>
        }
    </div>
  )
}

export default Product