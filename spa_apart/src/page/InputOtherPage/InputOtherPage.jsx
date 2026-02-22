import React from 'react'
import { useParams } from "react-router-dom"

const InputOtherPage = () => {
    const param = useParams();

    console.log(param);
  return (
    <div>
        <p>{param.name}</p>
        <p>{param.f_name}</p>
        <p>{param.l_name}</p>
    </div>
  )
}

export default InputOtherPage;