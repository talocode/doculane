"""DocuLane services for Office document operations."""

from typing import Any, Dict, List


def read_excel(file_path: str) -> Dict[str, Any]:
    """Read an Excel file."""
    try:
        import openpyxl
        wb = openpyxl.load_workbook(file_path)
        sheets = []
        for name in wb.sheetnames:
            ws = wb[name]
            data = [list(row) for row in ws.values]
            headers = data[0] if data else None
            sheets.append({"name": name, "data": data, "headers": headers})
        return {"sheets": sheets}
    except ImportError:
        raise ImportError("openpyxl is required for Excel support: pip install openpyxl")


def write_excel(file_path: str, data: Dict[str, Any]) -> None:
    """Write an Excel file."""
    try:
        import openpyxl
        wb = openpyxl.Workbook()
        for sheet_data in data.get("sheets", []):
            ws = wb.create_sheet(title=sheet_data["name"])
            for row in sheet_data.get("data", []):
                ws.append(row)
        wb.save(file_path)
    except ImportError:
        raise ImportError("openpyxl is required for Excel support: pip install openpyxl")


def read_word(file_path: str) -> Dict[str, Any]:
    """Read a Word file."""
    try:
        from docx import Document
        doc = Document(file_path)
        paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
        return {
            "content": "\n".join(paragraphs),
            "paragraphs": paragraphs,
            "metadata": {"title": file_path.rsplit("/", 1)[-1]},
        }
    except ImportError:
        raise ImportError("python-docx is required for Word support: pip install python-docx")


def write_word(file_path: str, data: Dict[str, Any]) -> None:
    """Write a Word file."""
    try:
        from docx import Document
        doc = Document()
        for para in data.get("paragraphs", []):
            doc.add_paragraph(para)
        doc.save(file_path)
    except ImportError:
        raise ImportError("python-docx is required for Word support: pip install python-docx")


def read_powerpoint(file_path: str) -> Dict[str, Any]:
    """Read a PowerPoint file."""
    try:
        from pptx import Presentation
        prs = Presentation(file_path)
        slides = []
        for i, slide in enumerate(prs.slides):
            content = []
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    content.append(shape.text)
            slides.append({"index": i, "content": content})
        return {"slides": slides}
    except ImportError:
        raise ImportError("python-pptx is required for PowerPoint support: pip install python-pptx")


def write_powerpoint(file_path: str, data: Dict[str, Any]) -> None:
    """Write a PowerPoint file."""
    try:
        from pptx import Presentation
        prs = Presentation()
        for slide_data in data.get("slides", []):
            slide_layout = prs.slide_layouts[1]  # Title and Content
            slide = prs.slides.add_slide(slide_layout)
            if slide_data.get("title"):
                slide.shapes.title.text = slide_data["title"]
            body = slide.placeholders[1]
            body.text = "\n".join(slide_data.get("content", []))
        prs.save(file_path)
    except ImportError:
        raise ImportError("python-pptx is required for PowerPoint support: pip install python-pptx")
