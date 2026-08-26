'use client';

// PDF page size in CSS px at 96 DPI — matches the #resume-content element (w-[816px], US Letter @ 96dpi).
const PAGE_WIDTH_PX = 816;
const PAGE_HEIGHT_PX = 1056;

/**
 * Opens the browser's native print dialog, scoped to #resume-content via the
 * @media print rules in globals.css. Unlike the html2canvas-based PDF export
 * below, "Save as PDF" through this path produces real, selectable,
 * ATS-parseable text instead of a flattened image.
 */
export function printResume() {
  window.print();
}

/**
 * Captures the resume preview and saves it as a (possibly multi-page) PDF.
 * The element is captured at its natural, un-clamped height so long resumes
 * are split across multiple Letter-sized pages instead of being cropped to one.
 */
export async function exportResumeAsPdf(elementId: string, fileName: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Could not find the resume preview to export.');
  }

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  });

  if (canvas.width === 0 || canvas.height === 0) {
    throw new Error('The resume preview rendered empty. Please try again.');
  }

  // Pixels-on-canvas that correspond to one Letter page's worth of content.
  const scaleFactor = canvas.width / PAGE_WIDTH_PX;
  const pageHeightOnCanvas = PAGE_HEIGHT_PX * scaleFactor;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'px',
    format: [PAGE_WIDTH_PX, PAGE_HEIGHT_PX],
  });

  let renderedHeight = 0;
  let pageIndex = 0;

  while (renderedHeight < canvas.height) {
    const sliceHeight = Math.min(pageHeightOnCanvas, canvas.height - renderedHeight);

    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = sliceHeight;
    const ctx = pageCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create a canvas context to paginate the PDF.');
    }
    ctx.drawImage(canvas, 0, renderedHeight, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);

    const imgData = pageCanvas.toDataURL('image/png');
    if (pageIndex > 0) {
      pdf.addPage([PAGE_WIDTH_PX, PAGE_HEIGHT_PX], 'portrait');
    }
    const imgHeightOnPage = sliceHeight / scaleFactor;
    pdf.addImage(imgData, 'PNG', 0, 0, PAGE_WIDTH_PX, imgHeightOnPage);

    renderedHeight += sliceHeight;
    pageIndex += 1;
  }

  pdf.save(fileName);
}

// Computed-style properties that carry visual meaning in a Word document and
// that html-to-docx can actually render. We deliberately skip layout
// properties like `display`/`flex*` — Word has no flexbox model, and past
// this list they'd just be dropped anyway.
const STYLE_PROPERTIES = [
  'color',
  'backgroundColor',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'fontStyle',
  'textAlign',
  'textDecorationLine',
  'lineHeight',
  'letterSpacing',
  'textTransform',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderBottomWidth',
  'borderBottomStyle',
  'borderBottomColor',
  'borderLeftWidth',
  'borderLeftStyle',
  'borderLeftColor',
  'borderRightWidth',
  'borderRightStyle',
  'borderRightColor',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'listStyleType',
] as const;

function camelToKebab(value: string): string {
  return value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function computedStyleToCssText(computed: CSSStyleDeclaration): string {
  const declarations: string[] = [];
  for (const prop of STYLE_PROPERTIES) {
    const value = computed[prop as keyof CSSStyleDeclaration] as string | undefined;
    if (!value) continue;
    declarations.push(`${camelToKebab(prop)}: ${value}`);
  }
  return declarations.join('; ');
}

/**
 * Clones a live DOM node, replacing Tailwind classes with the actual computed
 * inline styles the browser is rendering. html-to-docx only understands
 * inline CSS (it never sees our stylesheet), so without this step the
 * generated DOCX lost virtually all color, font, and spacing information.
 * Icons (inline SVGs) are dropped — Word cannot render arbitrary SVG.
 */
function cloneWithComputedStyles(node: Node): Node {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.cloneNode(false);
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return node.cloneNode(false);
  }

  const original = node as HTMLElement;
  const tagName = original.tagName.toLowerCase();

  if (tagName === 'svg') {
    return document.createTextNode('');
  }

  const clone = document.createElement(tagName);

  if (tagName === 'a') {
    const href = original.getAttribute('href');
    if (href) {
      clone.setAttribute('href', href.startsWith('//') ? `https:${href}` : href);
    }
  }

  const computed = window.getComputedStyle(original);
  const cssText = computedStyleToCssText(computed);
  if (cssText) {
    clone.setAttribute('style', cssText);
  }

  original.childNodes.forEach((child) => {
    clone.appendChild(cloneWithComputedStyles(child));
  });

  return clone;
}

/** Returns an HTML string of `elementId`'s content with computed styles inlined, ready to hand to the DOCX-generating server action. */
export function prepareResumeHtmlForDocx(elementId: string): string {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Could not find the resume preview to export.');
  }
  const cloned = cloneWithComputedStyles(element) as HTMLElement;
  return cloned.outerHTML;
}
