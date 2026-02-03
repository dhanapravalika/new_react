import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Laptop from "./laptop.jsx"
//import Toss from './components/onlinetoss.jsx'
import {Toss} from './components/onlinetoss.jsx'
import Items from './components/swiggy_headpart.jsx'
//import UnorderFruits from './components/fruits.jsx'
import OrderFruits, {UnorderFruits} from './components/fruits.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UnorderFruits/>
    <OrderFruits/>
    <App/>
    <Laptop/>
    <Toss/>
    <Items/>
  </StrictMode>,
)
