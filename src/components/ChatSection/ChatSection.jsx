import React, { useContext } from 'react'
import "./ChatSection.css"
import Darkmode from '../DarkMode/Darkmode'
import { LuSendHorizontal } from "react-icons/lu";
import { dataContext } from '../../context/UserContext';
import user from "../../assets/user.png"
import ai from "../../assets/ai.png"
import loadingImg from "../../assets/loading.webp"

function ChatSection() {

  let { sent, input, setInput, showResult, resultData, recentPrompt, loading } = useContext(dataContext)

  return (
    <div className='chatsection'>
      <div className="topsection">

        <Darkmode />

        {!showResult ? <div className="headings">
          <span>I'm PriZen</span>
          <span>Your Own Assistant</span>
          <span>What can I help you...?</span>
        </div> : <div className='result'>
          <div className='userBox'>
            <img src={user} alt="" width="60px" />
            <p>{recentPrompt}</p>
          </div>
          <div className='aiBox'>
            <img src={ai} alt="" width="60px" />

            {loading ?
              <img src={loadingImg} alt="" width="40px" className='loader' />
              :
              <p>{resultData}</p>
            }


            {/* {loading ?
              <div className='loader'>
                <hr />
                <hr />
                <hr />
              </div>
              :
              <p>{resultData}</p>
            } */}

          </div>
        </div>}


      </div>
      <div className="bottomsection">
        <input
          onChange={(e) => setInput(e.target.value)}
          // enter press karne pe sen button kaam karne lage uske liye onkeydown usekarte h
          onKeyDown={(e) => {
            if (e.key === "Enter" && input.trim() !== "") {
              sent(input);
              setInput("");   // optional: send ke baad input clear ho jaye
            }
          }}
          type="text"
          placeholder='Enter a prompt'
          value={input}
        />
        {input
          ?
          <button id="sentbtn" onClick={() => {
            sent(input)
            setInput("");  // optional
          }}><LuSendHorizontal /></button>
          :
          null
        }




        {/* <Darkmode/> */}
      </div>
    </div>
  )
}

export default ChatSection
