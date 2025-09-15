import { currency } from "../utils/currency";


export default function CartDrawer({ open, onClose, cartItems }) {
const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);


return (
	<div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition ${open ? "translate-x-0" : "translate-x-full"}`}>
		<div className="p-4 flex justify-between items-center border-b">
			<h2 className="text-lg font-bold">Your Cart</h2>
			<button onClick={onClose}>✕</button>
		</div>
		<div className="p-4 space-y-3 overflow-y-auto" style={{ height: "calc(100% - 120px - 88px)" }}>
			{cartItems.length === 0 ? (
				<p className="text-slate-600">Your cart is empty</p>
			) : (
				cartItems.map((item) => (
					<div key={item.id} className="flex items-center gap-3 border-b pb-2">
						<img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded" />
						<div className="flex-1">
							<div className="font-semibold text-slate-800 text-sm">{item.title}</div>
							<div className="text-xs text-slate-500">Qty: {item.qty}</div>
						</div>
						<div className="font-bold text-slate-800 text-sm">{currency(item.price * item.qty)}</div>
					</div>
				))
			)}
		</div>
		<div className="p-4 border-t bg-white sticky bottom-0 z-10">
			<div className="flex justify-between font-semibold">
				<span>Total</span>
				<span>{currency(total)}</span>
			</div>
			<button className="mt-3 w-full bg-slate-900 text-white py-2 rounded-md">Checkout</button>
		</div>
	</div>
);
}