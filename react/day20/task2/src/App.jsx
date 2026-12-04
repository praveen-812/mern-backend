import { useEffect,useRef,useState } from "react"

const App=()=>{

  const [showdata,setShowData]=useState([])
  const [search,setSearch]=useState("")

  const [category,setCategory]=useState("")

  const [pricesort,setPriceSort]=useState("")


   const searchref=useRef(null)

  const fetchdata=async()=>{


    try{    const getdata=await fetch("https://dummyjson.com/products") 

         let changedata=await getdata.json()
   
    setShowData(changedata.products)

}catch(error){
  console.log(error)
}

  }

  useEffect(()=>{
      fetchdata()
  },[])

  const handleChange=(e)=>{

    setSearch(e.target.value)  }

  let searchProduct=[...showdata]
if(search){
  searchProduct=searchProduct.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase()))
}

let duplicateValue=[...new Set(showdata.map((e,i)=>e.category))]

const handleCategory=(e)=>{

  setCategory(e.target.value)

}
if(category){

  searchProduct=searchProduct.filter((e,i)=>e.category==category)
}

if(pricesort=="low"){

  searchProduct.sort((a,b)=>a.price - b.price)
}
if(pricesort=="high"){
  searchProduct.sort((a,b)=>b.price -a.price)
}
  
  return(
    <>


    <div>
      <input type="search"  placeholder="search..." className="rounded-lg border"  onChange={handleChange}/>
      
       <select  onChange={handleCategory}>

        <option value="" >All</option>
        {
          duplicateValue.map((e,i)=>(
            <option key={e} value={e} >{e}</option>
          ))
        }
       </select>

       <select onChange={(e)=>setPriceSort(e.target.value)}>

        <option value="low">low to high</option>
        <option value="high">high to low</option>
       </select>
  
  </div>
    <div className="grid grid-cols-5 gap-5 mx-10">



      {

        searchProduct.length==0?"not founded":searchProduct.map((e,i)=>(


 

           <div key={e.id}className="bg-gray-200 rounded-xl flex flex-col justify-center items-center p-3 w-50 flex-grid ">
            <p>{e.title}</p>
             <img src={e.images} alt={e.title} className="w-30 rounded-xl bg-white  "/>
            <p>{e.category}</p>
            <p>{e.price}</p>

            <div></div>

          </div>
  
        ))
      }


      


    </div>
    </>
  )
}
export default App