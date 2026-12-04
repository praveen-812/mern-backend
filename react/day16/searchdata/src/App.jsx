import { useEffect, useState } from "react";

const App = () => {

  const [showdata, setShowData] = useState([])
  const [search, setSearch] = useState("")
  const [category,setCategory]=useState("")




  const fetchData = async () => {

    try {

      const getData = await fetch("https://dummyjson.com/products")
      let changeData = await getData.json()
      setShowData(changeData.products)


    } catch (error) {
      console.log(error)
    }

  }
  
  useEffect(() => {
    fetchData()
  }, [])

  const handleSearch=(e)=>{
    setSearch(e.target.value)
  }
   let searchProduct=[...showdata]

  if(search){
     searchProduct=searchProduct.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase()))
  }
   

  const handleCategory=(e)=>{

    setCategory(e.target.value)

            
  }

  if(category){

    searchProduct=searchProduct.filter((e,i)=>e.category==category)
  }


  let takevalue=showdata.map((e,i)=>e.category)
  console.log(takevalue)

 let duplicateValue= [...new Set(takevalue)]
  console.log(duplicateValue)


  return (
    <>
      <div>
        <div className=" flex gap-20">
          <div>
          <input type="text" placeholder="search......" onChange={handleSearch} />
        </div>

        
        {

          <select onChange={handleCategory}>

            <option>all</option>
            {
              duplicateValue.map((e,i)=>(
                <option value={e}>{e}</option>
              ))
            }

          </select>
        }
        </div>

        {
          searchProduct.length==0?"not founded":searchProduct.map((e, i) => (

            <div key={e.id}>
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
export default App;

