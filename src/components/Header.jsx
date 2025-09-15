//import React from "react";


export default function Header({ onOpenCart, cartCount, onSearch, searchValue }) {
return (
<header className="bg-white shadow-sm sticky top-0 z-30">
<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="text-2xl font-bold text-slate-800">BharatThreads</div>
<div className="text-sm text-slate-500">Clothes for every mood — Indian & Western</div>
</div>
<div className="flex-1 px-4">
<input
value={searchValue}
onChange={(e) => onSearch(e.target.value)}
placeholder="Search products, e.g. kurta, denim, saree..."
className="w-full border rounded-md px-3 py-2"
/>
</div>
<div className="flex items-center gap-3">
<button className="text-sm text-slate-600">Delivering across India</button>
<button onClick={onOpenCart} className="relative bg-slate-900 text-white px-3 py-2 rounded-md">
Cart
<span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
{cartCount}
</span>
</button>
</div>
</div>
</header>
);
}