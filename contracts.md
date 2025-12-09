# API Contracts & Implementation Plan

## Overview
GalaxyPDF - Full-stack PDF processing application with 22 PDF tools

## Mock Data Location
- `/app/frontend/src/mockData.js` - Contains 22 PDF tools with metadata
- Currently all PDF operations are mocked in frontend

## Backend Implementation Plan

### 1. File Upload & Storage
- **Endpoint**: `POST /api/upload`
- **Request**: multipart/form-data with PDF file(s)
- **Response**: `{ file_id, filename, size, upload_date }`
- **Storage**: Temporary storage in `/tmp/uploads/{user_session}/`
- **Cleanup**: Auto-delete after 1 hour

### 2. PDF Tools Endpoints

#### A. Merge PDF
- **Endpoint**: `POST /api/tools/merge`
- **Request**: `{ file_ids: [string], order: [number] }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: PyPDF2

#### B. Split PDF
- **Endpoint**: `POST /api/tools/split`
- **Request**: `{ file_id: string, pages: [1,3,5] or "all" }`
- **Response**: `{ result_files: [{ file_id, page_range }] }`
- **Library**: PyPDF2

#### C. Compress PDF
- **Endpoint**: `POST /api/tools/compress`
- **Request**: `{ file_id: string, quality: "low" | "medium" | "high" }`
- **Response**: `{ result_file_id, original_size, compressed_size, savings_percent }`
- **Library**: PyPDF2 + Pillow

#### D. PDF to Word/Excel/PowerPoint
- **Endpoint**: `POST /api/tools/convert/pdf-to-{format}`
- **Request**: `{ file_id: string, format: "docx" | "xlsx" | "pptx" }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: pdf2docx, pdfplumber

#### E. Word/Excel/PowerPoint to PDF
- **Endpoint**: `POST /api/tools/convert/{format}-to-pdf`
- **Request**: `{ file_id: string }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: python-docx, openpyxl, reportlab

#### F. PDF to JPG
- **Endpoint**: `POST /api/tools/convert/pdf-to-jpg`
- **Request**: `{ file_id: string, pages: "all" | [1,2,3], dpi: 300 }`
- **Response**: `{ result_files: [{ file_id, page_number, download_url }] }`
- **Library**: pdf2image, Pillow

#### G. JPG to PDF
- **Endpoint**: `POST /api/tools/convert/jpg-to-pdf`
- **Request**: `{ file_ids: [string], orientation: "portrait" | "landscape" }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: Pillow, reportlab

#### H. Rotate PDF
- **Endpoint**: `POST /api/tools/rotate`
- **Request**: `{ file_id: string, pages: [1,2,3], angle: 90 | 180 | 270 }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: PyPDF2

#### I. Watermark PDF
- **Endpoint**: `POST /api/tools/watermark`
- **Request**: `{ file_id: string, text: string, position: "center" | "corner", opacity: 0.5 }`
- **Response**: `{ result_file_id, download_url }`
- **Library**: PyPDF2, reportlab

#### J. Protect/Unlock PDF
- **Endpoint**: `POST /api/tools/protect` or `POST /api/tools/unlock`
- **Request**: `{ file_id: string, password: string }`
- **Response**: `{ result_file_id, download_url, status }`
- **Library**: PyPDF2

### 3. Download Endpoint
- **Endpoint**: `GET /api/download/{file_id}`
- **Response**: File stream with appropriate headers
- **Cleanup**: Delete file after download or 1 hour

### 4. User Authentication (Mock for now)
- **Endpoint**: `POST /api/auth/signup`
- **Request**: `{ name, email, password }`
- **Response**: `{ user_id, token }`

- **Endpoint**: `POST /api/auth/signin`
- **Request**: `{ email, password }`
- **Response**: `{ user_id, token }`

### 5. Database Schema (MongoDB)

#### Users Collection
```
{
  _id: ObjectId,
  name: string,
  email: string,
  password_hash: string,
  created_at: datetime,
  updated_at: datetime
}
```

#### Files Collection
```
{
  _id: ObjectId,
  user_id: string (optional for guests),
  session_id: string,
  original_filename: string,
  stored_filename: string,
  file_path: string,
  file_size: number,
  file_type: string,
  tool_used: string,
  created_at: datetime,
  expires_at: datetime
}
```

## Frontend Integration

### Remove Mock Data
- Remove mock processing from `ToolPage.jsx`
- Replace with actual API calls to backend

### API Service Layer
Create `/app/frontend/src/services/api.js`:
- uploadFile()
- mergePDF()
- splitPDF()
- compressPDF()
- convertPDF()
- downloadFile()

### Update Components
1. **ToolPage.jsx**: 
   - Connect file upload to `POST /api/upload`
   - Connect process button to respective tool endpoint
   - Handle progress/loading states
   - Connect download to `GET /api/download/{file_id}`

2. **SignIn/SignUp**: 
   - Connect to auth endpoints (mock for MVP)

## Python Libraries Required
```
PyPDF2==3.0.1
pdf2image==1.16.3
Pillow==10.1.0
pdf2docx==0.5.6
pdfplumber==0.10.3
python-docx==1.1.0
openpyxl==3.1.2
reportlab==4.0.7
```

## Implementation Priority
1. ✅ File upload & storage system
2. ✅ Merge PDF (most common)
3. ✅ Split PDF
4. ✅ Compress PDF
5. ✅ PDF to JPG
6. ✅ JPG to PDF
7. ✅ Rotate PDF
8. ✅ Basic conversion (PDF to Word)
9. ⏸️ Advanced conversions (deferred)
10. ⏸️ Watermark, Protect, etc. (deferred)

## Security Considerations
- File size limits (10MB per file)
- Rate limiting per session
- Virus scanning (future)
- Secure file cleanup
- Input validation for all parameters
