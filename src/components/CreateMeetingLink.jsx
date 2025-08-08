import { useState } from "react";
import { FaClone } from "react-icons/fa";
import { copyInClipboard } from "../utils/copyInClipboard";

export default function CreateMeetingLink({setCreateMeeting ,CreateMeetingLink}) {
  const [roomLink, setRoomLink] = useState("XS84DSJ");

  return (
    <>
      <div onClick={() => setCreateMeeting(false)} className="bg-black/25 fixed inset-0 backdrop-blur-[2px] flex justify-center items-center">
        <div className="bg-blue-50 rounded-md flex flex-col items-center justify-around w-[300px] h-[250px]">
          <h4 className=" text-[30px] font-semibold">your meeting link</h4>
          <h2>share this link with your friends </h2>
          <div className="relative flex justify-between items-center gap-2">
            <input
              type="text"
              id="roomId"
              className="block w-full px-2 py-4 text-xl text-gray-300 rounded-lg dark:bg-gray-700 dark:text-white"
              placeholder="Room ID"
              value={roomLink}
              readOnly
            />
            <FaClone
              className="text-3xl cursor-pointer"
              onClick={() => copyInClipboard(roomLink)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
