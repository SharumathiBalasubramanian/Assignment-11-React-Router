import React from "react";
import { Link } from "react-router";
import { users } from "../data/users";

 function Users() {
  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Team Members Directory</h1>
      </div>

      <div className="user-container">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <img src={user.avatar} alt={user.name} className="avatar"/>
              <h2>{user.name}</h2>
              <p>{user.role}</p>
              <Link to={`/users/${user.id}`} className="profile-btn"> View Profile </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Users
