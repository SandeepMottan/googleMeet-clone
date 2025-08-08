import Layout from "@/components/Layout";
import { AiOutlineLink } from "react-icons/ai";
import NewMeeting from "@/components/Button/NewMeeting";
import InputField from "@/components/Input/InputField";
import { useState } from "react";
import JoinButton from "../components/Button/JoinButton";
import RoomidInput from "../components/Input/RoomidInput";

const Home = () => {
  const files = [
    { name: "file1", size: "20MB", last_modeified: "10-08-2025" },
    { name: "file2", size: "39MB", last_modeified: "10-08-2025" },
    { name: "file3", size: "19MB", last_modeified: "10-08-2025" },
    { name: "file4", size: "23MB", last_modeified: "10-08-2025" },
  ]; 
  const [createMeeting, setCreateMeeting] = useState(false);
  const [meetingLink, setMeetingLink] = useState("");
  return (
    <>
      <Layout>
        <div className= "w-[50%] flex w-full justify-between h-128">
          <div className=" px-10 flex flex-col justify-center ">
            <h2 className="text-6xl text-left">
              Video calls and meetings
              <br /> for everyone
            </h2>
            <h5 className=" py-2 text-lg font-normal">
              Connect, collaborate, and celebrate from<br></br> anywhere with
              Google Meet
            </h5>

            <div className="flex items-center justify-start px-1 py-5">
              <NewMeeting />
              <RoomidInput />
            </div>
          </div>

          <div className="w-[40%] w-120 flex flex-col gap-7 justify-center items-center">
            <h1 className="text-4xl font-semibold">Get a Link you can share</h1>
            <h1 className="text-3xl font-medium">Your Meeting is Safe</h1>
            <h1 className="text-2xl font-normal">Plan Ahead</h1>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Home;
