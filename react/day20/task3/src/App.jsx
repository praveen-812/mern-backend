import { useState ,useEffect,useRef } from "react"

const App=()=>{

  const [time,setTime]=useState(0)
  const [lap,setLap]=useState([])

  const timeref=useRef(null)

  const handleStart=()=>{
     if(timeref.current !=null)
       
      return

    timeref.current =setInterval(()=>{setTime((p)=>p+1)},1000)
     
  }                
 const handleStop=()=>{

  clearInterval(timeref.current)
  timeref.current=null
 }
const handleReset=()=>{
clearInterval(timeref.current)
timeref.current=null
setTime(0)

}

const handleLap=()=>{

   setLap((p)=>[...p,time])

}
return(

    <>
    <div>

      <p>{time}</p>

      <button  className="bg-green-500 text-white p-2 w-20 text-center" onClick={handleStart}>start</button>
        <button  className="bg-red-500 text-white p-2 w-20 text-center" onClick={handleStop}>stop</button>
        <button  className="bg-orange-500 text-white p-2 w-20 text-center" onClick={handleReset}>reset</button>

        <button  className="bg-black text-white p-2 w-20 text-center" onClick={handleLap}>Lap</button>


    </div>

    <div>

      {
        lap.map((e,i)=>(
          <p key={i}>Lap{i+1}:{e}</p>
        ))
      }
    </div>
    </>
  )
}
export default App