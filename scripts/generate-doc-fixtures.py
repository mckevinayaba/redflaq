#!/usr/bin/env python3
"""Generate the RedFlaq Document Check evaluation set.

Every file here is SYNTHETIC. The bank and municipality names are used only so the
documents look like the real thing; none of these files came from those institutions.
Run:  python3 scripts/generate-doc-fixtures.py
Output: src/prototype/forensics/fixtures/*.{pdf,jpg,png} and manifest.json
"""
import io, json, os
from datetime import datetime, timezone, timedelta
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white, black
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
from PIL import Image, ImageDraw, ImageFont
from PIL.PngImagePlugin import PngInfo

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'prototype', 'forensics', 'fixtures')
os.makedirs(OUT, exist_ok=True)
SAST = timezone(timedelta(hours=2))
manifest = []

def pdfdate(dt):
    return dt.strftime("D:%Y%m%d%H%M%S+02'00'")

def pop_pdf(bank, colour, *, date='27 November 2026', amount='R6,500.00', ref='INV20491', status='Successful',
            extra_lines=(), payer='T. Mokoena', beneficiary='M. Dlamini', note='Paid via immediate payment'):
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A4, invariant=1)
    w, h = A4
    c.setFillColor(HexColor(colour)); c.rect(0, h - 90, w, 90, fill=1, stroke=0)
    c.setFillColor(white); c.setFont('Helvetica-Bold', 22); c.drawString(40, h - 55, bank)
    c.setFont('Helvetica', 11); c.drawString(40, h - 75, 'Payment Notification')
    c.setFillColor(black); c.setFont('Helvetica-Bold', 15); c.drawString(40, h - 130, 'Proof of payment')
    rows = [('Date', date), ('Payer', payer), ('Beneficiary', beneficiary), ('Bank', bank), ('Account', '****4821'),
            ('Amount', amount), ('Reference', ref), ('Status', status), ('Note', note)] + list(extra_lines)
    y = h - 170
    for k, v in rows:
        c.setFont('Helvetica', 10); c.setFillColor(HexColor('#555555')); c.drawString(40, y, k + ':')
        c.setFont('Helvetica-Bold', 11); c.setFillColor(black); c.drawString(170, y, v); y -= 24
    c.setFont('Helvetica', 8); c.setFillColor(HexColor('#777777'))
    c.drawString(40, 60, f'{bank} is an authorised financial services provider. This notification was generated electronically.')
    c.showPage(); c.save()
    return buf.getvalue()

def por_pdf(issuer, colour, *, date='2 November 2026', due='15 December 2026', title='Municipal Account Statement'):
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A4, invariant=1)
    w, h = A4
    c.setFillColor(HexColor(colour)); c.rect(0, h - 80, w, 80, fill=1, stroke=0)
    c.setFillColor(white); c.setFont('Helvetica-Bold', 18); c.drawString(40, h - 50, issuer)
    c.setFillColor(black); c.setFont('Helvetica-Bold', 14); c.drawString(40, h - 120, title)
    rows = [('Statement date', date), ('Account holder', 'Thabo Mokoena'), ('Residential address', '14 Jacaranda Street, Melville, Johannesburg, 2092'),
            ('Account number', '5521 0098 7741'), ('Rates and taxes', 'R1,240.00'), ('Water and sanitation', 'R612.40'), ('Electricity', 'R980.15'),
            ('Total due', 'R2,832.55'), ('Due date', due)]
    y = h - 160
    for k, v in rows:
        c.setFont('Helvetica', 10); c.drawString(40, y, k + ':'); c.setFont('Helvetica-Bold', 10); c.drawString(190, y, v); y -= 22
    c.showPage(); c.save()
    return buf.getvalue()

def lease_pdf():
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=A4, invariant=1); w, h = A4
    c.setFont('Helvetica-Bold', 16); c.drawString(40, h - 70, 'Residential Lease Agreement')
    lines = ['Entered into on 3 November 2026 between', 'Landlord: P. Naidoo  and  Tenant: Thabo Mokoena',
             'Residential address: Flat 6, 22 Rissik Street, Braamfontein, 2001', 'Monthly rental: R7,800.00 payable before the 1st of each month',
             'Lease period: 12 months from 1 December 2026', 'Signed at Johannesburg']
    y = h - 110
    for l in lines: c.setFont('Helvetica', 11); c.drawString(40, y, l); y -= 22
    c.showPage(); c.save(); return buf.getvalue()

def set_meta(pdf_bytes, producer, creator, created, modified=None):
    r = PdfReader(io.BytesIO(pdf_bytes)); wr = PdfWriter(clone_from=r)
    wr.add_metadata({'/Producer': producer, '/Creator': creator, '/CreationDate': pdfdate(created), '/ModDate': pdfdate(modified or created)})
    out = io.BytesIO(); wr.write(out); return out.getvalue()

