function Status({ online, setOnline }) {
  return (
    <>
      <h3 className={online ? "online status" : "offline status"}>
        Status: {online ? "Online 🟢" : "Offline 🔴"}
      </h3>

      <button onClick={() => setOnline(!online)}>
        {online ? "Go Offline" : "Go Online"}
      </button>
    </>
  );
}

export default Status;