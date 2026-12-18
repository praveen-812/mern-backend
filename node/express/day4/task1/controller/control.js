const arr = []

export const add = (req, res) => {
      console.log(req)

      const { name, age } = req.body

      const obj = { id:Date.now(),name, age }
      arr.push(obj)
      res.status(201).json({ msg: "successfully " })
}

export const getdatas = (req, res) => {

      res.status(200).json({ arr })
}

export  const getbuyid=(req,res)=>{

      console.log(req)

}

export const deletedata=(req,res)=>{
         console.log(req)


         const {userid}=use.params

         const filterdata=arr.filter((e)=>e.id !==userid)

         res.status(201).json({
            msg:"sucessfully ",
            data:filterdata
         })
}
