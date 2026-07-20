"""DocuLane client for programmatic use."""

import os
from typing import Any, Dict, List, Optional

from .services import read_excel, write_excel, read_word, write_word, read_powerpoint, write_powerpoint


class DocuLaneClient:
    """Client for DocuLane Office document operations."""

    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: Optional[str] = None,
    ):
        self.api_key = api_key or os.environ.get("TALOCODE_API_KEY")
        self.base_url = base_url or os.environ.get(
            "TALOCODE_BASE_URL", "https://api.talocode.site"
        )

    def read(self, file_path: str) -> Dict[str, Any]:
        """Read an Office document."""
        ext = file_path.rsplit(".", 1)[-1].lower()
        if ext in ("xlsx", "xls"):
            return read_excel(file_path)
        elif ext in ("docx", "doc"):
            return read_word(file_path)
        elif ext in ("pptx", "ppt"):
            return read_powerpoint(file_path)
        else:
            raise ValueError(f"Unsupported file type: {ext}")

    def write(self, file_path: str, data: Dict[str, Any]) -> None:
        """Write an Office document."""
        ext = file_path.rsplit(".", 1)[-1].lower()
        if ext in ("xlsx", "xls"):
            write_excel(file_path, data)
        elif ext in ("docx", "doc"):
            write_word(file_path, data)
        elif ext in ("pptx", "ppt"):
            write_powerpoint(file_path, data)
        else:
            raise ValueError(f"Unsupported file type: {ext}")

    def health(self) -> Dict[str, str]:
        """Check DocuLane health."""
        return {"status": "ok", "provider": "local"}

    def capabilities(self) -> Dict[str, Any]:
        """Get DocuLane capabilities."""
        return {
            "supported_types": ["word", "excel", "powerpoint"],
            "features": ["read", "write", "info", "convert"],
        }

    def pricing(self) -> List[Dict[str, Any]]:
        """Get DocuLane pricing."""
        return [
            {"feature": "read", "credits": 0},
            {"feature": "write", "credits": 0},
            {"feature": "info", "credits": 0},
        ]
