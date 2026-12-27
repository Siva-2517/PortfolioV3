"""Check the bytes served by the portfolio. Requires Python and PyMuPDF."""

import re
import sys
from urllib.parse import unquote

import pymupdf


PUBLIC_EMAIL = "sivatechie17@gmail.com"
EMAIL = re.compile(r"[\w.+-]+@[\w.-]+\.\w+", re.IGNORECASE)
PHONE = re.compile(r"(?<!\w)(?:\+?\d{1,3}[ .-]*)?(?:\(?\d\)?[ .-]*){9}\d(?!\w)")


def check_resume(data):
    with pymupdf.open(stream=data, filetype="pdf") as doc:
        text = "\n".join(page.get_text() for page in doc)
        links = [unquote(link.get("uri", "")) for page in doc for link in page.get_links()]
        metadata = [v for k, v in doc.metadata.items() if v and k not in ("creationDate", "modDate")]
        content = "\n".join([text, *links, *metadata, doc.get_xml_metadata()])

        if PUBLIC_EMAIL not in EMAIL.findall(text):
            raise ValueError("Missing public job-contact email")
        if set(EMAIL.findall(content)) != {PUBLIC_EMAIL}:
            raise ValueError("Unapproved email in public PDF")
        if "mailto:" + PUBLIC_EMAIL not in links:
            raise ValueError("Missing public job-contact link")
        if any(uri != "mailto:" + PUBLIC_EMAIL and not uri.startswith("https://") for uri in links):
            raise ValueError("Unexpected PDF link or recipient")
        if PHONE.search(content) or re.search(r"\b(?:tel|sms):", content, re.IGNORECASE):
            raise ValueError("Phone contact in public PDF")
        if re.search(r"available\s+from\s+2027\b", content, re.IGNORECASE):
            raise ValueError("Outdated availability in public PDF")


if __name__ == "__main__":
    check_resume(sys.stdin.buffer.read())
