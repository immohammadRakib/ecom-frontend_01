export interface Product {
  id: string;
  name: string;
  categorySlug: string;
  description: string;
  price: number;
  stock: number;
  image: string;
}

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Handcrafted Leather Wallet",
    categorySlug: "handicrafts",
    description: "Premium quality 100% genuine distressed leather wallet, entirely hand-stitched with vintage finish.",
    price: 1850,
    stock: 35,
    image: "https://unsplash.com"
  },
  {
    id: "prod-2",
    name: "Traditional Jute Tote Bag",
    categorySlug: "handicrafts",
    description: "Eco-friendly, highly durable handcrafted jute bag featuring authentic traditional geometric patterns.",
    price: 1250,
    stock: 50,
    image: "https://unsplash.com"
  },
  {
    id: "prod-3",
    name: "Handpainted Clay Pottery Vase",
    categorySlug: "handicrafts",
    description: "Terracotta flower vase, wheel-thrown and meticulously hand-painted by rural master artisans.",
    price: 2400,
    stock: 20,
    image: "https://unsplash.com"
  }
];