def incremental_edit(pdf_bytes, producer, modified, replace=None):
    """Simulate someone opening the file in an editor and saving changes on top (incremental update)."""
    r = PdfReader(io.BytesIO(pdf_bytes)); wr = PdfWriter(r, incremental=True)
    if replace:
        page = wr.pages[0]; content = page.get_contents(); data = content.get_data()
        for a, b in replace: data = data.replace(a.encode(), b.encode())
        content.set_data(data); page.replace_contents(content)
    wr.add_metadata({'/Producer': producer, '/ModDate': pdfdate(modified)})
    out = io.BytesIO(); wr.write(out); return out.getvalue()

def save(name, data, truth, expected, note, category, inputs=None):
    with open(os.path.join(OUT, name), 'wb') as fh: fh.write(data)
    manifest.append({'file': name, 'truth': truth, 'expected': expected, 'category': category, 'note': note, 'input': inputs or {}})

T0 = datetime(2026, 11, 27, 10, 14, 3, tzinfo=SAST)
ITEXT = 'iText® 7.2.5 ©2000-2023 iText Group NV'
JASPER = 'JasperReports Library version 6.20.0'

# ---------- Proof of payment: genuine-style ----------
g1 = set_meta(pop_pdf('FNB', '#00a5a8'), ITEXT, 'FNB Online Banking', T0)
save('pop_genuine_fnb.pdf', g1, 'genuine', 'none_found', 'Clean, consistent, recent payment notification.', 'Proof of payment')
save('pop_genuine_capitec.pdf', set_meta(pop_pdf('Capitec', '#0a2240', ref='CPT884120', note='Immediate payment'), JASPER, 'Capitec Notifications', T0), 'genuine', 'none_found', 'Clean, different producer.', 'Proof of payment')
save('pop_genuine_standardbank_fee.pdf', set_meta(pop_pdf('Standard Bank', '#0033a1', extra_lines=[('Fee', 'R7.50')]), ITEXT, 'Standard Bank Online', T0), 'genuine', 'none_found', 'Includes a separate fee amount, which must not count as a mismatch.', 'Proof of payment')
save('pop_genuine_amount_entered.pdf', g1, 'genuine', 'none_found', 'User enters the correct amount (6500).', 'Proof of payment', {'expectedAmount': '6500'})

# ---------- Proof of payment: tampered ----------
save('pop_canva.pdf', set_meta(pop_pdf('Nedbank', '#006341'), 'Canva', 'Canva', T0), 'tampered', 'pause', 'Rebuilt in Canva. Editor alone gives Pause, never Stop.', 'Proof of payment')
save('pop_edited_ilovepdf.pdf', incremental_edit(g1, 'iLovePDF', T0 + timedelta(hours=5), replace=[('R6,500.00', 'R9,500.00')]), 'tampered', 'stop', 'Genuine file edited: amount changed and saved on top with iLovePDF.', 'Proof of payment')
save('pop_future_dated.pdf', set_meta(pop_pdf('Absa', '#af144b', date='2 December 2026'), ITEXT, 'Absa Online', T0), 'tampered', 'stop', 'Future-dated payment: has not been paid yet and can be cancelled.', 'Proof of payment')
save('pop_scheduled.pdf', set_meta(pop_pdf('FNB', '#00a5a8', status='Scheduled'), ITEXT, 'FNB Online Banking', T0), 'tampered', 'pause', 'Status says scheduled, so the money may never arrive.', 'Proof of payment')
save('pop_amount_mismatch.pdf', set_meta(pop_pdf('TymeBank', '#ffcb05', extra_lines=[('Amount paid', 'R650.00')]), ITEXT, 'TymeBank', T0), 'tampered', 'pause', 'Two different payment amounts on one document.', 'Proof of payment')
save('pop_word.pdf', set_meta(pop_pdf('Discovery Bank', '#004c97'), 'Microsoft® Word for Microsoft 365', 'Microsoft® Word for Microsoft 365', T0), 'tampered', 'pause', 'A bank confirmation typed up in Word.', 'Proof of payment')
save('pop_photoshop_pending.pdf', set_meta(pop_pdf('Capitec', '#0a2240', status='Pending'), 'Adobe Photoshop 25.0 (Windows)', 'Adobe Photoshop 25.0', T0), 'tampered', 'stop', 'Two warning signs together: Photoshop and pending.', 'Proof of payment')
save('pop_wrong_amount_entered.pdf', g1, 'tampered', 'pause', 'Document is clean but shows R6,500 while the buyer promised R8,000.', 'Proof of payment', {'expectedAmount': '8000'})

# JPEG renamed to .pdf
img = Image.new('RGB', (720, 1280), '#f4f4f4'); d = ImageDraw.Draw(img)
d.rectangle([0, 0, 720, 160], fill='#0a2240'); d.text((40, 60), 'Payment successful  R6 500.00', fill='white')
jb = io.BytesIO(); img.save(jb, 'JPEG', quality=88)
save('pop_renamed_image.pdf', jb.getvalue(), 'tampered', 'stop', 'A photo renamed to look like a PDF.', 'Proof of payment')

