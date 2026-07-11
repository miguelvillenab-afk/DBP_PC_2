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
  price: number,
  stock: number,
  imageUrl: string,
  availability: "DISPONIBLE" | "AGOTADO" | "PRÓXIMAMENTE"
}

export interface ProductNewRq{
  name: string,
  description: string,
  category: string,
  price: number,
  stock: number,
  imageUrl: string,
  availability: "DISPONIBLE" | "AGOTADO" | "PRÓXIMAMENTE"
}
