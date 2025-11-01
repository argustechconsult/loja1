import type { Product, Category, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const categories: Category[] = [
  { id: 'cat1', slug: 'vestidos', name: 'Vestidos' },
  { id: 'cat2', slug: 'blusas', name: 'Blusas' },
  { id: 'cat3', slug: 'calcas', name: 'Calças' },
  { id: 'cat4', slug: 'casacos', name: 'Casacos' },
  { id: 'cat5', slug: 'acessorios', name: 'Acessórios' },
];

export const products: Product[] = [
  {
    id: 'prod1',
    slug: 'vestido-verao-elegante-teal',
    name: 'Vestido Verão Elegante Teal',
    description: 'Um lindo vestido de verão na cor verde-água, perfeito para ocasiões formais ou um passeio sofisticado. Tecido leve e caimento impecável.',
    price: 299.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-1')?.imageUrl || ''],
    stock: 15,
    categoryId: 'cat1',
  },
  {
    id: 'prod2',
    slug: 'camisa-linho-branca-classica',
    name: 'Camisa Linho Branca Clássica',
    description: 'Camisa de linho branca, um item essencial no guarda-roupa. Versátil, pode ser usada em looks casuais e formais.',
    price: 189.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-2')?.imageUrl || ''],
    stock: 30,
    categoryId: 'cat2',
  },
  {
    id: 'prod3',
    slug: 'calca-jeans-cintura-alta',
    name: 'Calça Jeans Cintura Alta',
    description: 'Calça jeans de lavagem escura e cintura alta que modela o corpo. Perfeita para o dia a dia.',
    price: 249.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-3')?.imageUrl || ''],
    stock: 25,
    categoryId: 'cat3',
  },
  {
    id: 'prod4',
    slug: 'cardigan-cashmere-bege',
    name: 'Cardigan Cashmere Bege',
    description: 'Cardigan de cashmere na cor bege, extremamente macio e aconchegante. Ideal para compor looks de sobreposição.',
    price: 450.00,
    images: [PlaceHolderImages.find(p => p.id === 'product-4')?.imageUrl || ''],
    stock: 10,
    categoryId: 'cat4',
  },
  {
    id: 'prod5',
    slug: 'blazer-preto-alfaiataria',
    name: 'Blazer Preto Alfaiataria',
    description: 'Blazer preto com corte de alfaiataria, estruturado e elegante. Peça chave para um look profissional e moderno.',
    price: 399.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-5')?.imageUrl || ''],
    stock: 20,
    categoryId: 'cat4',
  },
  {
    id: 'prod6',
    slug: 'saia-longa-floral',
    name: 'Saia Longa Floral',
    description: 'Saia longa com estampa floral e tecido fluido. Leve e romântica, ideal para a primavera e o verão.',
    price: 199.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-6')?.imageUrl || ''],
    stock: 18,
    categoryId: 'cat1',
  },
  {
    id: 'prod7',
    slug: 'bolsa-couro-caramelo',
    name: 'Bolsa Couro Caramelo',
    description: 'Bolsa transversal de couro legítimo em tom caramelo. Prática e estilosa para todas as ocasiões.',
    price: 349.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-7')?.imageUrl || ''],
    stock: 22,
    categoryId: 'cat5',
  },
  {
    id: 'prod8',
    slug: 'blusa-listrada-manga-longa',
    name: 'Blusa Listrada Manga Longa',
    description: 'Blusa de manga longa com listras clássicas e gola canoa. Um ícone do estilo navy-chic.',
    price: 159.90,
    images: [PlaceHolderImages.find(p => p.id === 'product-8')?.imageUrl || ''],
    stock: 40,
    categoryId: 'cat2',
  },
];

export const featuredProducts = products.slice(0, 4);

export const users: User[] = [
  {
    name: 'Admin',
    cpf: '000.000.000-00',
    email: 'admin@email.com',
    senha: 'admin123',
    type: 'admin',
  },
  {
    name: 'Cliente',
    cpf: '000.000.000-00',
    email: 'cliente@email.com',
    senha: 'cliente123',
    type: 'client',
  },
];
