export interface LoginRq{
  username: string,
  password : string
}

export interface RegisterRq{
  username: string,
  email: string,
  password: string,
  fullName: string
}

export interface AuthRes{
    token: string;
}

export interface Producto{
  id: 0,
  name: string,
  description: string,
  category: string,
  price: 0.1,
  stock: 0,
  imageUrl: string,
  availability: "DISPONIBLE"
}