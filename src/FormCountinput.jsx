import { useState } from "react"
import React from 'react'

const FormCountinput = () => {
    const [count, setCount] =useState(0);
    const [inputValue, setInputValue] = useState("");

    const handleIncrement = () => {
        const value = parseInt(inputValue);
        if (!isNaN(value)) {
             setCount(count + value);
            
        }
    }
    const handleDecrement = () => {
        const value = parseInt(inputValue);
        if (!isNaN(value)) {
             setCount(count - value);
            
        }   
    }

    const handleReset = () => {
        setCount(0);
    }
    const handleChange = (e) => {
        setInputValue(e.target.value);
         console.log(inputValue,"check11");

    }

   
    
  return (
    <>  
    <div className="m-auto w-1/2 text-center  border-black p-5 mt-10 rounded-lg shadow-lg shadow-gray-400 ">
        <h1 className="text-4xl mb-2 font-bold">Counter App</h1>
        <input 
        className="border-2 border-blue-500 p-2 m-2 rounded-sm"
            type="number"
            placeholder="Enter Starting Number" 
            value={inputValue}
            onChange={handleChange}

            />
            <h2 className="text-3xl m-3">Count : {count}</h2>
          
        <button onClick={handleIncrement} className=" text-white p-2 m-1 bg-green-400 rounded-sm">Increment +</button>
        <button onClick={handleDecrement} className="text-white p-2 m-1 bg-red-500 rounded-sm">Decrement -</button>
        <button onClick={handleReset} className=" text-white p-2 m-1 bg-yellow-400 rounded-sm">Reset</button>
       </div>

    </>

  );
}

export default FormCountinput
