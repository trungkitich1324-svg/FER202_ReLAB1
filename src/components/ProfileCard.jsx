import React, { Component } from 'react';

class ProfileCard extends Component {
  render() {
    const { student } = this.props;
    return (
      <section className="profile-card">
        <img
          src={student.avatar}
          alt="avatar"
          className="avatar"
        />

        <div className="profile-info">
          <h1>{student.name}</h1>

          <p>
            <b>MSSV:</b> {student.id}
          </p>

          <p>
            <b>Lớp:</b> {student.className}
          </p>

          <p>
            <b>Chuyên ngành:</b> {student.major}
          </p>
        </div>
      </section>
    );
  }
}

export default ProfileCard;