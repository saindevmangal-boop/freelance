const express = require('express');
const router = express.Router();
const {
  generateInvoice,
  getInvoices,
  getInvoice,
  updateInvoiceStatus,
  downloadInvoicePDF,
} = require('../controllers/invoiceController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/generate', generateInvoice);
router.get('/', getInvoices);
router.get('/:id', getInvoice);
router.put('/:id/status', updateInvoiceStatus);
router.get('/:id/pdf', downloadInvoicePDF);

module.exports = router;
