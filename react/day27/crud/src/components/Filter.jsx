import { useEffect, useState } from "react";

const Filter=()=>{


    const [savedata,setSavedata]=useState([])
    const [form,setForm]=useState({name:"",email:"",age:"",course:""})
    const [edit,setEdit]=useState(null)

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handlesubmit=(e)=>{
    e.preventDefault()

      if(!form.name || !form.email || !form.age || !form.course){
        alert("please fill the form")
          return
      }

      if(edit!==null){
        const update=savedata.map((e,i)=>i==edit?{...form}:e)
        setSavedata(update)
        setEdit(null)

      }else{

          setSavedata([...savedata,{...form}])
      }

      

    

      setForm(
        {name:"",email:"",age:"",course:""}
      )
    }

    useEffect(()=>{
        localStorage.setItem("students",JSON.stringify(savedata))
    },[savedata])

    useEffect(()=>{
        let datas= JSON.parse(localStorage.getItem("students")) || []
        setSavedata(datas)
    },[])

    const handleEdit=(data,uid)=>{
      const findData=savedata.find((e,i)=>i==uid)
      setForm(
        {
            name:findData.name,
            email:findData.email,
            age:findData.age,
            course:findData.course,
        }

       
      )
       setEdit(uid)
    }


    const handleDelete=(userid)=>{
        const filter=savedata.filter((e,i)=> i !==userid)
          setSavedata(filter)
    }

    return(
        <>
        <div>
            <form onSubmit={handlesubmit}>
                <input type="text" name="name" value={form.name} placeholder="enter your name" onChange={handleChange} />
                <input type="email" name="email" value={form.email} placeholder="enter your email" onChange={handleChange} />
                 <input type="number" name="age" value={form.age} placeholder="enter your age" onChange={handleChange} />
                  <input type="text" name="course" value={form.course} placeholder="enter your course" onChange={handleChange} />
                  {edit==null? <input type="submit" value={"Register"} />: <input type="submit" value={"update"} />}
            </form>

        </div>

        <div>
            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <th>id</th><th>name</th><th>email</th><th>age</th><th>course</th>
                </thead>
                <tbody>
                    {
                        savedata.map((e,i)=>(
                            <tr><td>{i+1}</td><td>{e.name}</td><td>{e.email}</td><td>{e.age}</td><td>{e.course}</td> 
                            <td>
                                <button  onClick={()=>handleEdit(e,i)}>edit </button>
                                <button onClick={()=>handleDelete(i)}>delete</button>
                            </td></tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
        </>
    )
};
export default Filter