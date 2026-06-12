import { Link } from "react-router"
 function UserCard({ user }) {
  return (
    <div className="card">
      <img
        src={user.avatar}
        alt={user.name}
        className="avatar"
      />

      <h2>{user.name}</h2>

      <p>{user.role}</p>

      <Link to={`/users/${user.id}`}>
        <button className="btn">
          View Profile
        </button>
      </Link>
    </div>
  );
}
export default UserCard