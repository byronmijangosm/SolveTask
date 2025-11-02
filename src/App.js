import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Users from './pages/Users';

import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentPage, setCurrentPage] = useState('dashboard');

    if (!isLoggedIn) {
        return <Login onLogin={() => setIsLoggedIn(true)} />;
    }

    const navigateTo = (page) => {
        setCurrentPage(page);
    };

    // Función para cerrar sesión
    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentPage('dashboard'); // Resetear a dashboard
    };

    const renderPage = () => {
        switch(currentPage) {
            case 'dashboard':
                return <Dashboard navigateTo={navigateTo} onLogout={handleLogout} />;
            case 'projects':
                return <Projects navigateTo={navigateTo} onLogout={handleLogout} />;
            case 'users':  // ← AGREGA ESTE CASO
                return <Users navigateTo={navigateTo} onLogout={handleLogout} />;
            default:
                return <Dashboard navigateTo={navigateTo} onLogout={handleLogout} />;
        }
    };

    return (
        <div className="app-container">
            {renderPage()}
        </div>
    );
}

export default App;