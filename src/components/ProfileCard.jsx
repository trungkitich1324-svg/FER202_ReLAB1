function ProfileCard({ student }) {
  return (
    <>
      <img
        src={student.avatar}
        alt="avatar"
        className="avatar"
      />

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
    </>
  );
}

export default ProfileCard;