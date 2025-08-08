import { useState } from "react";
import PrimaryButton from "./PrimaryButton";
import MeetingOptions from "../MeetingOptions";
import CreateMeetingLink from "../CreateMeetingLink";

export default function NewMeeting() {
  const [showOverlay, setShowOverlay] = useState(false);
  const [createMeeting, setCreateMeeting] = useState(false);

  return (
    <>
      <PrimaryButton onClick={() => setShowOverlay(prev => !prev)}>
        New Meeting
      </PrimaryButton>

      {showOverlay && (
        <MeetingOptions
          onClick={() => {
            setShowOverlay(prev => !prev);
            setCreateMeeting(true);
          }}
        />
      )}

      {createMeeting && <CreateMeetingLink createMeeting={createMeeting} setCreateMeeting={setCreateMeeting} />}
    </>
  );
}
