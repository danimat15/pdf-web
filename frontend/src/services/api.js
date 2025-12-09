import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Session management
let sessionId = localStorage.getItem('galaxypdf_session');
if (!sessionId) {
  sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  localStorage.setItem('galaxypdf_session', sessionId);
}

export const getSessionId = () => sessionId;

// File Upload
export const uploadFile = async (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('session_id', sessionId);

  const response = await axios.post(`${API}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percentCompleted);
      }
    },
  });

  return response.data;
};

// Upload Multiple Files
export const uploadMultipleFiles = async (files, onProgress) => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('files', file);
  });
  formData.append('session_id', sessionId);

  const response = await axios.post(`${API}/upload-multiple`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percentCompleted);
      }
    },
  });

  return response.data;
};

// Merge PDF
export const mergePDF = async (fileIds) => {
  const response = await axios.post(`${API}/tools/merge`, {
    file_ids: fileIds,
    session_id: sessionId,
  });
  return response.data;
};

// Split PDF
export const splitPDF = async (fileId, pages = 'all') => {
  const response = await axios.post(`${API}/tools/split`, {
    file_id: fileId,
    session_id: sessionId,
    pages,
  });
  return response.data;
};

// Compress PDF
export const compressPDF = async (fileId, quality = 'medium') => {
  const response = await axios.post(`${API}/tools/compress`, {
    file_id: fileId,
    session_id: sessionId,
    quality,
  });
  return response.data;
};

// Rotate PDF
export const rotatePDF = async (fileId, angle = 90, pages = 'all') => {
  const response = await axios.post(`${API}/tools/rotate`, {
    file_id: fileId,
    session_id: sessionId,
    angle,
    pages,
  });
  return response.data;
};

// PDF to Images
export const pdfToImages = async (fileId, dpi = 300, pages = 'all') => {
  const response = await axios.post(`${API}/tools/pdf-to-images`, {
    file_id: fileId,
    session_id: sessionId,
    dpi,
    pages,
  });
  return response.data;
};

// Images to PDF
export const imagesToPDF = async (fileIds) => {
  const response = await axios.post(`${API}/tools/images-to-pdf`, {
    file_ids: fileIds,
    session_id: sessionId,
  });
  return response.data;
};

// Download File
export const downloadFile = (fileId, filename) => {
  const downloadUrl = `${API}/download/${sessionId}/${fileId}`;
  
  // Create hidden link and trigger download
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = filename || 'download.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Authentication
export const signUp = async (name, email, password) => {
  const response = await axios.post(`${API}/auth/signup`, {
    name,
    email,
    password,
  });
  return response.data;
};

export const signIn = async (email, password) => {
  const response = await axios.post(`${API}/auth/signin`, {
    email,
    password,
  });
  return response.data;
};

export default {
  uploadFile,
  uploadMultipleFiles,
  mergePDF,
  splitPDF,
  compressPDF,
  rotatePDF,
  pdfToImages,
  imagesToPDF,
  downloadFile,
  signUp,
  signIn,
  getSessionId,
};
