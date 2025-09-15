import React, { useEffect, useState } from "react";
import { fetchProductById } from "../api/fakeApi";
import { currency } from "../utils/currency";


export default function ProductModal({ id, onClose }) {
const [product, setProduct] = useState(null);


useEffect(() => {
fetchProductById(id).then(setProduct);
}, [id]);


if (!product) return null;


return (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
<div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
<button onClick={onClose} className="absolute top-2 right-2 text-slate-600">✕</button>
<img src={product.image} alt={product.title} className="w-full h-64 object-cover rounded" />
<h2 className="mt-4 text-xl font-bold text-slate-800">{product.title}</h2>
<p className="text-slate-600 text-sm mt-1">{product.description}</p>
<div className="mt-3 flex items-center gap-2">
<span className="text-lg font-bold">{currency(product.price)}</span>
<span className="line-through text-slate-400">{currency(product.mrp)}</span>
</div>
<div className="mt-2 text-yellow-500">★ {product.rating}</div>
</div>
</div>
);
}