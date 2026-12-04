
import { useRef } from "react";
import Savedata from "./components/Savedata";
import Scrolling from "./components/Scrolling";


const App = () => {
    const mydata = useRef(" ")
    const data=JSON.parse( localStorage.getItem("myrefdatas"))|| []
    const displayref = useRef(null)
    const refnew=useRef(null)
    const buttontext=useRef('hide')


    const handleref = () => {
        const myinput = mydata.current.value

        displayref.current.innerHTML = myinput

           data.push(myinput)
       localStorage.setItem("myrefdatas",JSON.stringify(data))
      
    }
    const handleClick =()=>{
      //  refnew.current.style.display="none"
       if( refnew.current.style.display=="block"){
        refnew.current.style.display="none"
        buttontext.current.innerText="show"
       }else{
        refnew.current.style.display="block"
        buttontext.current.innerText="hide"
       }


    
    }
    return (


        <>
            <div>
                <input type="text " ref={mydata} onChange={handleref} className="border"/>
                <p ref={displayref}></p>
                <div ref={refnew}className="w-60 h-40 flex justify-center items-center p-5  bg-black text-white mt-10 ">
                    This is box
                </div>
                <button ref={buttontext} onClick={handleClick}>hide</button>
            </div>     
            <div>

                <Savedata/>
                {/* <Scrolling/> */}

            </div>
        </>
    )
}
export default App;
