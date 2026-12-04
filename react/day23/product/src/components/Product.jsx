    import { useState ,useEffect, useMemo} from "react";

    const Product=()=>{


        const [showdata,setShowData]=useState([])
        const [search,setSearch]=useState("")
        const [cat,setCat]=useState("")
        const [total,setTotal]=useState(0)
        const fetchData= async()=>{
            try{

                const getData=await fetch(" https://dummyjson.com/products")
                const change =await getData.json()
                const key =Object.keys(change).find((e)=>Array.isArray(change[e]))

                setShowData(change[key])
                console.log(change)
    



            }catch(error){

                console.log(error)
            }


        }
        useEffect(()=>{

            fetchData()
        },[])

        let copy=[...showdata]
    
    let duplicate=[...new Set(copy.map((e)=>e.category))] 

    const searchProduct=useMemo(()=>{

        
            copy= copy.filter((e)=>(e.title.toLowerCase()).includes(search.toLowerCase()))

        if(cat){
            copy=copy.filter((e)=>e.category==cat)
        }
            return copy
            

    },[search,showdata,cat])
    
    const handleSort=()=>{
        setShowData((p)=>[...p].sort((a,b)=>a.price - b.price))
    }
        
    const handleCount =()=>{

        setTotal(searchProduct.length)
    }
    
        

        return(
            <>

            <div>

            <input type="text" placeholder="searh...." onChange={(e)=>setSearch(e.target.value)}/>

            <select onChange={(e)=>setCat(e.target.value)}>

                <option value="">select one</option>
                {
                    duplicate.map((e,i)=>(
                        <option key={i} value={e}>{e}</option>
                    ))


                }
            </select>

            <button onClick={handleSort}>sort</button>
            <button onClick={handleCount}>count</button>
            </div>

            <div>
                {total}
            </div>
            <div>

                {

                    searchProduct.map((e)=>(

                        <div key={e.id} >
                            <p>{e.title}</p>
                            <p>{e.category}</p>
                            <p>{e.price}</p>

                        </div>
                    ))
                }


            </div>
            </>
        )
    };
    export default Product;