import React, { useState, useEffect } from 'react';
import '../styles/Projects.css';
import NewProjectModal from './NewProjectModal';

function Projects({ navigateTo, onLogout }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Cargar proyectos desde el backend
    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:8080/api/proyectos');

            if (!response.ok) {
                throw new Error('Error al cargar proyectos');
            }

            const data = await response.json();

            // Mapear datos del backend al formato del frontend
            const mappedProjects = data.map(proyecto => ({
                id: proyecto.id,
                name: proyecto.nombre,
                description: proyecto.descripcion || 'Sin descripción',
                status: mapEstado(proyecto.estado),
                priority: proyecto.prioridad || 'Media',
                progress: proyecto.progreso || 0,
                startDate: proyecto.fechaInicio || '',
                endDate: proyecto.fechaFin || '',
                team: [], // Por ahora vacío, luego podemos agregar esta funcionalidad
                detalle: proyecto.descripcion || 'Sin detalle adicional',
                lastModifiedBy: proyecto.usuario?.nombre || 'Usuario desconocido',
                color: proyecto.color || '#a855f7'
            }));

            setProjects(mappedProjects);
            setError(null);
        } catch (err) {
            console.error('Error fetching projects:', err);
            setError('No se pudieron cargar los proyectos. Verifica que el backend esté corriendo.');
        } finally {
            setLoading(false);
        }
    };

    // Mapear estados del backend a estados del frontend
    const mapEstado = (estado) => {
        const estadoMap = {
            'COMPLETADO': 'completed',
            'EN_PROGRESO': 'in-progress',
            'PLANIFICADO': 'planning',
            'EN_ESPERA': 'on-hold'
        };
        return estadoMap[estado] || 'planning';
    };

    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const getStatusColor = (status) => {
        switch(status) {
            case 'completed': return '#10b981';
            case 'in-progress': return '#a855f7';
            case 'planning': return '#3b82f6';
            case 'on-hold': return '#f59e0b';
            default: return '#6b7280';
        }
    };

    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'Alta': return '#ef4444';
            case 'ALTA': return '#ef4444';
            case 'Media': return '#f59e0b';
            case 'MEDIA': return '#f59e0b';
            case 'Baja': return '#10b981';
            case 'BAJA': return '#10b981';
            default: return '#6b7280';
        }
    };

    const getStatusText = (status) => {
        const statusTexts = {
            'completed': 'Completado',
            'in-progress': 'En Progreso',
            'planning': 'Planificado',
            'on-hold': 'En Espera'
        };
        return statusTexts[status] || status;
    };
    const handleProjectCreated = (newProject) => {
        // Recargar proyectos después de crear uno nuevo
        fetchProjects();
    };

    return (
        <div className="projects-page">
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
                    <div className="menu-item active" onClick={() => navigateTo('projects')}>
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
            <main className={`projects-main ${isSidebarOpen ? '' : 'expanded'}`}>
                <div className="projects-container">
                    {/* Header */}
                    <div className="projects-header">
                        <div className="header-left">
                            <h1>Proyectos</h1>
                            <p className="subtitle">
                                {loading ? 'Cargando...' : `${filteredProjects.length} proyectos encontrados`}
                            </p>
                        </div>
                        <button
                            className="btn-new-project"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <span className="plus-icon">+</span>
                            Nuevo proyecto
                        </button>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="error-message" style={{
                            padding: '1rem',
                            margin: '1rem 0',
                            backgroundColor: '#fee',
                            border: '1px solid #fcc',
                            borderRadius: '8px',
                            color: '#c00'
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Filters and Search */}
                    <div className="projects-controls">
                        <div className="search-box">
                            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <input
                                type="text"
                                placeholder="Buscar proyectos..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <div className="view-toggle">
                                <button
                                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                    onClick={() => setViewMode('grid')}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <rect x="3" y="3" width="7" height="7" rx="1"/>
                                        <rect x="14" y="3" width="7" height="7" rx="1"/>
                                        <rect x="3" y="14" width="7" height="7" rx="1"/>
                                        <rect x="14" y="14" width="7" height="7" rx="1"/>
                                    </svg>
                                </button>
                                <button
                                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                    onClick={() => setViewMode('list')}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="3" y1="6" x2="21" y2="6"/>
                                        <line x1="3" y1="12" x2="21" y2="12"/>
                                        <line x1="3" y1="18" x2="21" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="loading" style={{
                            textAlign: 'center',
                            padding: '3rem',
                            color: 'rgba(255,255,255,0.6)'
                        }}>
                            Cargando proyectos...
                        </div>
                    )}

                    {/* Projects Grid/List */}
                    {!loading && (
                        <div className={`projects-${viewMode}`}>
                            {filteredProjects.map(project => (
                                <div key={project.id} className="project-card">
                                    <div className="project-card-header">
                                        <div className="project-title-row">
                                            <h3>{project.name}</h3>
                                            <span
                                                className="priority-badge"
                                                style={{ backgroundColor: getPriorityColor(project.priority) }}
                                            >
                                                {project.priority}
                                            </span>
                                        </div>
                                        <p className="project-description">{project.description}</p>
                                    </div>

                                    <div className="project-card-body">
                                        <div className="project-stats">
                                            <div className="stat-item">
                                                <span className="stat-label">Progreso</span>
                                                <div className="progress-bar">
                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${project.progress}%`,
                                                            backgroundColor: getStatusColor(project.status)
                                                        }}
                                                    />
                                                </div>
                                                <span className="stat-value">{project.progress}%</span>
                                            </div>
                                        </div>

                                        {/* Cuadro de Detalle con Tooltip */}
                                        <div className="detail-section">
                                            <div className="detail-header">
                                                <span className="detail-label">📝 Detalle</span>
                                                <span className="detail-tooltip">
                                                    Última modificación hecha por {project.lastModifiedBy}
                                                </span>
                                            </div>
                                            <div className="detail-box">
                                                {project.detalle}
                                            </div>
                                        </div>

                                        <div className="project-meta">
                                            <div className="meta-item">
                                                <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                    <rect x="3" y="4" width="18" height="18" rx="2"/>
                                                    <line x1="16" y1="2" x2="16" y2="6"/>
                                                    <line x1="8" y1="2" x2="8" y2="6"/>
                                                    <line x1="3" y1="10" x2="21" y2="10"/>
                                                </svg>
                                                <span>{project.startDate || 'Sin fecha'} - {project.endDate || 'Sin fecha'}</span>
                                            </div>

                                            <div className="meta-item">
                                                <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                                    <circle cx="9" cy="7" r="4"/>
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                                </svg>
                                                <span>{project.team.length} miembros del equipo</span>
                                            </div>
                                        </div>

                                        <div className="project-status">
                                            <span
                                                className="status-badge"
                                                style={{ backgroundColor: getStatusColor(project.status) }}
                                            >
                                                {getStatusText(project.status)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="project-card-footer">
                                        <button className="btn-primary">Editar</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading && filteredProjects.length === 0 && (
                        <div className="no-results">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <h3>No se encontraron proyectos</h3>
                            <p>Intenta ajustar tu búsqueda o filtros</p>
                        </div>
                    )}
                </div>
            </main>
            <NewProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onProjectCreated={handleProjectCreated}/>
        </div>
    );
}

export default Projects;