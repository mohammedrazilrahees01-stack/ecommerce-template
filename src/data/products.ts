export type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    images: string[];
    category: "electronics" | "accessories" | "home";
    rating: number;
    reviews: number;
    description: string;
};

export const products: Product[] = [
    {
        id: "1",
        name: "Wireless Bluetooth Headphones",
        price: 79,
        category: "electronics",
        rating: 4.5,
        reviews: 1248,
        image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71z3kpMAYsL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71N3-FFSDHL._AC_SL1500_.jpg",
        ],
        description:
            "High-quality wireless headphones with deep bass, clear sound, and long battery life for daily use.",
    },
    {
        id: "2",
        name: "Smart Fitness Watch",
        price: 129,
        category: "electronics",
        rating: 4.3,
        reviews: 856,
        image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61ZjlBOp+rL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71g9G9DnP+L._AC_SL1500_.jpg",
        ],
        description:
            "Track your fitness, heart rate, sleep, and workouts with this modern smart fitness watch.",
    },
    {
        id: "3",
        name: "Mechanical Gaming Keyboard",
        price: 99,
        category: "electronics",
        rating: 4.7,
        reviews: 2143,
        image: "https://m.media-amazon.com/images/I/71fRP7KY9EL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/71fRP7KY9EL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71yY0xX0kZL._AC_SL1500_.jpg",
        ],
        description:
            "High-performance mechanical keyboard with tactile keys, RGB lighting, and durable build.",
    },
    {
        id: "4",
        name: "Wireless Mouse",
        price: 39,
        category: "electronics",
        rating: 4.2,
        reviews: 692,
        image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg",
        ],
        description:
            "Ergonomic wireless mouse with smooth tracking, silent clicks, and long battery life.",
    },
    {
        id: "5",
        name: "Portable Bluetooth Speaker",
        price: 59,
        category: "electronics",
        rating: 4.6,
        reviews: 1330,
        image: "https://m.media-amazon.com/images/I/71nYF6zP3IL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/71nYF6zP3IL._AC_SL1500_.jpg",
        ],
        description:
            "Compact Bluetooth speaker delivering powerful sound with deep bass and clear vocals.",
    },
    {
        id: "6",
        name: "USB-C Fast Charger",
        price: 29,
        category: "accessories",
        rating: 4.4,
        reviews: 498,
        image: "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61l9ppRIiqL._AC_SL1500_.jpg",
        ],
        description:
            "Fast and efficient USB-C charger compatible with phones, tablets, and laptops.",
    },
    {
        id: "7",
        name: "Laptop Backpack",
        price: 49,
        category: "accessories",
        rating: 4.1,
        reviews: 321,
        image: "https://m.media-amazon.com/images/I/81c2q0Y0sDL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/81c2q0Y0sDL._AC_SL1500_.jpg",
        ],
        description:
            "Stylish and durable laptop backpack with multiple compartments for daily essentials.",
    },
    {
        id: "8",
        name: "Noise Cancelling Earbuds",
        price: 89,
        category: "electronics",
        rating: 4.8,
        reviews: 2874,
        image: "https://m.media-amazon.com/images/I/61vGQNUEsGL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61vGQNUEsGL._AC_SL1500_.jpg",
        ],
        description:
            "Premium earbuds with active noise cancellation and crystal-clear sound quality.",
    },
    {
        id: "9",
        name: "4K Action Camera",
        price: 149,
        category: "electronics",
        rating: 4.0,
        reviews: 189,
        image: "https://m.media-amazon.com/images/I/71x6Ywh6cEL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/71x6Ywh6cEL._AC_SL1500_.jpg",
        ],
        description:
            "Capture adventures in stunning 4K resolution with this compact action camera.",
    },
    {
        id: "10",
        name: "Smart Home Plug",
        price: 25,
        category: "home",
        rating: 4.3,
        reviews: 742,
        image: "https://m.media-amazon.com/images/I/61JtZs1oFHL._AC_SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61JtZs1oFHL._AC_SL1500_.jpg",
        ],
        description:
            "Control your appliances remotely with this smart home plug and mobile app support.",
    },
    {
        id: "11",
        name: "Minimal Desk Lamp",
        price: 89,
        category: "home",
        rating: 4.6,
        reviews: 412,
        image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
        images: [
            "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
        ],
        description:
            "Minimalist desk lamp with adjustable brightness, perfect for modern workspaces.",
    },
    {
        id: "12",
        name: "Leather Tech Organizer",
        price: 59,
        category: "accessories",
        rating: 4.7,
        reviews: 338,
        image: "https://images.unsplash.com/photo-1585386959984-a41552231692",
        images: [
            "https://images.unsplash.com/photo-1585386959984-a41552231692",
        ],
        description:
            "Premium leather organizer to keep cables, chargers, and gadgets neatly stored.",
    },
    {
        id: "13",
        name: "Studio Wireless Speaker",
        price: 199,
        category: "electronics",
        rating: 4.8,
        reviews: 1890,
        image: "https://images.unsplash.com/photo-1585386959984-77f7d64c0b7a",
        images: [
            "https://images.unsplash.com/photo-1585386959984-77f7d64c0b7a",
        ],
        description:
            "High-end wireless speaker delivering studio-quality sound with elegant design.",
    },
];
