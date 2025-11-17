const autoCatch = require('./lib/auto-catch')
const path = require('path')
const Products = require('./products')


/**
 * Handle the root route
 * @param {object} req
 * @param {object} res
*/
function handleRoot(req, res) {
    res.sendFile(path.join(__dirname, '/index.html'));
  }

  /**
   * List all products
   * @param {object} req
   * @param {object} res
   */
  async function listProducts(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*')

    const { offset = 0, limit = 25, tag } = req.query    

    try {
      res.json(await Products.list({
      offset: Number(offset),
      limit: Number(limit),
      tag,
    }))
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async function getProduct (req, res, next) {
    // Add CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*')

    const { id } = req.params

    try {
      const product = await Products.get(id)
      if (!product) {
        return next()
      }

      return res.json(product)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async function createProduct (req, res) {
    console.log('request body:', req.body)
    res.json(req.body)
  }

  async function get (id) {
    const products = JSON.parse(await fs.readFile(productsFile))

    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        return products[i]
      }
    }

    return null;
  }

  async function deleteProduct(req, res) {
    const { id } = req.params;

    console.log(`Product with ID ${id} deleted.`);
    res.status(202).json({ message: `Product with ID ${id} deleted.` });
  }



  module.exports = autoCatch({
    handleRoot,
    listProducts,
    getProduct,
    createProduct,
    deleteProduct
  });