import { useState } from "react";

const Usetheme=()=>{

      const [theme,setTheme]=useState(true)

      const handleClick=()=>{

        setTheme(!theme)
      }

return {theme,handleClick}
}

export default Usetheme;