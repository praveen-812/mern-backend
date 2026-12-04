import { useEffect, useMemo, useState } from "react";

const Usememo = () => {


    const [showdata, setShowData] = useState([])
    const [search, setSearch] = useState("")
    const [theme, setTheme] = useState(false)

    const fetchData = async () => {


        try {
            const getdata = await fetch("https://dummyjson.com/products?limit=5")
            const change = await getdata.json()
            const key = Object.keys(change).find((e) => Array.isArray(change[e]))
            setShowData(change[key])

        } catch (error) {

            console.log(error);

        }
    }
    useEffect(() => {
        fetchData()

    }, [])

    const handleChange = (e) => {
        setSearch(e.target.value)
    }





    const memo = useMemo(() => {

        console.log("runing")

        let copy = [...showdata]

        copy = copy.filter((e, i) =>
            e.title.toLowerCase().includes(search.toLowerCase()))
        console.log(copy)
        return copy

    }, [showdata, search])

    const handleTheme = () => {

        setTheme(!theme)
    }



    return (

        <>
            <div>
                <button onClick={handleTheme}>{theme ? "dark" : "light"}</button>
            </div>

            <div>
                <input type="text" placeholder="search....." onChange={handleChange} />
            </div>
            <div>
                {

                    memo.map((e) => (

                        <div key={e.id}>
                            <p>{e.title}</p>
                            <p>{e.price}</p>

                        </div>
                    ))
                }

            </div>
        </>
    )
};
export default Usememo;