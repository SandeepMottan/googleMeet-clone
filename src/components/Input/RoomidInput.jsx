import React, { useState } from 'react'
import InputField from './InputField'
import JoinButton from '../Button/JoinButton'

function RoomidInput({}) {
  const [roomName, setRoomName] = useState("");
  const [showJoinButton, setShowJoinButton] = useState(false);
  
  return (
      <div className="flex items-center gap-2">
                <InputField
                  showJoinButton={showJoinButton}
                  setShowJoinButton={setShowJoinButton}
                  type={"text"}
                  id="joinlink"
                  placeholder="Enter code or link"
                  roomName={roomName}
                  setRoomName={setRoomName}
                />
                <JoinButton
                  roomName={roomName}
                  setRoomName={setRoomName}
                  showJoinButton={showJoinButton}
                  setShowJoinButton={setShowJoinButton}
                >
                  Join
                </JoinButton>
              </div>
  )
}

export default RoomidInput
