// src/pages/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EnvelopeIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

export function Login() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(form);
    if (ok) { toast.success('¡Bienvenido!'); navigate('/'); }
    else toast.error(error || 'Credenciales incorrectas');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon"><UserIcon style={{ width: 28, height: 28 }} /></div>
          <h1>Iniciar sesión</h1>
          <p>Ingresa a tu cuenta</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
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
              <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="••••••••" className="form-input" />
            </div>
          </div>
          <button type="submit" disabled={isLoading} className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
            {isLoading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>
        <p className="auth-footer">¿No tienes cuenta? <Link to="/registro">Regístrate gratis</Link></p>
      </div>
    </div>
  );
}