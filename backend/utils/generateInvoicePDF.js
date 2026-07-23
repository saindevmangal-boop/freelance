const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Generates a PDF invoice on disk and returns the file path.
 * @param {Object} data - { invoice, user, client, project }
 */
const generateInvoicePDF = (data) => {
  const { invoice, user, client, project } = data;

  const dir = path.join(__dirname, '..', 'invoices');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, `${invoice.invoiceNumber}.pdf`);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  // Header
  doc.fontSize(20).text(user.businessName || user.name, { align: 'left' });
  doc.fontSize(10).fillColor('#555').text(user.email);
  doc.moveDown(1.5);

  doc.fillColor('#000').fontSize(18).text('INVOICE', { align: 'right' });
  doc.fontSize(10).fillColor('#555').text(`Invoice #: ${invoice.invoiceNumber}`, { align: 'right' });
  doc.text(`Issue Date: ${new Date(invoice.issueDate).toLocaleDateString()}`, { align: 'right' });
  if (invoice.dueDate) {
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, { align: 'right' });
  }
  doc.moveDown(1);

  // Bill To
  doc.fillColor('#000').fontSize(12).text('Bill To:');
  doc.fontSize(10).fillColor('#333').text(client.name);
  if (client.company) doc.text(client.company);
  if (client.email) doc.text(client.email);
  if (client.address) doc.text(client.address);
  doc.moveDown(1);

  doc.fontSize(11).fillColor('#000').text(`Project: ${project.name}`);
  doc.moveDown(1);

  // Table header
  const tableTop = doc.y;
  doc.fontSize(10).fillColor('#000');
  doc.text('Description', 50, tableTop, { width: 220 });
  doc.text('Hours', 280, tableTop, { width: 60, align: 'right' });
  doc.text('Rate', 350, tableTop, { width: 80, align: 'right' });
  doc.text('Amount', 440, tableTop, { width: 90, align: 'right' });
  doc.moveTo(50, tableTop + 15).lineTo(530, tableTop + 15).stroke();

  let y = tableTop + 22;
  invoice.items.forEach((item) => {
    doc.fontSize(10).fillColor('#333');
    doc.text(item.description || 'Work performed', 50, y, { width: 220 });
    doc.text(item.hours.toFixed(2), 280, y, { width: 60, align: 'right' });
    doc.text(`$${item.rate.toFixed(2)}`, 350, y, { width: 80, align: 'right' });
    doc.text(`$${item.amount.toFixed(2)}`, 440, y, { width: 90, align: 'right' });
    y += 20;
  });

  doc.moveTo(50, y + 5).lineTo(530, y + 5).stroke();
  y += 15;

  doc.fontSize(11).fillColor('#000').text('Subtotal:', 350, y, { width: 80, align: 'right' });
  doc.text(`$${invoice.subtotal.toFixed(2)}`, 440, y, { width: 90, align: 'right' });
  y += 20;

  doc.fontSize(13).text('Total Due:', 350, y, { width: 80, align: 'right' });
  doc.text(`$${invoice.total.toFixed(2)}`, 440, y, { width: 90, align: 'right' });

  doc.moveDown(4);
  doc.fontSize(9).fillColor('#888').text('Thank you for your business.', 50, doc.y, { align: 'center' });

  doc.end();
  return filePath;
};

module.exports = generateInvoicePDF;
