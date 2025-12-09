import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pdfTools } from '../mockData';
import { Upload, FileText, Download, ArrowLeft, Loader2, CheckCircle2, X } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';
import * as api from '../services/api';

const ToolPage = () => {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const tool = pdfTools.find(t => t.id === toolId);
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [resultFile, setResultFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Tool not found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setProcessed(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(droppedFiles);
    setProcessed(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleProcess = () => {
    setProcessing(true);
    // Mock processing
    setTimeout(() => {
      setProcessing(false);
      setProcessed(true);
      toast({
        title: "Success!",
        description: `Your PDF has been ${tool.name.toLowerCase()} successfully.`,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-6 text-gray-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to all tools
        </Button>

        {/* Tool Header */}
        <div className="text-center mb-12">
          <div className={`inline-block w-20 h-20 mb-4 bg-gradient-to-br ${tool.color} rounded-2xl flex items-center justify-center text-4xl shadow-2xl`}>
            {tool.icon}
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">{tool.name}</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{tool.description}</p>
        </div>

        {/* Upload Area */}
        {!processed ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="relative bg-gradient-to-br from-black/60 to-purple-900/20 backdrop-blur-sm border-2 border-dashed border-purple-500/40 rounded-3xl p-12 text-center hover:border-purple-500/60 transition-all duration-300 cursor-pointer group"
          >
            <input
              type="file"
              multiple={tool.id === 'merge'}
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            <div className="pointer-events-none">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Upload className="w-12 h-12 text-purple-400" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">Select PDF files</h3>
              <p className="text-gray-400 mb-6">or drop PDFs here</p>

              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white pointer-events-auto">
                Select PDF files
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl p-12 text-center">
            <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-3">Processing Complete!</h3>
            <p className="text-gray-400 mb-6">Your file is ready to download</p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setFiles([]);
                  setProcessed(false);
                }}
                className="bg-black/40 border-purple-500/30 text-gray-300 hover:bg-purple-500/10"
              >
                Process Another
              </Button>
            </div>
          </div>
        )}

        {/* Selected Files */}
        {files.length > 0 && !processed && (
          <div className="mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Selected Files ({files.length})</h3>
            <div className="space-y-3">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-black/40 border border-purple-500/20 rounded-xl p-4"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-purple-400" />
                    <div>
                      <p className="text-white font-medium">{file.name}</p>
                      <p className="text-gray-500 text-sm">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(index)}
                    className="text-gray-400 hover:text-red-400"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Process Button */}
            <div className="mt-6 text-center">
              <Button
                onClick={handleProcess}
                disabled={processing}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-6 text-lg"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {tool.name}
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-black/40 border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">🔒</div>
            <h4 className="text-white font-bold mb-2">Secure Processing</h4>
            <p className="text-gray-400 text-sm">Your files are processed securely and deleted after 1 hour</p>
          </div>
          <div className="bg-black/40 border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h4 className="text-white font-bold mb-2">Fast & Easy</h4>
            <p className="text-gray-400 text-sm">Process your PDFs in seconds with our powerful tools</p>
          </div>
          <div className="bg-black/40 border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">🌍</div>
            <h4 className="text-white font-bold mb-2">Works Everywhere</h4>
            <p className="text-gray-400 text-sm">Use on any device with a modern web browser</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolPage;
