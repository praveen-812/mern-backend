import Usecount from '../customs/USecount'

const Count=()=>{

    const {savecount,increatment,decreatment,reset}=Usecount(0)

    return(

        <>
        <div>

            <h1>{savecount}</h1>
            <button onClick={increatment}>increment</button>
            <button onClick={decreatment}>decrement</button>
            <button onClick={reset}>reset</button>

        </div>
        </>
    )
};
export default Count;