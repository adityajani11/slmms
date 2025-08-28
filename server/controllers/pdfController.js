const Paper = require('../models/Paper');
const path = require('path');
const fs = require('fs-extra');
const puppeteer = require('puppeteer');

const generatePaperPdf = async (req, res, next) => {
  try {
    const { id } = req.params;
    const paper = await Paper.findById(id);
    if (!paper) return res.status(404).json({ message: 'Paper not found' });

    // Build a simple HTML for print - you can replace with templates
    // Ensure your Gujarati fonts are in /public/fonts and referenced below
    const htmlParts = [];
    htmlParts.push('<!doctype html><html><head><meta charset="utf-8">');
    htmlParts.push(`<style>
      @font-face { font-family: 'KSSGujarati'; src: url('file://${path.join(__dirname, '..', 'public', 'fonts', 'YourGujaratiFont.ttf')}') format('truetype'); }
      body { font-family: KSSGujarati, Arial, sans-serif; padding: 24px; }
      .question { margin-bottom: 12px; }
    </style>`);
    htmlParts.push('</head><body>');
    htmlParts.push(`<h1>${paper.title}</h1><p>Standard: ${paper.standard}</p><hr />`);
    paper.mcqsSnapshot.forEach((q, idx) => {
      htmlParts.push(`<div class="question"><b>Q${idx+1}.</b> ${q.questionHtml || ''}<br/>`);
      q.options.forEach((op, i) => {
        htmlParts.push(`<div>(${String.fromCharCode(65 + i)}) ${op.text || ''}</div>`);
      });
      htmlParts.push('</div>');
    });
    htmlParts.push('</body></html>');
    const html = htmlParts.join('');

    const browser = await puppeteer.launch({
      args: ['--no-sandbox','--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // ensure pdfs folder exists
    const pdfName = `paper-${paper._id.toString()}-${Date.now()}.pdf`;
    const pdfPath = path.join(__dirname, '..', 'uploads', 'pdfs', pdfName);
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true });
    await browser.close();

    // update paper.pdfUrl
    paper.pdfUrl = `/uploads/pdfs/${pdfName}`;
    await paper.save();

    res.json({ message: 'PDF generated', pdfUrl: paper.pdfUrl });
  } catch (err) { next(err); }
};

module.exports = { generatePaperPdf };
