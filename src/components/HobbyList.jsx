function HobbyList({ hobbies }) {
  return (
    <section className="hobby-list">
      <h2>Sở thích</h2>

      {hobbies.map((hobby, index) => (
        <div className="hobby" key={index}>
          {hobby}
        </div>
      ))}
    </section>
  );
}

export default HobbyList;