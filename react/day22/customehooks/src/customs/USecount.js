import { useState } from "react"

const Usecount=(init)=>{

    const [savecount,setSaveCount]=useState(init)

    const increatment=()=>{

        setSaveCount((p)=>p+1)
    }
    const decreatment=()=>{

        setSaveCount((p)=>p-1)
    }
    const reset =()=>{

        setSaveCount(0)
    }

    return{savecount,increatment,decreatment,reset}
}
export default Usecount