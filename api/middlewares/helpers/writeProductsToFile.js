const fs = require('fs').promises;
const path = require('path');
const productsFilePath = path.join(__dirname, '../../data/products.json');


module.exports = async (products) => {
    try {
        await fs.writeFile(productsFilePath, JSON.stringify(products, null, 4), 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing products file:', error);
        return false;
    }
};
