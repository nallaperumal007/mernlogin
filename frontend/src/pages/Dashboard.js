export default function Dashboard() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
        .dash-wrapper {
          min-height: 100vh;
          background: linear-gradient(180deg, #e9f1ff, #eef4ff);
          padding: 40px;
        }

        .dash-card {
          max-width: 1000px;
          margin: 0 auto;
          background: white;
          border-radius: 22px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
          animation: fadeIn 0.4s ease-in-out;
        }

        .logout-btn {
          float: right;
          background: #dc3545;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          color: white;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        .logout-btn:hover {
          background: #b52a36;
        }

        .welcome-title {
          font-size: 30px;
          font-weight: 700;
          color: #003c80;
        }

        .sub-text {
          color: #555;
          margin-bottom: 25px;
        }

        /* Feature Card Grid */
        .grid-box {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          margin-top: 30px;
        }

        .feature-card {
          background: #f7faff;
          padding: 25px;
          border-radius: 16px;
          border: 2px solid #cfe0ff;
          transition: 0.3s;
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.1);
          border-color: #0d6efd;
        }

        .feature-title {
          font-weight: 700;
          color: #003c80;
          font-size: 20px;
        }

        .feature-desc {
          margin-top: 8px;
          color: #555;
          font-size: 14px;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Dashboard Layout */}
      <div className="dash-wrapper">
        <div className="dash-card">
          {/* Logout Button */}
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>

          {/* Welcome Section */}
          <h2 className="welcome-title">Welcome, User 👋</h2>

          {/* Feature Boxes */}
          <div className="grid-box">
            <div className="feature-card">
              <div className="feature-title">📄 My Applications</div>
              <div className="feature-desc"></div>
            </div>

            <div className="feature-card">
              <div className="feature-title">📊 Exam Status</div>
              <div className="feature-desc">
                Check your exam schedule, status, and updates.
              </div>
            </div>

            <div className="feature-card">
              <div className="feature-title">📥 Downloads</div>
              <div className="feature-desc">
                Download admit card, scorecard & other documents.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
