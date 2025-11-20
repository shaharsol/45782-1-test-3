import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import AddMeeting from './pages/AddMeeting';

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        {/* Navigation Bar */}
        <nav style={{ display: 'flex', gap: '20px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
          <Link to="/" style={{ textDecoration: 'none', fontSize: '1.2rem', fontWeight: 'bold', color: '#007bff' }}>
            🏠 Home (View Meetings)
          </Link>
          <Link to="/add" style={{ textDecoration: 'none', fontSize: '1.2rem', fontWeight: 'bold', color: '#007bff' }}>
            ➕ Add Meeting
          </Link>
        </nav>

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddMeeting />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;