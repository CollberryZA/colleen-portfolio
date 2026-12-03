from pathlib import Path
from docx import Document


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parents[1] / "deliverables" / "Colleen_Thomas_Scrum_Master_Resume_2026.docx"
OUTPUT = ROOT / "source" / "downloads" / "Colleen-Thomas-Resume.docx"


def replace_in_paragraph(paragraph, old, new):
    if old not in paragraph.text:
        return
    for run in paragraph.runs:
        if old in run.text:
            run.text = run.text.replace(old, new)
            return
    combined = paragraph.text.replace(old, new)
    for run in paragraph.runs:
        run.text = ""
    if paragraph.runs:
        paragraph.runs[0].text = combined
    else:
        paragraph.add_run(combined)


def iter_paragraphs(container):
    for paragraph in container.paragraphs:
        yield paragraph
    for table in container.tables:
        for row in table.rows:
            for cell in row.cells:
                yield from iter_paragraphs(cell)


doc = Document(SOURCE)
for paragraph in iter_paragraphs(doc):
    replace_in_paragraph(paragraph, "colleen@digiberry.io", "colleen@digiberry.tech")
contact = doc.paragraphs[2]
contact.clear()
contact.add_run(
    "Cape Town, South Africa  |  +27 83 929 6777  |  "
    "colleen@digiberry.tech  |  linkedin.com/in/colleenpthomas  |  digiberry.io"
)
for section in doc.sections:
    for paragraph in iter_paragraphs(section.header):
        replace_in_paragraph(paragraph, "colleen@digiberry.io", "colleen@digiberry.tech")
    for paragraph in iter_paragraphs(section.footer):
        replace_in_paragraph(paragraph, "colleen@digiberry.io", "colleen@digiberry.tech")

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
doc.save(OUTPUT)
print(OUTPUT)
