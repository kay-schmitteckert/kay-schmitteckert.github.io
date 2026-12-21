"""Create a public copy without the original private contact text. Requires pypdf."""
from pathlib import Path
import re
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ContentStream, DictionaryObject, NameObject, DecodedStreamObject

root = Path(__file__).resolve().parents[1]
source = root / 'Kay_Schmitteckert_CV.pdf'
reader = PdfReader(source)
writer = PdfWriter()
removed = 0
for index, source_page in enumerate(reader.pages):
    page = writer.add_page(source_page)
    stream = ContentStream(page.get_contents(), writer)
    public_operations = []
    skipping = False
    for operands, operator in stream.operations:
        if operator == b'BDC' and operands[0] == '/CV Contact' and operands[1].get('/MCID') == 2:
            skipping = True
            removed += 1
            continue
        if skipping:
            if operator == b'EMC':
                skipping = False
            continue
        public_operations.append((operands, operator))
    stream.operations = public_operations
    page.replace_contents(stream)
    page.pop(NameObject('/StructParents'), None)

assert removed == 1, 'Source layout changed; inspect contact content before publishing.'
page = writer.pages[0]
font = DictionaryObject({NameObject('/Type'): NameObject('/Font'), NameObject('/Subtype'): NameObject('/Type1'), NameObject('/BaseFont'): NameObject('/Helvetica')})
page['/Resources']['/Font'][NameObject('/PublicContactFont')] = writer._add_object(font)
overlay = DecodedStreamObject()
overlay.set_data(b'q 0.27843137 0.3372549 0.38823529 rg BT /PublicContactFont 9.5 Tf 49.8 686.8 Td (Karlsruhe, Germany) Tj ET Q')
combined = DecodedStreamObject()
combined.set_data(page.get_contents().get_data() + b'\n' + overlay.get_data())
page.replace_contents(combined)
writer.add_metadata({'/Title': 'Kay Schmitteckert - Public CV', '/Author': 'Kay Schmitteckert', '/Subject': 'Principal Software Architect - Applied AI & Agent Interoperability'})
output = root / 'public/cv/Kay_Schmitteckert_Public_CV.pdf'
output.parent.mkdir(parents=True, exist_ok=True)
writer.write(output)
public = PdfReader(output)
text = '\n'.join(page.extract_text() for page in public.pages)
assert len(public.pages) == 2
assert not re.search(r'(?:\+49|0049)\s*[\d(]', text), 'Private phone number remains.'
assert 'kay.schmitteckert@gmail.com' in text
assert 'Principal Software Architect' in text and 'M.Sc. Computer Science' in text
print('Public CV created and checked: two pages; private contact text removed.')
