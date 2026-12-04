import { useEffect, useRef, useState } from "react";

const Savedata = () => {

    const [datas_new, setDatas_New] = useState([])

    const getDatas = () => {

        const datas_nre = JSON.parse(localStorage.getItem("saveref")) || []

        setDatas_New(datas_nre)


    }

    useEffect(() => {
        console.log('running')
        getDatas()
    }, [])

    const myref = useRef("")

    const datas = JSON.parse(localStorage.getItem("saveref")) || []

    const handleclick = () => {



        const myinput = myref.current.value

        datas.push(myinput)

        localStorage.setItem("saveref", JSON.stringify(datas))
        myref.current.value = " "
        getDatas()

    }

    return (
        <>
            <div>
                <input type="text" ref={myref} />
                <button onClick={handleclick}>save data</button>
                <div>
                    {
                        datas_new.map((e, i) => (
                            <p key={i}>{e}</p>
                        ))
                    }
                </div>
            </div>
        </>
    )
};
export default Savedata;