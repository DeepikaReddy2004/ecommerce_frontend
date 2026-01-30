import React from 'react'
import { useState } from 'react'

function Card(props) {

const [count, setcount] = useState(0)

  return (
    <>
        <div style={{border:'1px solid red'}}>
        <h1>userdetails</h1>
        <img height={100} width={100} src={props.image} alt="image"></img>
        <p>name: {props.name}</p>
        <p>age: {props.age}</p>
        <p>branch: {props.branch}</p>
        <button>count {count}</button>
      </div>
    </>
  )
}

export default Card