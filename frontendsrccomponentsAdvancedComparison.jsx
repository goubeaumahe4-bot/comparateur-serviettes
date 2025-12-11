import React, { useEffect, useState } from 'react'
import Reviews from './Reviews'


export default function AdvancedComparison(){
const [products, setProducts] = useState([])
const [selected, setSelected] = useState([])
const [query, setQuery] = useState('')
const [loading, setLoading] = useState(false)


useEffect(()=>{ fetchProducts() }, [])


async function fetchProducts(q=''){
setLoading(true)
const url = '/api/products' + (q ? `?q=${encodeURIComponent(q)}` : '')
const res = await fetch(url)
const data = await res.json()
setProducts(data)
setLoading(false)
}


function toggle(id){ setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s,id]) }
const selectedProducts = products.filter(p => selected.includes(p.id))


return (
<div>
<div className="flex gap-4 mb-6">
<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher..." className="flex-1 px-4 py-3 rounded-2xl border" />
<button onClick={()=>fetchProducts(query)} className="px-6 py-3 bg-pink-600 text-white rounded-2xl">Rechercher</button>
</div>


{loading ? <div>Chargement…</div> : (
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
{products.map(p => (
<div key={p.id} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg overflow-hidden">
<img src={p.image} alt={p.name} className="w-full h-60 object-cover" />
<div className="p-6">
<div className="text-2xl font-bold text-pink-700">{p.brand}</div>
<div className="text-lg">{p.name}</div>
<div className="text-2xl font-extrabold mt-2">{p.price.toFixed(2)} €</div>
<div className="mt-3 flex gap-3 items-center">
<label className="inline-flex items-center gap-2"><input type="checkbox" checked={selected.includes(p.id)} onChange={()=>toggle(p.id)} /> Comparer</label>
<a className="ml-auto px-4 py-2 bg-pink-600 text-white rounded-xl" href={p.url} target="_blank" rel="noreferrer">Voir l'offre</a>
</div>
<div className="mt-4">
<Reviews productId={p.id} />
</div>
</div>
</div>
))}
</div>
)}


{selectedProducts.length > 0 && (
<div className="mt-8 bg-white rounded-xl p-4 shadow">
<h3 className="font-bold mb-3">Comparaison</h3>
<table className="w-full table-auto">
<thead>
<tr>
<th>Produit</th>
<th>Prix</th>
<th>Promo</th>
<th>Photo</th>
</tr>
</thead>
<tbody>
{selectedProducts.map(p=> (
<tr key={p.id} className="border-t">
<td className="p-3"><div className="font-semibold">{p.brand}</div><div className="text-sm">{p.name}</div></td>
<td className="p-3">{p.price.toFixed(2)} €</td>
<td className="p-3">{p.promo || '-'}</td>
<td className="p-3"><img src={p.image} alt="" className="h-16 object-cover rounded" /></td>
</tr>
))}
</tbody>
}