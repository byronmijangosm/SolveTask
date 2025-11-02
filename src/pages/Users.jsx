import React, { useState } from 'react';
import '../styles/Users.css';

function Users({ navigateTo, onLogout }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const [users] = useState([
        {
            id: 1,
            name: 'Andres García',
            email: 'andres.garcia@solvetask.com',
            role: 'Desarrollador web',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-01-15',
            projectsCount: 3
        },
        {
            id: 2,
            name: 'Javier Hernández',
            email: 'javier.hernandez@solvetask.com',
            role: 'Desarrollador web',
            department: 'Mercadeo',
            status: 'active',
            photo: null,
            joinDate: '2023-03-20',
            projectsCount: 1
        },
        {
            id: 3,
            name: 'Lucia Morales',
            email: 'lucia.morales@solvetask.com',
            role: 'Analista programador',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2022-11-10',
            projectsCount: 3
        },
        {
            id: 4,
            name: 'Byron López',
            email: 'byron.lopez@solvetask.com',
            role: 'Jefe de soporte tecnico',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-05-08',
            projectsCount: 3
        },
        {
            id: 5,
            name: 'Otto Ramírez',
            email: 'otto.ramirez@solvetask.com',
            role: 'Tecnico de soporte',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-02-14',
            projectsCount: 1
        },
        {
            id: 6,
            name: 'Helen Torres',
            email: 'helen.torres@solvetask.com',
            role: 'Tecnico de soporte',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-04-22',
            projectsCount: 1
        },
        {
            id: 7,
            name: 'Ivan Castillo',
            email: 'ivan.castillo@solvetask.com',
            role: 'Analista programador',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-04-22',
            projectsCount: 1
        },
        {
            id: 8,
            name: 'Laura Martínez',
            email: 'laura.martinez@solvetask.com',
            role: 'Coordinadora de desarrollo',
            department: 'Informática',
            status: 'active',
            photo: null,
            joinDate: '2023-06-15',
            projectsCount: 1
        },
        {
            id: 9,
            name: 'Daniel Palomo',
            email: 'daniel.palomo@solvetask.com',
            role: 'Desarrollador web',
            department: 'Mercadeo',
            status: 'active',
            photo: null,
            joinDate: '2023-06-15',
            projectsCount: 1
        },
        {
            id: 10,
            name: 'Nancy Pérez',
            email: 'nancy.perez@solvetask.com',
            role: 'Especialista en DataBase',
            department: 'Operaciones',
            status: 'active',
            photo: null,
            joinDate: '2023-06-15',
            projectsCount: 1
        }
    ]);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handlePhotoUpload = (userId, event) => {
        const file = event.target.files[0];
        if (file) {
            console.log(`Foto cargada para usuario ${userId}:`, file.name);
            // Aquí puedes agregar la lógica para guardar la foto
        }
    };

    return (
        <div className="users-page">
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2 className="logo">SolveTask</h2>
                </div>

                <nav className="sidebar-nav">
                    <div className="menu-item" onClick={() => navigateTo('dashboard')}>
                        <span className="menu-icon">📊</span>
                        <span className="menu-label">Dashboard</span>
                    </div>
                    <div className="menu-item" onClick={() => navigateTo('projects')}>
                        <span className="menu-icon">📁</span>
                        <span className="menu-label">Proyectos</span>
                    </div>
                    <div className="menu-item active" onClick={() => navigateTo('users')}>
                        <span className="menu-icon">👥</span>
                        <span className="menu-label">Usuarios</span>
                    </div>
                </nav>

                {/* Botón de Logout */}
                <div className="sidebar-footer">
                    <div className="menu-item logout-item" onClick={onLogout}>
                        <span className="menu-icon">🚪</span>
                        <span className="menu-label">Cerrar sesión</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`users-main ${isSidebarOpen ? '' : 'expanded'}`}>
                <div className="users-container">
                    {/* Header */}
                    <div className="users-header">
                        <div className="header-left">
                            <h1>Usuarios</h1>
                            <p className="subtitle">{filteredUsers.length} usuarios registrados</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="users-controls">
                        <div className="search-box">
                            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <input
                                type="text"
                                placeholder="Buscar usuarios..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Users Grid */}
                    <div className="users-grid">
                        {filteredUsers.map(user => (
                            <div key={user.id} className="user-card">
                                <div className="user-card-header">
                                    <div className="photo-container">
                                        {user.photo ? (
                                            <img src={user.photo} alt={user.name} className="user-photo" />
                                        ) : (
                                            <div className="user-photo-placeholder">
                                                <svg viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                                                </svg>
                                            </div>
                                        )}
                                        <label className="upload-photo-btn" htmlFor={`photo-upload-${user.id}`}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                                                <circle cx="12" cy="13" r="4"/>
                                            </svg>
                                        </label>
                                        <input
                                            type="file"
                                            id={`photo-upload-${user.id}`}
                                            accept="image/*"
                                            onChange={(e) => handlePhotoUpload(user.id, e)}
                                            style={{ display: 'none' }}
                                        />
                                    </div>
                                    <span className={`status-indicator ${user.status}`}></span>
                                </div>

                                <div className="user-card-body">
                                    <h3 className="user-name">{user.name}</h3>
                                    <p className="user-role">{user.role}</p>
                                    <p className="user-email">{user.email}</p>

                                    <div className="user-info">
                                        <div className="info-item">
                                            <span className="info-label">Departamento</span>
                                            <span className="info-value">{user.department}</span>
                                        </div>
                                        <div className="info-item">
                                            <span className="info-label">Proyectos</span>
                                            <span className="info-value">{user.projectsCount}</span>
                                        </div>
                                        <div className="info-item">
                                            <span className="info-label">Fecha de ingreso</span>
                                            <span className="info-value">{user.joinDate}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="user-card-footer">
                                    <button className="btn-primary">Descargar reporte ⬇️ </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredUsers.length === 0 && (
                        <div className="no-results">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <h3>No se encontraron usuarios</h3>
                            <p>Intenta ajustar tu búsqueda</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Users;