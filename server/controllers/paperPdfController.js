const Paper = require('../models/Paper');
const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer');

exports.download_paper_pdf = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    if (!paper) return res.status(404).json({ message: 'Paper not found' });

    // Build simple HTML using snapshot (style it for print). Ensure fonts are available at /fonts in server or public.
    const html = buildPaperHtml(paper);

    const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${paper.title.replace(/\s+/g,'_')}.pdf"`,
      'Content-Length': pdfBuffer.length
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'PDF generation error' });
  }
};

function buildPaperHtml(paper) {
  // Make sure Gujarati font is served and available; adjust font-family name accordingly.
  const fontUrl = process.env.PUBLIC_FONTS_URL || 'http://localhost:3000/fonts/Nilkanth.ttf';
  const questions = paper.questionsSnapshot.map((q, idx) => `
    <div class="question">
      <div class="q-head">${idx+1}. ${escapeHtml(q.questionText)}</div>
      <ul>
        ${q.options.map((o,i) => `<li>${String.fromCharCode(65+i)}. ${escapeHtml(o.text)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  return `
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          @font-face {
            font-family: 'Nilkanth';
            src: url('${fontUrl}') format('truetype');
            font-display: swap;
          }
          body { font-family: 'Nilkanth', sans-serif; margin: 24px; }
          .q-head { margin: 8px 0; font-weight: bold; }
          ul { margin-left: 20px; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(paper.title)}</h1>
        <div>Total marks: ${paper.totalMarks}</div>
        <hr/>
        ${questions}
      </body>
    </html>
  `;
}

function escapeHtml(text='') {
  return String(text).replace(/[&<>"']/g, s => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s]));
}
