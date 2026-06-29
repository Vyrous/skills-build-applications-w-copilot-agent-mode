import { Link, Routes, Route } from 'react-router-dom'
import './App.css'

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness platform for logging workouts, organizing teams,
            and tracking performance.
          </p>
          <div className="d-flex gap-3 mt-4">
            <Link className="btn btn-primary btn-lg" to="/activities">
              View Activities
            </Link>
            <Link className="btn btn-outline-secondary btn-lg" to="/leaderboard">
              Leaderboard
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h2 className="h4">Ready to train?</h2>
              <p className="text-muted mb-0">
                Build streaks, cheer for teammates, and keep your progress visible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ActivitiesPage() {
  return (
    <div className="container py-5">
      <h2>Activities</h2>
      <p className="text-muted">Track workouts and recovery sessions in one place.</p>
    </div>
  )
}

function LeaderboardPage() {
  return (
    <div className="container py-5">
      <h2>Leaderboard</h2>
      <p className="text-muted">Watch your team climb the rankings.</p>
    </div>
  )
}

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            OctoFit
          </Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/activities">
              Activities
            </Link>
            <Link className="nav-link" to="/leaderboard">
              Leaderboard
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </>
  )
}

export default App
