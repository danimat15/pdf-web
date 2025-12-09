from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pathlib import Path
import logging
from services.file_service import FileService

logger = logging.getLogger(__name__)
router = APIRouter()

@router.get("/download/{session_id}/{file_id}")
async def download_file(session_id: str, file_id: str):
    """Download a processed file"""
    try:
        file_path = FileService.get_file_path(file_id, session_id)
        
        if not file_path.exists():
            raise HTTPException(status_code=404, detail="File not found")
        
        return FileResponse(
            path=str(file_path),
            filename=file_path.name,
            media_type="application/octet-stream"
        )
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="File not found")
    except Exception as e:
        logger.error(f"Download error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
