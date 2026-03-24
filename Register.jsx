// src/pages/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EnvelopeIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

export function Register() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password_confirmation) { toast.error('Las contraseñas no coinciden'); return; }
    const ok = await register(form);
    if (ok) { toast.success('¡Cuenta creada!'); navigate('/'); }
    else toast.error(error || 'Error al registrarse');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon"><UserIcon style={{ width: 28, height: 28 }} /></div>
          <h1>Crear cuenta</h1>
          <p>Únete a nuestra tienda</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nombre</label>
            <div className="form-input-wrapper">
              <UserIcon style={{ width: 18, height: 18 }} />
              <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Tu nombre" className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Correo electrónico</label>
            <div className="form-input-wrapper">
              <EnvelopeIcon style={{ width: 18, height: 18 }} />
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="tu@correo.com" className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <div className="form-input-wrapper">
              <LockClosedIcon style={{ width: 18, height: 18 }} />
              <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Mínimo 8 caracteres" className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Confirmar contraseña</label>
            <div className="form-input-wrapper">
              <LockClosedIcon style={{ width: 18, height: 18 }} />
              <input type="password" name="password_confirmation" value={form.password_confirmation} onChange={handleChange} required placeholder="Repite tu contraseña" className="form-input" />
            </div>
          </div>
          <button type="submit" disabled={isLoading} className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
            {isLoading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>
        <p className="auth-footer">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </div>
    </div>
  );
}