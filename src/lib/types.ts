export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  categoryId: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export type User = {
  name: string;
  cpf: string;
  senha: string;
  email: string;
  type: 'client' | 'admin';
};
