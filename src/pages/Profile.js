import { useParams } from "react-router-dom";

const data = {
  velopert: {
    name: "1번",
    description: "리액트를 좋아하는 개발자",
  },

  gildong: {
    name: "길동",
    description: "둘리의 보호자",
  },
};

const Profile = () => {
  const params = useParams();
  const profile = data[params.username];
  return (
    <div>
      <h1>사용자 프로필</h1>
      {profile ? (
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.description}</p>
        </div>
      ) : (
        <p>존재하지 않는 프로필.</p>
      )}
    </div>
  );
};

export default Profile;
