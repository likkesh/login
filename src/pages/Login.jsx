import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const adminEmail = "admin@gmail.com";
    const adminPass = "admin123";

    const userEmail = "user@gmail.com";
    const userPass = "user123";

    if (email === adminEmail && password === adminPass) {
      navigate("/admin");
    } else if (email === userEmail && password === userPass) {
      navigate("/user");
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2 className="login-title">Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" type="submit">Login</button>
        </form>

      </div>
    </div>
  );
}

export default Login;
