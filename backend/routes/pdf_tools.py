from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from pathlib import Path
import uuid
import logging
from services.file_service import FileService
from services.pdf_service import PDFService

logger = logging.getLogger(__name__)
router = APIRouter()

UPLOAD_DIR = Path("/tmp/galaxypdf_uploads")

# Request Models
class MergeRequest(BaseModel):
    file_ids: List[str]
    session_id: str

class SplitRequest(BaseModel):
    file_id: str
    session_id: str
    pages: str = "all"  # "all" or "1,2,3"

class CompressRequest(BaseModel):
    file_id: str
    session_id: str
    quality: str = "medium"  # "low", "medium", "high"

class RotateRequest(BaseModel):
    file_id: str
    session_id: str
    angle: int = 90
    pages: str = "all"

class PDFToImageRequest(BaseModel):
    file_id: str
    session_id: str
    dpi: int = 300
    pages: str = "all"

class ImageToPDFRequest(BaseModel):
    file_ids: List[str]
    session_id: str

# Merge PDF
@router.post("/merge")
async def merge_pdf(request: MergeRequest):
    try:
        session_dir = UPLOAD_DIR / request.session_id
        
        # Get file paths
        file_paths = []
        for file_id in request.file_ids:
            file_path = FileService.get_file_path(file_id, request.session_id)
            file_paths.append(file_path)
        
        # Generate output filename
        output_filename = f"{uuid.uuid4()}_merged.pdf"
        output_path = session_dir / output_filename
        
        # Merge PDFs
        result = PDFService.merge_pdfs(file_paths, output_path)
        
        file_id = output_filename.split("_merged")[0]
        
        return {
            "success": True,
            "file_id": file_id,
            "filename": output_filename,
            "size": result["output_size"],
            "pages": result["pages_merged"]
        }
    except Exception as e:
        logger.error(f"Merge error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Split PDF
@router.post("/split")
async def split_pdf(request: SplitRequest):
    try:
        file_path = FileService.get_file_path(request.file_id, request.session_id)
        session_dir = UPLOAD_DIR / request.session_id
        
        # Split PDF
        result = PDFService.split_pdf(file_path, session_dir, request.pages)
        
        return {
            "success": True,
            "total_pages": result["total_pages"],
            "files": result["result_files"]
        }
    except Exception as e:
        logger.error(f"Split error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Compress PDF
@router.post("/compress")
async def compress_pdf(request: CompressRequest):
    try:
        file_path = FileService.get_file_path(request.file_id, request.session_id)
        session_dir = UPLOAD_DIR / request.session_id
        
        output_filename = f"{uuid.uuid4()}_compressed.pdf"
        output_path = session_dir / output_filename
        
        # Compress PDF
        result = PDFService.compress_pdf(file_path, output_path, request.quality)
        
        file_id = output_filename.split("_compressed")[0]
        
        return {
            "success": True,
            "file_id": file_id,
            "filename": output_filename,
            "original_size": result["original_size"],
            "compressed_size": result["compressed_size"],
            "savings_percent": result["savings_percent"]
        }
    except Exception as e:
        logger.error(f"Compress error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Rotate PDF
@router.post("/rotate")
async def rotate_pdf(request: RotateRequest):
    try:
        file_path = FileService.get_file_path(request.file_id, request.session_id)
        session_dir = UPLOAD_DIR / request.session_id
        
        output_filename = f"{uuid.uuid4()}_rotated.pdf"
        output_path = session_dir / output_filename
        
        # Rotate PDF
        result = PDFService.rotate_pdf(file_path, output_path, request.angle, request.pages)
        
        file_id = output_filename.split("_rotated")[0]
        
        return {
            "success": True,
            "file_id": file_id,
            "filename": output_filename,
            "pages_rotated": result["pages_rotated"],
            "angle": result["angle"]
        }
    except Exception as e:
        logger.error(f"Rotate error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# PDF to Images
@router.post("/pdf-to-images")
async def pdf_to_images(request: PDFToImageRequest):
    try:
        file_path = FileService.get_file_path(request.file_id, request.session_id)
        session_dir = UPLOAD_DIR / request.session_id
        
        # Convert PDF to images
        result = PDFService.pdf_to_images(file_path, session_dir, request.dpi, request.pages)
        
        return {
            "success": True,
            "total_images": result["total_images"],
            "files": result["result_files"]
        }
    except Exception as e:
        logger.error(f"PDF to images error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Images to PDF
@router.post("/images-to-pdf")
async def images_to_pdf(request: ImageToPDFRequest):
    try:
        session_dir = UPLOAD_DIR / request.session_id
        
        # Get image paths
        image_paths = []
        for file_id in request.file_ids:
            file_path = FileService.get_file_path(file_id, request.session_id)
            image_paths.append(file_path)
        
        output_filename = f"{uuid.uuid4()}_from_images.pdf"
        output_path = session_dir / output_filename
        
        # Convert images to PDF
        result = PDFService.images_to_pdf(image_paths, output_path)
        
        file_id = output_filename.split("_from_images")[0]
        
        return {
            "success": True,
            "file_id": file_id,
            "filename": output_filename,
            "images_converted": result["images_converted"],
            "size": result["output_size"]
        }
    except Exception as e:
        logger.error(f"Images to PDF error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
