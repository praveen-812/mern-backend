import { useState } from "react"

const Task10 = () => {

    const [num, setNum] = useState(10)
    const handleAdd = () => {
        setNum(num + 5)
    }
     const handleSub = () => {
        setNum(num -2)
    }
     const handleMul = () => {
        setNum(num * 3)
    }
     const handleReset = () => {
        setNum(10)
    }
      const evenOdd=num%2==0?"even":"odd"
    return (

        <>
            <div>
               <div className=" flex justify-center items center bg-gray-300 p-5 rounded-xl gap-20">
                 <p className="font-bold border rounded-md p-2">{num}</p>
                <p className="font-bold border rounded-md p-2" >{evenOdd}</p>
               </div>
<div className=" flex justify-center gap-3 mt-5">
    
                <button onClick={handleAdd} className="bg-red-500 text-white p-2 rounded w-20">Add</button>
                <button onClick={handleSub} className="bg-yellow-500 text-white p-2 rounded w-20">sub</button>
                <button onClick={handleMul} className="bg-green-500 text-white p-2 rounded w-20">multiply</button>
                <button onClick={handleReset} className="bg-red-500 text-white p-2 rounded w-20">reset</button>
           
</div>



            </div>
        </>
    )
}
export default Task10