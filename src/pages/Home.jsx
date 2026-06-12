import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to React Router App</h1>

        <p>
          Discover elite talent, view live profiles,
          and test dynamic programmatic routing modules
          inside React Router 7.
        </p>

        <div className="home-buttons">
          <button
            className="btn primary-btn"
            onClick={() => navigate("/users")}
          >
            Explore Users
          </button>

          <button
            className="btn secondary-btn"
            onClick={() => navigate("/about")}
          >
            Learn More About Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;