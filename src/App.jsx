import "./App.css";
import { useState } from "react";

import ProfileCard from "./components/ProfileCard";
import HobbyList from "./components/HobbyList";
import Status from "./components/Status";
import LikeSection from "./components/LikeSection";
import avatar from "./assets/z7851998152017_ac812994aabdf8cb9ac02cf200bca28b.jpg";



function App() {
  const student = {
    name: "Trung Phan",
    id: "HE195105",
    className: "SE2009NJ",
    major: "Software Enginearing",
    hobbies: ["Football", "Gaming", "Swimming"],
    avatar: avatar,
  };

  const [online, setOnline] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">

        <Status
          online={online}
          setOnline={setOnline}
        />

        <ProfileCard student={student} />

        <HobbyList hobbies={student.hobbies} />

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <LikeSection
          likes={likes}
          setLikes={setLikes}
        />

      </div>
    </div>
  );
}

export default App;