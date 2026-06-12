import { useParams, useNavigate } from "react-router";
import { users } from "../data/users";

 function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find(
    (u) => u.id === Number(id)
  );
 
  if (!user) {
    return (
      <div className="not-found">
        <h2>404 - User Not Found</h2>
        <p>Sorry, the user you are looking for does not exist.</p>
        <button
          className="btn"
          onClick={() => navigate("/users")}
        >
          Back To Users
        </button>
      </div>
    );
  }

  return (
    <div className="detail-card">
      <img
        src={user.avatar}
        alt={user.name}
        className="detail-avatar"
      />

      <h1>{user.name}</h1>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Role:</strong> {user.role}
      </p>

      <p>
        <strong>Bio:</strong> {user.bio}
      </p>

      <button
        className="btn"
        onClick={() => navigate("/users")}
      >
        Back To Users
      </button>
    </div>
  );
}
export default UserDetail