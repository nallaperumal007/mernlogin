import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    await axios
      .post("http://localhost:5000/auth/login", { email, password })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        res.data.is_admin === 1 ? navigate("/admin") : navigate("/dashboard");
      })
      .catch((err) => alert(err.response?.data?.msg));
  };

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
        .login-wrapper {
          min-height: 100vh;
          background: linear-gradient(180deg, #e9f1ff, #eef4ff);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          background: white;
          padding: 35px;
          border-radius: 20px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.12);
          animation: fadeIn 0.4s ease-in-out;
        }

        .login-title {
          color: #003c80;
          font-weight: 700;
          text-align: center;
          margin-bottom: 25px;
        }

        .input-box {
          width: 100%;
          padding: 13px;
          border-radius: 10px;
          border: 2px solid #bcd4ff;
          background: #f7faff;
          margin-bottom: 18px;
          transition: 0.3s;
        }

        .input-box:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 8px rgba(13,110,253,0.35);
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(180deg, #0d6efd, #004bcc);
          border: none;
          color: white;
          font-size: 17px;
          border-radius: 10px;
          cursor: pointer;
        }

        .login-btn:hover {
          background: #0a58ca;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="login-wrapper">
        <div className="login-card">
          <h2 className="login-title"> Login</h2>

          <form onSubmit={submit}>
            <input
              type="text"
              className="input-box"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="input-box"
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-btn">Login</button>
          </form>
        </div>
      </div>
    </>
  );
}
