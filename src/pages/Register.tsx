import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api'; 

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    email: '',
    password:''
  });
  
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); 
    if (!formData.username || !formData.password || !formData.fullName || !formData.email) {
      setError('Por favor, ingresa todos los campos');
      return;
    }

    try {
      const data = await registerUser(formData);
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
      
    } catch (err: any) {
      setError("Ocurrio un Error inesperado")
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Registrarse</h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de Usuario</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="text" name="email" value={formData.email} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200">
            Entrar
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          ¿Tienes cuenta? <Link to="/login" className="">Inicia Sección aquí</Link>
        </p>
      </div>
    </div>
  );
}