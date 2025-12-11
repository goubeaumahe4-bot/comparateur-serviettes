/ NOTE: stockage en mémoire (non persistant) — pour production remplace par DB (Upstash Redis, Supabase...)
let reviews = [];


module.exports = (req, res) => {
if (req.method === 'GET') {
const { productId } = req.query;
if (!productId) return res.status(400).json({ error: 'productId required' });
return res.status(200).json(reviews.filter(r => r.productId === productId));
}


if (req.method === 'POST') {
const { productId, author, rating, comment } = req.body;
if (!productId || !rating) return res.status(400).json({ error: 'productId and rating required' });
const r = { id: reviews.length + 1, productId, author: author || 'Anonyme', rating, comment, createdAt: new Date().toISOString() };
reviews.unshift(r);
return res.status(201).json({ ok: true, review: r });
}


res.setHeader('Allow', 'GET,POST');
res.status(405).end('Method Not Allowed');
};