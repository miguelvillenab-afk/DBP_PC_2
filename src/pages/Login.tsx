import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api'; 

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); 
    if (!formData.username || !formData.password) {
      setError('Por favor, todos los datos');
      return;
    }

    try {
      const data = await loginUser(formData);
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
      
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        setError('Correo o contraseña incorrectos.');
      } else {
        setError('Error al intentar iniciar sesión.');
      }
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>
        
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
          ¿No tienes cuenta? <Link to="/register" className="">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}