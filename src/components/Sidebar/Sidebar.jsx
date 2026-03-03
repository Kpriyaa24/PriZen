import React, { useState, useContext } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { FaPlus } from "react-icons/fa6";
import { FiMessageSquare } from "react-icons/fi";
import "./Sidebar.css"
import { dataContext } from '../../context/UserContext';

function Sidebar() {
  const [extend, setExtend] = useState(false)
  const { sent, prevPrompt, newChat } = useContext(dataContext)

  async function loadPrevPrompt(prompt) {
    sent(prompt)
    
  }
  return (
    <div>
      <div className='sidebar'>
        <GiHamburgerMenu id="ham" onClick={() => {
          setExtend(prev => !prev)
          console.log(extend);

        }} />
        <div className="newchat" onClick={()=>{
          newChat()
        }}>
          <FaPlus />
          {extend ? <p>New Chat</p> : null}

        </div>

        {/* ye sab prev prompt ko store karne ke liye h */}
        {prevPrompt.map((item, index) => {
          return (
            <div className="recent" key={index} onClick={()=>{
              loadPrevPrompt(item)
            }}>
              <FiMessageSquare />
              {extend ? <p>{item.slice(0,10)+"..."}</p> : null}
              {/* {extend && <p onClick={()=>sent(item)}>{item.slice(0,10)+"..."}</p>} */}

            </div>
          )

        })}


      </div>
    </div>
  )
}

export default Sidebar
