import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { newProduct } from '../api';

export default function ProductNew(){
  const [formData, setFormData] = useState({
    name: '',
    description:'',
    category: '',
    price: 0.00,
    stock:0,
    imageUrl: '',
    availability: "DISPONIBLE",
  });
  
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); 
    if (!formData.name || !formData.description) {
      setError('Por favor escriba el nombre y/o la descripción');
      return;
    }

    try {
      await newProduct(formData);
      navigate('/dashboard');
      
    } catch (err: any) {
        setError('Ocuurrio un error')
  };

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">CRear PRODUCTO</h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripcion</label>
            <input type="text" name="description" value={formData.description} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Url de la Imagen</label>
            <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none"
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
}