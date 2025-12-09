import os
import uuid
from pathlib import Path
from PyPDF2 import PdfReader, PdfWriter, PdfMerger
from pdf2image import convert_from_path
from PIL import Image
import io
import logging

logger = logging.getLogger(__name__)

class PDFService:
    @staticmethod
    def merge_pdfs(file_paths: list, output_path: Path) -> dict:
        """Merge multiple PDF files"""
        try:
            merger = PdfMerger()
            
            for file_path in file_paths:
                merger.append(str(file_path))
            
            merger.write(str(output_path))
            merger.close()
            
            output_size = os.path.getsize(output_path)
            
            return {
                "success": True,
                "output_path": str(output_path),
                "output_size": output_size,
                "pages_merged": sum([len(PdfReader(str(fp)).pages) for fp in file_paths])
            }
        except Exception as e:
            logger.error(f"Error merging PDFs: {e}")
            raise
    
    @staticmethod
    def split_pdf(file_path: Path, output_dir: Path, pages: str = "all") -> dict:
        """Split PDF into separate files"""
        try:
            reader = PdfReader(str(file_path))
            total_pages = len(reader.pages)
            
            result_files = []
            
            if pages == "all":
                # Split each page into separate file
                for i in range(total_pages):
                    writer = PdfWriter()
                    writer.add_page(reader.pages[i])
                    
                    output_filename = f"{uuid.uuid4()}_page_{i+1}.pdf"
                    output_path = output_dir / output_filename
                    
                    with open(output_path, "wb") as output_file:
                        writer.write(output_file)
                    
                    result_files.append({
                        "file_id": output_filename.split("_page")[0],
                        "filename": output_filename,
                        "page_number": i + 1,
                        "path": str(output_path)
                    })
            else:
                # Split specific pages
                page_list = [int(p) - 1 for p in pages.split(",")]
                for page_num in page_list:
                    if 0 <= page_num < total_pages:
                        writer = PdfWriter()
                        writer.add_page(reader.pages[page_num])
                        
                        output_filename = f"{uuid.uuid4()}_page_{page_num+1}.pdf"
                        output_path = output_dir / output_filename
                        
                        with open(output_path, "wb") as output_file:
                            writer.write(output_file)
                        
                        result_files.append({
                            "file_id": output_filename.split("_page")[0],
                            "filename": output_filename,
                            "page_number": page_num + 1,
                            "path": str(output_path)
                        })
            
            return {
                "success": True,
                "total_pages": total_pages,
                "result_files": result_files
            }
        except Exception as e:
            logger.error(f"Error splitting PDF: {e}")
            raise
    
    @staticmethod
    def compress_pdf(file_path: Path, output_path: Path, quality: str = "medium") -> dict:
        """Compress PDF file"""
        try:
            reader = PdfReader(str(file_path))
            writer = PdfWriter()
            
            for page in reader.pages:
                # Compress images in the page
                if quality == "low":
                    page.compress_content_streams()
                writer.add_page(page)
            
            # Write compressed PDF
            with open(output_path, "wb") as output_file:
                writer.write(output_file)
            
            original_size = os.path.getsize(file_path)
            compressed_size = os.path.getsize(output_path)
            savings = ((original_size - compressed_size) / original_size) * 100
            
            return {
                "success": True,
                "original_size": original_size,
                "compressed_size": compressed_size,
                "savings_percent": round(savings, 2),
                "output_path": str(output_path)
            }
        except Exception as e:
            logger.error(f"Error compressing PDF: {e}")
            raise
    
    @staticmethod
    def rotate_pdf(file_path: Path, output_path: Path, angle: int = 90, pages: str = "all") -> dict:
        """Rotate PDF pages"""
        try:
            reader = PdfReader(str(file_path))
            writer = PdfWriter()
            total_pages = len(reader.pages)
            
            if pages == "all":
                page_list = list(range(total_pages))
            else:
                page_list = [int(p) - 1 for p in pages.split(",")]
            
            for i in range(total_pages):
                page = reader.pages[i]
                if i in page_list:
                    page.rotate(angle)
                writer.add_page(page)
            
            with open(output_path, "wb") as output_file:
                writer.write(output_file)
            
            return {
                "success": True,
                "pages_rotated": len(page_list),
                "angle": angle,
                "output_path": str(output_path)
            }
        except Exception as e:
            logger.error(f"Error rotating PDF: {e}")
            raise
    
    @staticmethod
    def pdf_to_images(file_path: Path, output_dir: Path, dpi: int = 300, pages: str = "all") -> dict:
        """Convert PDF pages to images"""
        try:
            # Convert PDF to images
            if pages == "all":
                images = convert_from_path(str(file_path), dpi=dpi)
            else:
                page_list = [int(p) for p in pages.split(",")]
                images = convert_from_path(str(file_path), dpi=dpi, first_page=min(page_list), last_page=max(page_list))
            
            result_files = []
            
            for i, image in enumerate(images):
                output_filename = f"{uuid.uuid4()}_page_{i+1}.jpg"
                output_path = output_dir / output_filename
                
                # Save as JPEG
                image.save(str(output_path), "JPEG", quality=85, optimize=True)
                
                result_files.append({
                    "file_id": output_filename.split("_page")[0],
                    "filename": output_filename,
                    "page_number": i + 1,
                    "path": str(output_path),
                    "size": os.path.getsize(output_path)
                })
            
            return {
                "success": True,
                "total_images": len(result_files),
                "result_files": result_files
            }
        except Exception as e:
            logger.error(f"Error converting PDF to images: {e}")
            raise
    
    @staticmethod
    def images_to_pdf(image_paths: list, output_path: Path) -> dict:
        """Convert images to PDF"""
        try:
            images = []
            
            for img_path in image_paths:
                img = Image.open(img_path)
                # Convert to RGB if necessary
                if img.mode != 'RGB':
                    img = img.convert('RGB')
                images.append(img)
            
            if images:
                # Save first image as PDF and append others
                images[0].save(
                    str(output_path),
                    "PDF",
                    resolution=100.0,
                    save_all=True,
                    append_images=images[1:] if len(images) > 1 else []
                )
            
            output_size = os.path.getsize(output_path)
            
            return {
                "success": True,
                "images_converted": len(images),
                "output_size": output_size,
                "output_path": str(output_path)
            }
        except Exception as e:
            logger.error(f"Error converting images to PDF: {e}")
            raise
