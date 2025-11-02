import React, { useState, useEffect } from 'react';
import '../styles/NewProjectModal.css';

function NewProjectModal({ isOpen, onClose, onProjectCreated }) {
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        estado: 'PLANIFICADO',
        progreso: 0,
        fechaInicio: '',
        fechaFin: '',
        prioridad: 'MEDIA',
        color: '#a855f7',
        usuarioId: 1
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [usuarios, setUsuarios] = useState([]);

    // Cargar usuarios al abrir el modal
    useEffect(() => {
        if (isOpen) {
            fetchUsuarios();
        }
    }, [isOpen]);

    const fetchUsuarios = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/usuarios');
            const data = await response.json();
            setUsuarios(data);
        } catch (err) {
            console.error('Error al cargar usuarios:', err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Preparar datos para enviar al backend
            const projectData = {
                nombre: formData.nombre,
                descripcion: formData.descripcion,
                estado: formData.estado,
                progreso: parseInt(formData.progreso),
                fechaInicio: formData.fechaInicio || null,
                fechaFin: formData.fechaFin || null,
                prioridad: formData.prioridad,
                color: formData.color,
                usuario: {
                    id: parseInt(formData.usuarioId)
                }
            };

            const response = await fetch('http://localhost:8080/api/proyectos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(projectData)
            });

            if (!response.ok) {
                throw new Error('Error al crear el proyecto');
            }

            const newProject = await response.json();

            // Notificar al componente padre que se creó un proyecto
            onProjectCreated(newProject);

            // Resetear formulario y cerrar modal
            resetForm();
            onClose();
        } catch (err) {
            console.error('Error:', err);
            setError('No se pudo crear el proyecto. Verifica los datos e intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            nombre: '',
            descripcion: '',
            estado: 'PLANIFICADO',
            progreso: 0,
            fechaInicio: '',
            fechaFin: '',
            prioridad: 'MEDIA',
            color: '#a855f7',
            usuarioId: 1
        });
        setError(null);
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Nuevo Proyecto</h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                {error && (
                    <div className="error-alert">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="project-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="nombre">Nombre del Proyecto *</label>
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                placeholder="Ej: Desarrollo de nueva aplicación"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="descripcion">Descripción</label>
                            <textarea
                                id="descripcion"
                                name="descripcion"
                                value={formData.descripcion}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Describe el proyecto..."
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="estado">Estado</label>
                            <select
                                id="estado"
                                name="estado"
                                value={formData.estado}
                                onChange={handleChange}
                            >
                                <option value="PLANIFICADO">Planificado</option>
                                <option value="EN_PROGRESO">En Progreso</option>
                                <option value="EN_ESPERA">En Espera</option>
                                <option value="COMPLETADO">Completado</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="prioridad">Prioridad</label>
                            <select
                                id="prioridad"
                                name="prioridad"
                                value={formData.prioridad}
                                onChange={handleChange}
                            >
                                <option value="BAJA">Baja</option>
                                <option value="MEDIA">Media</option>
                                <option value="ALTA">Alta</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="progreso">Progreso (%)</label>
                            <input
                                type="number"
                                id="progreso"
                                name="progreso"
                                value={formData.progreso}
                                onChange={handleChange}
                                min="0"
                                max="100"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="color">Color</label>
                            <input
                                type="color"
                                id="color"
                                name="color"
                                value={formData.color}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="fechaInicio">Fecha de Inicio</label>
                            <input
                                type="date"
                                id="fechaInicio"
                                name="fechaInicio"
                                value={formData.fechaInicio}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="fechaFin">Fecha de Fin</label>
                            <input
                                type="date"
                                id="fechaFin"
                                name="fechaFin"
                                value={formData.fechaFin}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="usuarioId">Asignar a Usuario</label>
                            <select
                                id="usuarioId"
                                name="usuarioId"
                                value={formData.usuarioId}
                                onChange={handleChange}
                                required
                            >
                                {usuarios.map(usuario => (
                                    <option key={usuario.id} value={usuario.id}>
                                        {usuario.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="btn-submit"
                            disabled={loading}
                        >
                            {loading ? 'Creando...' : 'Crear Proyecto'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default NewProjectModal;