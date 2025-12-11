const path = require('path');
const products = require('../data/products.json');


module.exports = (req, res) => {
const q = (req.query.q || '').toLowerCase();
if (q) {
const filtered = products.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(q));
return res.status(200).json(filtered);
}
res.status(200).json(products);
};