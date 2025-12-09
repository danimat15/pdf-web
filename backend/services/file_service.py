import os
import uuid
import shutil
from pathlib import Path
from datetime import datetime, timedelta
from fastapi import UploadFile
import logging

logger = logging.getLogger(__name__)

UPLOAD_DIR = Path("/tmp/galaxypdf_uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

class FileService:
    @staticmethod
    def save_upload_file(file: UploadFile, session_id: str) -> dict:
        """Save uploaded file to temporary storage"""
        try:
            # Create session directory
            session_dir = UPLOAD_DIR / session_id
            session_dir.mkdir(exist_ok=True)
            
            # Generate unique filename
            file_id = str(uuid.uuid4())
            file_extension = Path(file.filename).suffix
            stored_filename = f"{file_id}{file_extension}"
            file_path = session_dir / stored_filename
            
            # Save file
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
            
            file_size = os.path.getsize(file_path)
            
            return {
                "file_id": file_id,
                "original_filename": file.filename,
                "stored_filename": stored_filename,
                "file_path": str(file_path),
                "file_size": file_size,
                "session_id": session_id,
                "created_at": datetime.utcnow().isoformat()
            }
        except Exception as e:
            logger.error(f"Error saving file: {e}")
            raise
    
    @staticmethod
    def get_file_path(file_id: str, session_id: str) -> Path:
        """Get file path from file_id and session_id"""
        session_dir = UPLOAD_DIR / session_id
        for file in session_dir.glob(f"{file_id}.*"):
            return file
        raise FileNotFoundError(f"File {file_id} not found")
    
    @staticmethod
    def cleanup_old_files():
        """Clean up files older than 1 hour"""
        try:
            cutoff_time = datetime.now() - timedelta(hours=1)
            for session_dir in UPLOAD_DIR.iterdir():
                if session_dir.is_dir():
                    dir_time = datetime.fromtimestamp(session_dir.stat().st_mtime)
                    if dir_time < cutoff_time:
                        shutil.rmtree(session_dir)
                        logger.info(f"Cleaned up old session: {session_dir.name}")
        except Exception as e:
            logger.error(f"Error cleaning up files: {e}")