# Known limit: a forgery rebuilt from scratch with a believable producer and consistent details
save('pop_forgery_clean.pdf', set_meta(pop_pdf('FNB', '#00a5a8', amount='R12,000.00', ref='INV77310'), ITEXT, 'FNB Online Banking', T0), 'tampered', 'none_found', 'KNOWN LIMIT: forged from scratch with clean metadata. File checks cannot catch this; only the bank app can.', 'Known limits')
# Known limit: a genuine file that the customer annotated in Acrobat (innocent edit)
save('pop_genuine_annotated.pdf', incremental_edit(g1, 'Adobe Acrobat Pro (64-bit) 24.1', T0 + timedelta(hours=2)), 'genuine', 'pause', 'KNOWN LIMIT: genuine file innocently re-saved. We expect a Pause here; this counts as a false alarm.', 'Known limits')

# ---------- Proof of residence ----------
coj = set_meta(por_pdf('City of Johannesburg', '#1d4f91'), 'SAP NetWeaver 7.50', 'SAP', datetime(2026, 11, 2, 7, 0, tzinfo=SAST))
save('por_genuine_municipal.pdf', coj, 'genuine', 'none_found', 'Recent statement. The future due date must not be flagged.', 'Proof of residence')
save('por_genuine_lease_word.pdf', set_meta(lease_pdf(), 'Microsoft® Word for Microsoft 365', 'Microsoft® Word for Microsoft 365', datetime(2026, 11, 3, 9, 0, tzinfo=SAST)), 'genuine', 'none_found', 'Lease written in Word: normal for leases, must not be flagged.', 'Proof of residence')
save('por_stale.pdf', set_meta(por_pdf('City of Tshwane', '#00843d', date='14 March 2026', due='10 April 2026'), 'SAP NetWeaver 7.50', 'SAP', datetime(2026, 3, 14, 7, 0, tzinfo=SAST)), 'tampered', 'pause', 'Older than three months.', 'Proof of residence')
save('por_edited_canva.pdf', incremental_edit(coj, 'Canva', datetime(2026, 11, 20, 18, 0, tzinfo=SAST), replace=[('Thabo Mokoena', 'Sipho Ndlovu')]), 'tampered', 'stop', 'Name changed on a real statement and saved with Canva.', 'Proof of residence')

# ---------- Images and unreadable ----------
shot = Image.new('RGB', (720, 1280), 'white'); ImageDraw.Draw(shot).text((40, 80), 'Payment sent R2 300.00', fill='black')
pb = io.BytesIO(); shot.save(pb, 'PNG')
save('screenshot_clean.png', pb.getvalue(), 'unreadable', 'insufficient', 'Plain screenshot. We cannot read text in images yet.', 'Images and unreadable files')
ex = Image.Exif(); ex[0x0131] = 'Adobe Photoshop 25.0 (Windows)'; ex[0x0132] = '2026:11:27 11:02:10'
jb2 = io.BytesIO(); shot.save(jb2, 'JPEG', exif=ex.tobytes(), quality=90)
save('screenshot_photoshop.jpg', jb2.getvalue(), 'tampered', 'pause', 'Screenshot re-saved in Photoshop.', 'Images and unreadable files')
ex2 = Image.Exif(); ex2[0x010f] = 'samsung'; ex2[0x0110] = 'SM-A546E'; ex2[0x0132] = '2026:11:26 16:40:00'
jb3 = io.BytesIO(); shot.save(jb3, 'JPEG', exif=ex2.tobytes(), quality=90)
save('photo_phone.jpg', jb3.getvalue(), 'unreadable', 'insufficient', 'Phone photo of a document, no editing trace.', 'Images and unreadable files')
pi = PngInfo(); pi.add_itxt('XML:com.adobe.xmp', '<x:xmpmeta><rdf:Description Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"/></x:xmpmeta>')
pb2 = io.BytesIO(); shot.save(pb2, 'PNG', pnginfo=pi)
save('ai_generated.png', pb2.getvalue(), 'tampered', 'stop', 'Image labelled by its creator tool as AI generated.', 'Images and unreadable files')
# Scanned PDF: image only, no text layer
sb = io.BytesIO(); c = canvas.Canvas(sb, pagesize=A4, invariant=1); ib = io.BytesIO(); shot.save(ib, 'PNG'); ib.seek(0)
from reportlab.lib.utils import ImageReader
c.drawImage(ImageReader(ib), 40, 100, 400, 700); c.showPage(); c.save()
save('scanned_no_text.pdf', set_meta(sb.getvalue(), 'Canon iR-ADV C5535 PDF', 'Canon', T0), 'unreadable', 'insufficient', 'Scan with no text layer and no warning signs.', 'Images and unreadable files')
# Password protected
er = PdfReader(io.BytesIO(g1)); ew = PdfWriter(clone_from=er); ew.encrypt(user_password='1234', owner_password='owner', algorithm='AES-128')
eb = io.BytesIO(); ew.write(eb)
save('encrypted.pdf', eb.getvalue(), 'unreadable', 'insufficient', 'Password protected.', 'Images and unreadable files')

with open(os.path.join(OUT, 'manifest.json'), 'w') as fh: json.dump(manifest, fh, indent=2)
print(f'{len(manifest)} fixtures written to {os.path.relpath(OUT)}')
