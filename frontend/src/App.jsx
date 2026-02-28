import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import Login from './components/Login';

function App() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const hasToken = !!localStorage.getItem('token');

  return (
    <div>
      <header className="header-flex" style={{ marginBottom: '3rem' }}>
        <h1>Hospital System</h1>
        {hasToken && (
          <button className="btn btn-secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            Logout
          </button>
        )}
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to={hasToken ? "/users" : "/login"} />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes directly listed for simplicity in this demo */}
          <Route path="/users" element={hasToken ? <UserList /> : <Navigate to="/login" />} />
          <Route path="/users/new" element={hasToken ? <UserForm /> : <Navigate to="/login" />} />
          <Route path="/users/edit/:id" element={hasToken ? <UserForm /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
