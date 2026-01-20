import { Routes, Route } from 'react-router-dom';
import Header from './components/header/header';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import './App.css'
import Dashboard from './pages/dashboard/Dashboard';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </>
  );
}
