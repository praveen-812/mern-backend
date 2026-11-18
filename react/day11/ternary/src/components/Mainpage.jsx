import { Link } from "react-router-dom"

const Mainpage = () => {

    return (

        <>
            <div>

                <div className=" flex justify-center items-center p-10  gap-20 ">
                    <Link to="/" className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task1</Link>
                    <Link to="/task2"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task2</Link>
                    <Link to="/task3"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task3</Link>
                    <Link to="/task4"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task4</Link>
                    <Link to="/task5"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task5</Link>
                    <Link to="/task6"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task6</Link>
                    <Link to="/task7"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task7</Link>
                    <Link to="/task8"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task8</Link>
                    <Link to="/task9"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task9</Link>
                    <Link to="/task10"className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">Task10</Link>
                </div>

            </div>
        </>
    )
}
export default Mainpage