"""DocuLane - Office document CLI for agents."""

__version__ = "0.1.0"

from .client import DocuLaneClient
from .services import read_excel, write_excel, read_word, write_word, read_powerpoint, write_powerpoint

__all__ = [
    "DocuLaneClient",
    "read_excel",
    "write_excel",
    "read_word",
    "write_word",
    "read_powerpoint",
    "write_powerpoint",
]
