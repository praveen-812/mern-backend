const Counter=({count,handleInc,handleDec})=>{

    return(

        <>
        <div>
            <h2>{count}</h2>
            <button onClick={handleInc}>handleInc</button>
             <button onClick={handleDec}>handleDec</button>

        </div>
        </>
    )
};
export default Counter