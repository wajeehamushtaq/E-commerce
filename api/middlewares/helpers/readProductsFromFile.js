const fs = require('fs').promises;
const path = require('path');
const productsFilePath = path.join(__dirname, '../../data/products.json');


module.exports = async () => {
    try {
        const data = await fs.readFile(productsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading products file:', error);
        return [];
    }
};