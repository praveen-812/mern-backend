import {BrowserRouter} from 'react-router-dom' 
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Themeprovider from './provider/Themeprovider.jsx'

createRoot(document.getElementById('root')).render(

   <BrowserRouter>
      <Themeprovider>

         <App/>
      </Themeprovider>
   </BrowserRouter>

)
