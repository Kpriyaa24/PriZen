import Sidebar from "./components/Sidebar/Sidebar"
import './App.css'
import ChatSection from "./components/ChatSection/ChatSection"
import Seperation from "./components/seperation/Seperation"
import { dataContext } from "./context/UserContext"
import { useContext } from "react"; 

function App() {
  // let data=useContext(dataContext)
  // console.log(data)

  return (
    <>
    <Sidebar/>
    <Seperation/>
    <ChatSection/>
    </>
  )
}

export default App
