const Productlist=({data,addtocard})=>{

    return(

        <>
        <div>

            <p>{data.title}</p>
            <p>{data.price}</p>
            <button onClick={()=>addtocard(data)}>add to card</button>

        </div>
        </>
    )
}
export default Productlist