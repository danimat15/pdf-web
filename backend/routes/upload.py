from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import List
import uuid
from services.file_service import FileService
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    session_id: str = Form(None)
):
    """Upload a file"""
    try:
        # Generate session_id if not provided
        if not session_id:
            session_id = str(uuid.uuid4())
        
        # Check file size (10MB limit)
        file.file.seek(0, 2)
        file_size = file.file.tell()
        file.file.seek(0)
        
        if file_size > 10 * 1024 * 1024:  # 10MB
            raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")
        
        # Save file
        result = FileService.save_upload_file(file, session_id)
        
        return {
            "success": True,
            "file_id": result["file_id"],
            "filename": result["original_filename"],
            "size": result["file_size"],
            "session_id": session_id
        }
    except Exception as e:
        logger.error(f"Upload error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/upload-multiple")
async def upload_multiple_files(
    files: List[UploadFile] = File(...),
    session_id: str = Form(None)
):
    """Upload multiple files"""
    try:
        if not session_id:
            session_id = str(uuid.uuid4())
        
        uploaded_files = []
        
        for file in files:
            # Check file size
            file.file.seek(0, 2)
            file_size = file.file.tell()
            file.file.seek(0)
            
            if file_size > 10 * 1024 * 1024:
                continue  # Skip large files
            
            result = FileService.save_upload_file(file, session_id)
            uploaded_files.append({
                "file_id": result["file_id"],
                "filename": result["original_filename"],
                "size": result["file_size"]
            })
        
        return {
            "success": True,
            "files": uploaded_files,
            "session_id": session_id
        }
    except Exception as e:
        logger.error(f"Multiple upload error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
