function HobbyList({ hobbies }) {
  return (
    <>
      <h2>Sở thích</h2>

      {hobbies.map((hobby, index) => (
        <div className="hobby" key={index}>
          {hobby}
        </div>
      ))}
    </>
  );
}

export default HobbyList;