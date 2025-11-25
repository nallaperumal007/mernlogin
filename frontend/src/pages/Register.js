import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    dob: "",
    password: "",
    confirmPassword: "",
    location: "",
    qualification: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    await axios
      .post("http://localhost:5000/auth/register", form)
      .then((res) => {
        alert(res.data.msg);

        navigate("/");
      })
      .catch((err) => alert("Error: " + err.response?.data?.msg));
  };

  return (
    <div className="register-wrapper d-flex justify-content-center align-items-center">
      <div className="register-card shadow-lg p-5">
        <h3 className="text-center mb-4 fw-bold text-primary">Registration</h3>

        <form onSubmit={submit}>
          {Object.keys(form).map((key) => (
            <div className="mb-3 d-flex align-items-center form-row" key={key}>
              {/* LABEL */}
              <label className="form-label fw-semibold label-col">
                {key
                  .replace(/_/g, " ")
                  .replace(/([A-Z])/g, " $1")
                  .trim()
                  .toUpperCase()}
              </label>

              {/* INPUT */}
              <input
                type={
                  key.toLowerCase().includes("password")
                    ? "password"
                    : key === "dob"
                    ? "date"
                    : "text"
                }
                className="form-control input-style input-col"
                placeholder={`Enter ${key
                  .replace(/_/g, " ")
                  .replace(/([A-Z])/g, " $1")
                  .toLowerCase()}`}
                name={key}
                onChange={handleChange}
              />
            </div>
          ))}

          <button className="btn btn-primary w-100 fw-bold mt-3 custom-btn">
            Register Now
          </button>
        </form>
      </div>
    </div>
  );
}
