export default function MeetingOptions({ onClick }) {
  return (
    <>
      <div className="bg-zinc-200 absolute px-0 py-2 absolute mt-34 rounded-md flex flex-col text-nowrap ">
        <button
          onClick={onClick}
          className="text-start hover:bg-zinc-300 py-2 px-2"
        >
          Create a Meeting
        </button>
        <button className="text-start hover:bg-zinc-300 py-2  px-2">
          Start an Instant Meeting
        </button>
      </div>
    </>
  );
}
