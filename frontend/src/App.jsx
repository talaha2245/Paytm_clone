import { use } from "react"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Signin from "./pages/SignIn"
import Signup from "./pages/Singup"
import Sendmoney from "./pages/Sendmoney"
import Dashbaord from "./pages/Dashbaord"
import "./App.css"

function App() {

  return (
    <>
    <Routes>
      <Route path="/login" element={<Signin></Signin>}/>
      <Route path="/" element={<Signup></Signup>}/>
      <Route path="/Sendmoney" element={<Sendmoney></Sendmoney>}/>
      <Route path="/dashboard" element={<Dashbaord></Dashbaord>}/>
    </Routes>
    </>
  )
}

export default App
