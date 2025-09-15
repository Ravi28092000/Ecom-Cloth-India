const products = [
  {
    id: "p1",
    title: "Handwoven Cotton Kurta",
    category: "Indian",
    subcategory: "Ethnic",
    price: 899,
    mrp: 1299,
    sizes: ["S", "M", "L", "XL"],
    rating: 4.4,
    stock: 12,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=1000&fit=crop",
    description: "Lightweight handwoven cotton kurta — perfect for casual and festive wear.",
  },
  {
    id: "p2",
    title: "Denim Jacket",
    category: "Western",
    subcategory: "Jackets",
    price: 2199,
    mrp: 2999,
    sizes: ["M", "L", "XL"],
    rating: 4.6,
    stock: 25,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&h=1000&fit=crop",
    description: "Classic denim jacket with a modern slim-fit cut.",
  },
  {
    id: "p3",
    title: "Silk Saree",
    category: "Indian",
    subcategory: "Saree",
    price: 3499,
    mrp: 4999,
    sizes: ["Free"],
    rating: 4.8,
    stock: 7,
    image: "https://images.unsplash.com/photo-1581257954577-6d1c0d7e29e3?w=800&h=1000&fit=crop",
    description: "Banarasi silk saree with intricate zari border.",
  },
  {
    id: "p4",
    title: "Graphic T-Shirt",
    category: "Western",
    subcategory: "Tops",
    price: 699,
    mrp: 999,
    sizes: ["S", "M", "L"],
    rating: 4.2,
    stock: 40,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop",
    description: "Casual cotton T-shirt with bold graphic print.",
  },
  // --- 50 more demo products ---
  ...Array.from({ length: 50 }, (_, i) => ({
    id: `p${i + 5}`,
    title: [
      "Cotton Kurta", "Denim Jeans", "Printed Saree", "Formal Shirt", "Casual Dress", "Sports Shorts", "Woolen Sweater", "Leather Jacket", "Chiffon Dupatta", "Linen Pants",
      "Silk Kurti", "Cargo Trousers", "Crop Top", "Maxi Dress", "Polo T-Shirt", "Hooded Sweatshirt", "Bomber Jacket", "Pleated Skirt", "Anarkali Suit", "Track Pants",
      "Blazer", "Dungarees", "Peplum Top", "Wrap Dress", "Kurta Pajama", "Sherwani", "Patiala Salwar", "Denim Skirt", "Tank Top", "Jumpsuit",
      "Tunic", "Leggings", "Cardigan", "Puffer Jacket", "Cape", "Poncho", "Tuxedo", "Dhoti", "Palazzo Pants", "Culottes",
      "Sweatpants", "Henley Shirt", "Ripped Jeans", "Turtle Neck", "Bomber Vest", "Peacoat", "Trench Coat", "Pencil Skirt", "Slip Dress", "Graphic Hoodie"
    ][i % 50],
    category: i % 2 === 0 ? "Indian" : "Western",
    subcategory: ["Ethnic", "Jackets", "Saree", "Tops", "Pants", "Dress", "Sweater", "Jacket", "Dupatta", "Kurti"][i % 10],
    price: 500 + (i * 37) % 4000,
    mrp: 700 + (i * 41) % 5000,
    sizes: ["S", "M", "L", "XL", "Free"].slice(0, (i % 5) + 1),
    rating: (4 + (i % 10) * 0.1).toFixed(1),
    stock: 5 + (i * 3) % 50,
    // Set of real fashion image URLs
    image: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=1000&fit=crop", // Indian wear
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&h=1000&fit=crop", // Denim jacket
      "https://images.unsplash.com/photo-1581257954577-6d1c0d7e29e3?w=800&h=1000&fit=crop", // Saree
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop", // T-shirt
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=1000&fit=crop", // Dress
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&h=1000&fit=crop", // Jeans
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop", // Sweater
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop", // Leather jacket
      "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=800&h=1000&fit=crop", // Kurti
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800&h=1000&fit=crop", // Blazer
      "https://images.unsplash.com/photo-1582142306909-195724d3a58c?w=800&h=1000&fit=crop", // Hoodie
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=1000&fit=crop", // Formal shirt
      "https://images.unsplash.com/photo-1588175996413-f5e7a854fd26?w=800&h=1000&fit=crop", // Traditional wear
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=1000&fit=crop", // Skirt
      "https://images.unsplash.com/photo-1582744301562-9b9c5a3f7c4c?w=800&h=1000&fit=crop", // Ethnic wear
      "https://images.unsplash.com/photo-1582744301562-9b9c5a3f7c4c?w=800&h=1000&fit=crop", // Western wear
      "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=1000&fit=crop", // Women's top
      "https://images.unsplash.com/photo-1582142306909-195724d3a58c?w=800&h=1000&fit=crop", // Men's casual
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800&h=1000&fit=crop", // Formal wear
      "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=800&h=1000&fit=crop", // Women's ethnic
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop", // Outerwear
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop", // Winter wear
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&h=1000&fit=crop", // Bottoms
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=1000&fit=crop"  // Dresses
    ][i % 24],
    description: `Demo product ${(i + 5)} for Ecom Cloth India.`
  })),
];

export function fetchProducts({ delay = 500 } = {}) {
  return new Promise((res) => setTimeout(() => res(products.slice()), delay));
}

export function fetchProductById(id, { delay = 350 } = {}) {
  return new Promise((res, rej) =>
    setTimeout(() => {
      const p = products.find((x) => x.id === id);
      if (p) res({ ...p });
      else rej(new Error("Product not found"));
    }, delay)
  );
}