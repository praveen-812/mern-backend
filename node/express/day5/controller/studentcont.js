
export const student=[
    { id: 1, name: "Arun", course: "React" },
    { id: 2, name: "Kumar", course: "Node.js" },
    { id: 3, name: "Ravi", course: "Python" }
]

export const getdata=(req,res)=>{

    res.json(student)
}


