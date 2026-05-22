function LikeSection({ likes, setLikes }) {
  return (
    <div className="like-section">
      <button
        className="like-btn"
        onClick={() => setLikes(likes + 1)}
      >
        Like 👍
      </button>

      <p className="likes">Likes: {likes}</p>
    </div>
  );
}

export default LikeSection;