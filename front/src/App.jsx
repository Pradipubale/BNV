import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Home from './pages/Home';
import UserForm from './pages/UserForm';
import UserDetails from './pages/UserDetails';
import Landing from './pages/Landing';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="container wrapper-main">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/users" element={<Home />} />
            <Route path="/add" element={<UserForm />} />
            <Route path="/edit/:id" element={<UserForm />} />
            <Route path="/view/:id" element={<UserDetails />} />
          </Routes>
        </main>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;
