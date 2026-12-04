import UseFetch from "../customs/UseFetch"
import Usetheme from "../customs/Usetheme"


const Fetchdata =()=>{


    const{savedata}=UseFetch("https://dummyjson.com/products")

     const {theme,handleClick}=Usetheme()



    return(

        <>

        <div>
            <button onClick={handleClick} className="bg-red-500 text-white p-3 rounded-lg ">{theme?"light":"dark"}</button>

            " "
        </div>
        <div  className={theme?"bg-white border p-2 m-5 flex flex-wrap gap-5 ":"bg-black border p-2 m-5 flex flex-wrap gap-5 "}>

            {

                savedata.map((e)=>(

                    <div key={e.id} className={theme?"flex flex-col w-75 p-2 rounded-lg justify-center items-center bg-black text-white":"flex flex-col w-75 p-2 rounded-lg justify-center items-center bg-white text-black"}>

                        <p>{e.title}</p>
                        <p>{e.category}</p>
                    </div>
                ))
            }

        </div>
        </>
    )
}
export default Fetchdata