
import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const emptyJob = {
    company: "",
    role: "",
    package: "",
    location: "",
    status: "Applied",
    notes: ""
  };

  const [jobData, setJobData] = useState(emptyJob);

  useEffect(() => {
    if (isAuthenticated) {
      fetchJobs();
    }
  }, [isAuthenticated]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await API.get("/jobs");
      setJobs(response.data.jobs || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";
      const response = await API.post(endpoint, authData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setUser(response.data.user);
      setIsAuthenticated(true);
      setMessage("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddJob = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await API.post("/jobs", {
        ...jobData,
        package: Number(jobData.package) || 0
      });

      setJobs((previous) => [response.data.job, ...previous]);
      setJobData(emptyJob);
      setShowForm(false);
      setMessage("Application added successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add application."
      );
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const response = await API.put(`/jobs/${id}`, { status });

      setJobs((previous) =>
        previous.map((job) =>
          job._id === id ? response.data.job : job
        )
      );
      setMessage("Application status updated.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update status."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      await API.delete(`/jobs/${id}`);
      setJobs((previous) => previous.filter((job) => job._id !== id));
      setMessage("Application deleted successfully.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete application."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setJobs([]);
    setIsAuthenticated(false);
    setMessage("");
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const count = (status) =>
    jobs.filter((job) => job.status === status).length;

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="brand">
            <div className="brand-icon">J</div>
            <h1>JobTrack</h1>
          </div>

          <h2>{isLogin ? "Welcome back!" : "Create your account"}</h2>
          <p className="subtitle">
            {isLogin
              ? "Sign in to manage your job applications."
              : "Start tracking your career journey today."}
          </p>

          <form onSubmit={handleAuth}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  name="name"
                  value={authData.name}
                  onChange={(e) =>
                    setAuthData({ ...authData, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={authData.email}
                onChange={(e) =>
                  setAuthData({ ...authData, email: e.target.value })
                }
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={authData.password}
                onChange={(e) =>
                  setAuthData({ ...authData, password: e.target.value })
                }
                placeholder="Enter your password"
                minLength={6}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          <p className="switch-text">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
            <span
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? " Sign Up" : " Sign In"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <h1>JobTrack</h1>
        </div>

        <div className="sidebar-link active">
          <span>▦</span> Dashboard
        </div>

        <div className="sidebar-user">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="user-info">
            <strong>{user?.name || "User"}</strong>
            <small>{user?.email}</small>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          ↪ Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Track and manage your job applications.</p>
          </div>

          <button className="add-button" onClick={() => setShowForm(true)}>
            + Add Application
          </button>
        </header>

        {message && <p className="dashboard-message">{message}</p>}

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{jobs.length}</h2>
          </div>
          <div className="stat-card">
            <span>Applied</span>
            <h2>{count("Applied")}</h2>
          </div>
          <div className="stat-card">
            <span>Interviews</span>
            <h2>{count("Interview")}</h2>
          </div>
          <div className="stat-card">
            <span>Selected</span>
            <h2>{count("Selected")}</h2>
          </div>
          <div className="stat-card">
            <span>Rejected</span>
            <h2>{count("Rejected")}</h2>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>All your job applications in one place.</p>
            </div>
          </div>

          <div className="toolbar">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
          </div>

          {loading ? (
            <p>Loading applications...</p>
          ) : filteredJobs.length === 0 ? (
            <div className="empty-state">
              <h3>No applications found</h3>
              <p>Add your first job application to get started.</p>
            </div>
          ) : (
            <div className="jobs-list">
              {filteredJobs.map((job) => (
                <div className="job-card" key={job._id}>
                  <div className="job-details">
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                    <small>
                      {job.location || "Location not specified"}
                      {" · "}
                      {job.package ? `${job.package} LPA` : "Package not specified"}
                    </small>
                    {job.notes && <p className="job-notes">{job.notes}</p>}
                  </div>

                  <div className="job-actions">
                    <select
                      value={job.status}
                      onChange={(e) =>
                        handleStatusChange(job._id, e.target.value)
                      }
                    >
                      <option>Applied</option>
                      <option>Interview</option>
                      <option>Selected</option>
                      <option>Rejected</option>
                    </select>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-heading">
              <h2>Add Job Application</h2>
              <button onClick={() => setShowForm(false)}>✕</button>
            </div>

            <form onSubmit={handleAddJob}>
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  value={jobData.company}
                  onChange={(e) =>
                    setJobData({ ...jobData, company: e.target.value })
                  }
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Job Role *</label>
                <input
                  value={jobData.role}
                  onChange={(e) =>
                    setJobData({ ...jobData, role: e.target.value })
                  }
                  placeholder="Software Developer Intern"
                  required
                />
              </div>

              <div className="form-group">
                <label>Package (LPA)</label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={jobData.package}
                  onChange={(e) =>
                    setJobData({ ...jobData, package: e.target.value })
                  }
                  placeholder="4.5"
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  value={jobData.location}
                  onChange={(e) =>
                    setJobData({ ...jobData, location: e.target.value })
                  }
                  placeholder="Hyderabad"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={jobData.status}
                  onChange={(e) =>
                    setJobData({ ...jobData, status: e.target.value })
                  }
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  value={jobData.notes}
                  onChange={(e) =>
                    setJobData({ ...jobData, notes: e.target.value })
                  }
                  placeholder="Additional details..."
                />
              </div>

              <button type="submit">Save Application</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
