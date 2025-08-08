import React from 'react'
import { useNavigate } from 'react-router-dom'

function JoinButton({roomName, setRoomName, showJoinButton,setShowJoinButton, onClick, children, ...props }) {

  const navigate = useNavigate();
  
  function handleJoin() {
    if(roomName.trim() !== ""){
    navigate(`/room/${roomName.trim()}`)
    }
    console.log("clicked")
  }

  return (
    <>
      <button
        onClick={handleJoin}
        {...props}
         
        className={ showJoinButton ? 
           "text-white bg-blue-700 cursor-pointer d-flex items-center hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 me-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none"
          :"notVisible"
        }
        
      >
        {children}
      </button>
    </>
  )
}

export default JoinButton
