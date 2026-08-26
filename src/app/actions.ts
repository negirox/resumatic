// @ts-nocheck
'use server';

import htmlToDocx from 'html-to-docx';

export async function generateDocx(htmlContent: string) {
  if (!htmlContent) {
    throw new Error('HTML content is missing.');
  }

  try {
    const fileBuffer = await htmlToDocx(htmlContent, undefined, {
      table: { row: { cantSplit: true } },
      footer: false,
      header: false,
      font: 'Arial',
      fontSize: 22, // half-points -> 11pt, matches the on-screen preview's base size
      margins: { top: 360, right: 360, bottom: 360, left: 360 }, // 0.25in — templates already carry their own padding
      pageSize: { width: 12240, height: 15840 }, // US Letter, in twips
    });
    return fileBuffer.toString('base64');
  } catch (error) {
    console.error('Error generating DOCX:', error);
    throw new Error('Failed to generate DOCX file.');
  }
}
