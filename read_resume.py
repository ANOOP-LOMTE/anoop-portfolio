import fitz
import sys

try:
    doc = fitz.open("C:/Users/ADMIN/Downloads/Anoop's Resume.pdf")
    text = ""
    for page in doc:
        text += page.get_text()
    print("RESUME_START")
    print(text)
    print("RESUME_END")
except Exception as e:
    print(f"Error: {e}")
