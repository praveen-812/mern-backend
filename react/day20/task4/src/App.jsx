import { useEffect, useRef, useState } from "react";




const App = () => {

  const [savedata, setSaveData] = useState(()=>{
    return JSON.parse(localStorage.getItem("data"))||[]
  })

  const [editdata, setEditData] = useState(null)
  const [filterdata, setFilterData] = useState([])
  const [totalsalary,setTotalSalary]=useState([])
  


  const nameref = useRef("")
  const salaryref = useRef("")
  const deptref = useRef("")

  const handleAdd = () => {

    const obj = {
      id: Date.now(), name: nameref.current.value,
      salary: Number(salaryref.current.value),
      department: deptref.current.value
    }

    setSaveData([...savedata, obj])

    nameref.current.value = ""
    salaryref.current.value = ""
    deptref.current.value = ""
  }
useEffect(()=>{
      localStorage.setItem("data",JSON.stringify(savedata))
},[savedata])

  const handletotal = () => {

    const totalSalary = savedata.reduce((acc, curr) => {
      return acc + curr.salary
    }, 0)

    setTotalSalary(totalSalary)
  }
  const handlefilter = () => {

    const filterdata = savedata.filter((e, i) => e.salary > 25000)
    setFilterData(filterdata)

  }
  const handleEdit = (uid) => {
    let singledata = savedata.find((e) => e.id == uid)
    nameref.current.value = singledata.name
    salaryref.current.value = singledata.salary
    deptref.current.value = singledata.department

    setEditData(uid)
  }

  const handleupdate = () => {

    let updateData = savedata.map((e, i) => e.id == editdata ? {
      ...e, name: nameref.current.value, salary: Number(salaryref.current.value),
      department: deptref.current.value
    } : e)

    setSaveData(updateData)
    setEditData(null)

    nameref.current.value = ""
    salaryref.current.value = ""
    deptref.current.value = ""


  }
  const handleDelete = (userid) => {
    const deleteData = savedata.filter((e) => e.id !== userid)
    setSaveData(deleteData)


  }

  return (

    <>
      <p>{totalsalary}</p>

      <button onClick={handletotal} className="bg-red-500 text-white rounded-md w-30 p-2 ">total salary</button>
     <button onClick={handlefilter}className="bg-red-500 text-white rounded-md w-20 p-2 ">Filter</button>
      <div className=" flex flex-col bg-gray-200 rounded-md p-5 gap-3 w-100">
        <input type="text" placeholder="enter your name" className="border rounded" ref={nameref} />
        <input type="text" placeholder="enter your salary" className="border rounded" ref={salaryref} />
        <input type="text" placeholder="enter your department" className="border rounded" ref={deptref} />
        {
          editdata == null ? <button onClick={handleAdd} className="bg-red-500 text-white rounded-md w-20 p-2 ">Add</button> : <button onClick={handleupdate} className="bg-red-500 text-white rounded-md w-20 p-2 ">update</button>
        }
      </div>


      <div className="flex flex-wrap gap-5">


        {
          savedata.map((e, i) => (



            <div key={e.id} className="w-100 flex flex-col bg-gray-200 rounded-md p-5 gap-3">


              <p>{e.name}</p>
              <p>{e.salary}</p>
              <p>{e.department}</p>

              <div className="flex gap-5">
                <button onClick={() => handleEdit(e.id)} className="bg-red-500 text-white rounded-md w-20 p-2 ">Edit</button>
                <button onClick={() => handleDelete(e.id)} className="bg-red-500 text-white rounded-md w-20 p-2 ">Delete</button>
              </div>
            </div>
          ))
        }


      </div>

      <div>
        {
          filterdata.map((e, i) => (
            <div key={e.id} className="w-100 flex flex-col bg-gray-200 rounded-md p-5 gap-3">
              <p>{e.name}</p>
              <p>{e.salary}</p>
              <p>{e.department}</p>
            </div>
          ))
        }
      </div>
    </>
  )
};
export default App;