import { useEffect, useRef, useState } from "react";

const Task1 = () => {

    const nameref = useRef("")
    const ageref = useRef("")
    const emailref = useRef("")
    const courseref = useRef("")


    const [savedata, setSaveData] = useState([])
    const [editdata, setEditData] = useState(null)




    const handleshow = () => {
        const newdatas = JSON.parse(localStorage.getItem("newdata")) || []
        setSaveData(newdatas)
    }

    const handleClick = (e) => {
        e.preventDefault()
        let obj = { id: Date.now(), username: nameref.current.value, userage: ageref.current.value, useremail: emailref.current.value, usercourse: courseref.current.value }


        const getdata = JSON.parse(localStorage.getItem("newdata")) || []




        // let input=[...savedata]
        getdata.push(obj)
        localStorage.setItem("newdata", JSON.stringify(getdata))

        nameref.current.value = ""
        ageref.current.value = ""
        emailref.current.value = ""
        courseref.current.value = ""

        handleshow()

    }


    useEffect(() => {
        handleshow()
    }, [])

    const handleedit = (user, eid) => {

        console.log(user)

        nameref.current.value = user.username
        ageref.current.value = user.userage
        emailref.current.value = user.useremail
        courseref.current.value = user.usercourse

        setEditData(eid)


    }

    const hanldeupdate = (e) => {

        e.preventDefault()
        const newdatas = JSON.parse(localStorage.getItem("newdata")) || []

        let obj = { id: Date.now(), username: nameref.current.value, userage: ageref.current.value, useremail: emailref.current.value, usercourse: courseref.current.value }

        let upodateDatas = newdatas.map((e, i) => e.id == editdata ? { ...e, ...obj } : e)

        //console.log(upodateDatas);


        localStorage.setItem("newdata", JSON.stringify(upodateDatas))

        nameref.current.value = ""
        ageref.current.value = ""
        emailref.current.value = ""
        courseref.current.value = ""

        handleshow()
        setEditData(null)
        nameref.current.focus()


    }

    const handledelete = (userid) => {
        const updatedata = savedata.filter((e, i) => e.id !== userid)

        setSaveData(updatedata)


        localStorage.setItem("newdata", JSON.stringify(updatedata))



    }



    return (

        <>
            <div>
                <form >
                    <input className="border" type="text" placeholder="enter your name" ref={nameref} />
                    <input className="border" type="number" placeholder="enter your age" ref={ageref} />
                    <input className="border" type="email" placeholder="enter your email" ref={emailref} />
                    <input className="border" type="text" placeholder="enter your course" ref={courseref} />
                    {editdata == null ? <button className="bg-red-500 text-white rounded-xl p-2 w-20 text-center" onClick={handleClick}>Add</button> : <button className="bg-red-500 text-white rounded-xl p-2 w-20 text-center" onClick={hanldeupdate}>Update</button>}

                </form>

            </div>
            <div className=" flex gap-10">
                {
                    savedata.map((e, i) => (
                        <div key={e.id} className="bg-gray-300 p-10 rounded-xl flex flex-col justify-center items-center">

                            <button onClick={() => handleedit(e, e.id)} className="bg-red-500 text-white rounded-xl p-2 w-20 text-center">edit</button>
                            <p>{e.username} </p>
                            <p>{e.userage}</p>
                            <p>{e.useremail}</p>
                            <button onClick={() => handledelete(e.id)} className="bg-red-500 text-white rounded-xl p-2 w-20 text-center">delete</button>



                        </div>
                    ))
                }
            </div>
        </>
    )
};
export default Task1