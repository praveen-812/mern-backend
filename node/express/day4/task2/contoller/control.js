const arr = []

export const add = (req, res) => {

    console.log(req)

    const { name, age } = req.body
    const obj = { name, age }
    arr.push(obj)
    console.log(req)
    res.status(201).json({ msg: "successfull" })
}