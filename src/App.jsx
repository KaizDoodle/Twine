import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import History from './pages/History';
import Budget from './pages/Budget';
import './App.css';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app">
          <Routes>
            <Route path="/"        element={<Home />}    />
            <Route path="/history" element={<History />} />
            <Route path="/budget"  element={<Budget />}  />
          </Routes>
          <NavBar />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
