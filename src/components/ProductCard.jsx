
import React from "react";
import { currency } from "../utils/currency";


export default function ProductCard({ p, onOpen, onAddToCart }) {
	const fallback = "https://via.placeholder.com/300x200?text=No+Image";
	const [imgSrc, setImgSrc] = React.useState(p.image);
		const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
		let stockClass = "text-green-600";
		let stockText = `In Stock (${p.stock})`;
		if (p.stock < 5) {
			stockClass = "text-yellow-600";
			stockText = `Low Stock (${p.stock})`;
		} else if (p.stock === 0) {
			stockClass = "text-red-600";
			stockText = "Out of Stock";
		}
		return (
			<div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col">
				<img
					src={imgSrc}
					alt={p.title}
					className="w-full h-64 object-cover border-b"
					onError={() => setImgSrc(fallback)}
				/>
				<div className="p-5 flex flex-col flex-1">
					<h3 className="product-title text-lg font-semibold text-slate-800 mb-1 truncate">{p.title}</h3>
					<p className="product-category text-xs text-slate-500 mb-2">{p.category} • {p.subcategory}</p>
					<div className="flex items-center gap-2 mb-2">
						<span className="current-price text-xl font-bold text-slate-900">{currency(p.price)}</span>
						<span className="original-price line-through text-slate-400 text-sm">{currency(p.mrp)}</span>
						<span className="discount text-red-500 font-semibold text-xs">{discount}% off</span>
					</div>
					<div className="flex items-center gap-2 mb-2">
						<span className="flex text-yellow-400">
							{Array(Math.floor(p.rating)).fill(0).map((_, i) => (
								<svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><polygon points="9.9,1.1 7.6,6.6 1.6,7.6 6,11.9 4.9,17.9 9.9,14.9 14.9,17.9 13.8,11.9 18.2,7.6 12.2,6.6 "/></svg>
							))}
							{p.rating % 1 >= 0.5 && (
								<svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><defs><linearGradient id="half"><stop offset="50%" stopColor="#facc15"/><stop offset="50%" stopColor="#e5e7eb"/></linearGradient></defs><polygon fill="url(#half)" points="9.9,1.1 7.6,6.6 1.6,7.6 6,11.9 4.9,17.9 9.9,14.9 14.9,17.9 13.8,11.9 18.2,7.6 12.2,6.6 "/></svg>
							)}
						</span>
						<span className="rating-value font-semibold text-xs text-slate-700">{p.rating}</span>
					</div>
					<div className="flex flex-wrap gap-2 mb-2">
						{p.sizes.map((size) => (
							<span key={size} className="size bg-slate-100 rounded px-2 py-1 text-xs">{size}</span>
						))}
					</div>
					<p className={`stock text-xs mb-2 ${stockClass}`}>{stockText}</p>
								<div className="flex gap-2 mt-auto">
									<button
										onClick={() => onAddToCart(p.id)}
										className="add-to-cart flex-1 py-2 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-md font-semibold hover:from-blue-500 hover:to-indigo-600 transition"
									>
										Add to Cart
									</button>
									<button
										onClick={() => onOpen(p.id)}
										className="flex-1 py-2 bg-white border border-indigo-200 text-indigo-700 rounded-md font-semibold hover:bg-indigo-50 transition"
									>
										View Details
									</button>
								</div>
				</div>
			</div>
		);
}