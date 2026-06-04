import React, { Component } from 'react';

class LikeSection extends Component {
  render() {
    // Lấy trực tiếp từ props do App.jsx truyền xuống
    const { likes, setLikes } = this.props; 

    return (
      <div className="like-section">
        <button
          className="like-btn"
          onClick={() => setLikes(likes + 1)} // Gọi hàm của App.jsx
        >
          Like 👍
        </button>

        <p className="likes">Likes: {likes}</p>
      </div>
    );
  }
}

export default LikeSection;