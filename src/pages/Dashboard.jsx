import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import '../styles/Dashboard.css';

function Dashboard({ navigateTo, onLogout }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Datos para el gráfico de barras
    const monthlyData = [
        { month: 'Ene', projects: 12 },
        { month: 'Feb', projects: 19 },
        { month: 'Mar', projects: 15 },
        { month: 'Abr', projects: 25 },
        { month: 'May', projects: 22 },
        { month: 'Jun', projects: 30 }
    ];

    // Datos para el gráfico circular
    const taskStatusData = [
        { name: 'Completos', value: 45, color: '#10b981' },
        { name: 'En proceso', value: 30, color: '#a855f7' },
        { name: 'En espera', value: 25, color: '#f59e0b' }
    ];

    // Datos de proyectos recientes
    const recentProjects = [
        {
            id: 1,
            name: 'Website Redesign',
            client: 'Tech Corp',
            status: 'in-progress',
            progress: 75,
            team: ['JD', 'SM', 'KL'],
            dueDate: '2025-11-15'
        },
        {
            id: 2,
            name: 'Mobile App',
            client: 'StartUp Inc',
            status: 'in-progress',
            progress: 45,
            team: ['AB', 'CD'],
            dueDate: '2025-12-01'
        },
        {
            id: 3,
            name: 'Database Migration',
            client: 'Enterprise Ltd',
            status: 'completed',
            progress: 100,
            team: ['EF', 'GH', 'IJ'],
            dueDate: '2025-10-30'
        },
        {
            id: 4,
            name: 'Marketing Campaign',
            client: 'Brand Co',
            status: 'pending',
            progress: 20,
            team: ['KL', 'MN'],
            dueDate: '2025-11-20'
        }
    ];

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2 className="logo">
                        {isSidebarOpen ? 'SolveTask' : 'ST'}
                    </h2>

                </div>

                <nav className="sidebar-nav">
                    <div className="menu-item active" onClick={() => navigateTo('dashboard')}>
                        <span className="menu-icon">📊</span>
                        <span className="menu-label">Dashboard</span>
                    </div>
                    <div className="menu-item" onClick={() => navigateTo('projects')}>
                        <span className="menu-icon">📁</span>
                        <span className="menu-label">Proyectos</span>
                    </div>
                    <div className="menu-item" onClick={() => navigateTo('users')}>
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
            <main className={`main-content ${isSidebarOpen ? '' : 'expanded'}`}>
                {/* Header */}
                <div className="dashboard-header">
                    <div className="welcome-section">
                        <h1>Bienvenido Byron! 👋</h1>
                        <p>Echa un vistazo a tus proyectos!</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon purple">📁</div>
                            <div className="stat-trend up">
                                ↑ 12%
                            </div>
                        </div>
                        <div className="stat-value">24</div>
                        <div className="stat-label">Proyectos en total</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon pink">✓</div>
                            <div className="stat-trend up">
                                ↑ 8%
                            </div>
                        </div>
                        <div className="stat-value">156</div>
                        <div className="stat-label">Proyectos completados</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon blue">👥</div>
                            <div className="stat-trend up">
                                ↑ 3%
                            </div>
                        </div>
                        <div className="stat-value">12</div>
                        <div className="stat-label">Equipo</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon green">⏱️</div>
                            <div className="stat-trend down">
                                ↓ 5%
                            </div>
                        </div>
                        <div className="stat-value">89%</div>
                        <div className="stat-label">Productividad</div>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="charts-section">
                    {/* Bar Chart */}
                    <div className="chart-card">
                        <div className="chart-header">
                            <h3>Proyectos por mes</h3>
                            <div className="chart-filter">
                                <button className="filter-btn active">6 M</button>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="month" stroke="rgba(255,255,255,0.6)" />
                                <YAxis stroke="rgba(255,255,255,0.6)" />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(26, 10, 46, 0.95)',
                                        border: '1px solid rgba(168, 85, 247, 0.3)',
                                        borderRadius: '8px',
                                        color: '#fff'
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="projects" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#a855f7" />
                                        <stop offset="100%" stopColor="#ec4899" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Pie Chart */}
                    <div className="chart-card">
                        <div className="chart-header">
                            <h3>Estados generales</h3>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={taskStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={140}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {taskStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(26, 10, 46, 0.95)',
                                        border: '1px solid rgba(168, 85, 247, 0.3)',
                                        borderRadius: '8px',
                                        color: 'rgb(255,255,255)'
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
}
export default Dashboard;