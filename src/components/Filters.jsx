//import React from "react";


export default function Filters({ categories, activeCategory, onCategoryChange, sort, onSortChange }) {
return (
<div className="bg-white rounded-lg shadow p-4 space-y-4">
<h2 className="font-semibold text-slate-700">Categories</h2>
<div className="flex flex-col gap-2">
<button
className={`text-left ${activeCategory === "" ? "font-bold" : ""}`}
onClick={() => onCategoryChange("")}
>
All
</button>
{categories.map((c) => (
<button
key={c}
className={`text-left ${activeCategory === c ? "font-bold" : ""}`}
onClick={() => onCategoryChange(c)}
>
{c}
</button>
))}
</div>


<h2 className="font-semibold text-slate-700">Sort by</h2>
<select
value={sort}
onChange={(e) => onSortChange(e.target.value)}
className="border rounded-md px-2 py-1"
>
<option value="new">Newest</option>
<option value="low">Price: Low to High</option>
<option value="high">Price: High to Low</option>
<option value="rating">Top Rated</option>
</select>
</div>
);
}