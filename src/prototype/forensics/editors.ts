// Software names found in document metadata. Constitution 9.4: an editor name is an observation, never proof of fraud.

export type ToolCategory = 'design' | 'pdf_editor' | 'office' | 'ai_generator' | 'pdf_tool';

const TOOLS: [ToolCategory, string, RegExp][] = [
  ['ai_generator', 'an AI image generator', /dall[\s·-]?e|midjourney|stable ?diffusion|adobe firefly|\bfirefly\b|chatgpt|openai|\bimagen\b|ideogram|gemini/i],
  ['design', 'Canva', /canva/i],
  ['design', 'Adobe Photoshop', /photoshop/i],
  ['design', 'Adobe Illustrator', /illustrator/i],
  ['design', 'Adobe Express', /adobe express/i],
  ['design', 'GIMP', /\bgimp\b/i],
  ['design', 'PicsArt', /picsart/i],
  ['design', 'Snapseed', /snapseed/i],
  ['design', 'Pixlr', /pixlr/i],
  ['design', 'Photopea', /photopea/i],
  ['design', 'Affinity', /affinity (?:photo|designer|publisher)/i],
  ['design', 'CorelDRAW', /corel ?draw/i],
  ['design', 'Inkscape', /inkscape/i],
  ['design', 'Fotor', /fotor/i],
  ['pdf_editor', 'iLovePDF', /ilovepdf/i],
  ['pdf_editor', 'Smallpdf', /smallpdf/i],
  ['pdf_editor', 'Sejda', /sejda/i],
  ['pdf_editor', 'PDFescape', /pdfescape/i],
  ['pdf_editor', 'PDF-XChange', /pdf-?xchange/i],
  ['pdf_editor', 'Foxit', /foxit/i],
  ['pdf_editor', 'Nitro', /nitro ?pdf|nitro pro/i],
  ['pdf_editor', 'pdfFiller', /pdffiller/i],
  ['pdf_editor', 'PDFelement', /pdfelement|wondershare/i],
  ['pdf_editor', 'Soda PDF', /soda ?pdf/i],
  ['pdf_editor', 'PDF Candy', /pdf ?candy/i],
  ['pdf_editor', 'DocFly', /docfly/i],
  ['pdf_editor', 'Sejda', /sejda/i],
  ['office', 'Microsoft Word', /microsoft.{0,3} ?word|ms word/i],
  ['office', 'LibreOffice', /libreoffice|openoffice/i],
  ['office', 'Google Docs', /google docs/i],
  ['office', 'WPS Office', /wps office|kingsoft/i],
  ['pdf_tool', 'Adobe Acrobat', /acrobat (?:pro|dc|standard)|adobe acrobat \d/i],
];

export interface ToolHit { category: ToolCategory; name: string; field: string; value: string; }

export function detectTools(fields: Record<string, string | undefined>): ToolHit[] {
  const hits: ToolHit[] = [];
  const seen = new Set<string>();
  for (const [field, value] of Object.entries(fields)) {
    if (!value) continue;
    for (const [category, name, re] of TOOLS) {
      if (re.test(value) && !seen.has(name)) { seen.add(name); hits.push({ category, name, field, value }); break; }
    }
  }
  return hits;
}
