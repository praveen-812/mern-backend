// import { useState } from "react";

// const App=()=>{

//   const [obj,setObj]=useState({userName:"",userEmail:"",userAge:""})
//   const [savedata,setSaveData]=useState([])

//   const handleChange =(e)=>{
//     setObj({...obj,[e.target.name]:e.target.value})
//   }
//   const handleClick=()=>{
          
//     const copy=[...savedata]
//      copy.push(obj)
//      setSaveData(copy)

//   }
  


//   return(

//     <>
//     <div>
//       <form className="rounded border shadow-black p-2 flex flex-col justify-center items-center  ml-125 w-70 gap-3">
//         <input className="border p-2 rounded" type="text" name="userName" placeholder="enter your name" onChange={handleChange} value={obj.userName}/>
//         <input className="border p-2 rounded" type="email" name="userEmail" placeholder="enter your email" onChange={handleChange} value={obj.userEmail}/>
//         <input className="border p-2 rounded" type="number" name="userAge" placeholder="enter your age" onChange={handleChange} value={obj.userAge}/>
//         <button type="button" className="bg-red-500 text-white p-2 rounded w-20" onClick={handleClick}>Login</button>
//       </form>



//       {

//         <table border={"2"}>
//           <thead>
//             <tr><th className="border">Name</th><th className="border">Email</th><th className="border">Age</th></tr>
//           </thead>
//           <tbody className="border">
//            { savedata.map((e,i)=>(
//             <tr key={i}  >   
//               <td  >
//                 <p>{e.userName}</p></td>
//             <td><p>{e.userEmail}</p></td>
//             <td><p>{e.userAge}</p></td></tr>  ))}
//           </tbody>
//         </table>
//       }
         
//     </div>
//     </>
//   )
// };
// export default App;









import { useEffect, useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  console.log("Component Rendering");

  // // Mounting
  // useEffect(() => {
  //   console.log("Component Mounted");
  // }, []);

  // Updating
  // useEffect(() => {
  //   console.log("Count Value:", count);
  // }, [count]);

  // // // Every Render
  useEffect(() => {
    console.log("Effect After Render");
  });

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={handleIncrement}>
        Increment
      </button>
    </>
  );
};

export default App;
