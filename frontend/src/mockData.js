// Mock data for PDF tools
export const pdfTools = [
  {
    id: 'merge',
    name: 'Merge PDF',
    description: 'Combine PDFs in the order you want with the easiest PDF merger available.',
    icon: '📑',
    category: 'organize',
    color: 'from-red-500 to-orange-500'
  },
  {
    id: 'split',
    name: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
    icon: '✂️',
    category: 'organize',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'compress',
    name: 'Compress PDF',
    description: 'Reduce file size while optimizing for maximum PDF quality.',
    icon: '🗜️',
    category: 'optimize',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.',
    icon: '📘',
    category: 'convert',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    id: 'pdf-to-powerpoint',
    name: 'PDF to PowerPoint',
    description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.',
    icon: '📊',
    category: 'convert',
    color: 'from-orange-600 to-red-600'
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.',
    icon: '📗',
    category: 'convert',
    color: 'from-green-600 to-emerald-600'
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF.',
    icon: '📄',
    category: 'convert',
    color: 'from-blue-600 to-sky-600'
  },
  {
    id: 'powerpoint-to-pdf',
    name: 'PowerPoint to PDF',
    description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.',
    icon: '📑',
    category: 'convert',
    color: 'from-red-600 to-orange-600'
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description: 'Make EXCEL spreadsheets easy to read by converting them to PDF.',
    icon: '📊',
    category: 'convert',
    color: 'from-emerald-600 to-green-600'
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert each PDF page into a JPG or extract all images contained in a PDF.',
    icon: '🖼️',
    category: 'convert',
    color: 'from-yellow-500 to-amber-500'
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins.',
    icon: '🖼️',
    category: 'convert',
    color: 'from-amber-500 to-yellow-500'
  },
  {
    id: 'edit',
    name: 'Edit PDF',
    description: 'Add text, images, shapes or freehand annotations to a PDF document.',
    icon: '✏️',
    category: 'edit',
    color: 'from-purple-500 to-pink-500',
    badge: 'New!'
  },
  {
    id: 'watermark',
    name: 'Watermark',
    description: 'Stamp an image or text over your PDF in seconds. Choose the typography, transparency and position.',
    icon: '💧',
    category: 'edit',
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: 'rotate',
    name: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    icon: '🔄',
    category: 'organize',
    color: 'from-purple-600 to-violet-600'
  },
  {
    id: 'sign',
    name: 'Sign PDF',
    description: 'Sign yourself or request electronic signatures from others.',
    icon: '✍️',
    category: 'security',
    color: 'from-blue-700 to-indigo-700'
  },
  {
    id: 'unlock',
    name: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.',
    icon: '🔓',
    category: 'security',
    color: 'from-cyan-600 to-blue-600'
  },
  {
    id: 'protect',
    name: 'Protect PDF',
    description: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access.',
    icon: '🔒',
    category: 'security',
    color: 'from-indigo-600 to-blue-700'
  },
  {
    id: 'organize',
    name: 'Organize PDF',
    description: 'Sort pages of your PDF file however you like. Delete PDF pages or add PDF pages to your document.',
    icon: '📋',
    category: 'organize',
    color: 'from-orange-600 to-yellow-600'
  },
  {
    id: 'page-numbers',
    name: 'Page Numbers',
    description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography.',
    icon: '🔢',
    category: 'edit',
    color: 'from-rose-500 to-pink-500'
  },
  {
    id: 'ocr',
    name: 'OCR PDF',
    description: 'Easily convert scanned PDF into searchable and selectable documents.',
    icon: '🔍',
    category: 'convert',
    color: 'from-lime-500 to-green-500'
  },
  {
    id: 'repair',
    name: 'Repair PDF',
    description: 'Repair a damaged PDF and recover data from corrupt PDF. Fix PDF files with our Repair tool.',
    icon: '🔧',
    category: 'optimize',
    color: 'from-green-600 to-teal-600'
  },
  {
    id: 'html-to-pdf',
    name: 'HTML to PDF',
    description: 'Convert webpages in HTML to PDF. Copy and paste the URL and convert it to PDF with a click.',
    icon: '🌐',
    category: 'convert',
    color: 'from-yellow-600 to-orange-600'
  }
];

export const categories = [
  { id: 'all', name: 'All', icon: 'Grid' },
  { id: 'organize', name: 'Organize PDF', icon: 'FolderOpen' },
  { id: 'optimize', name: 'Optimize PDF', icon: 'Gauge' },
  { id: 'convert', name: 'Convert PDF', icon: 'RefreshCw' },
  { id: 'edit', name: 'Edit PDF', icon: 'Edit' },
  { id: 'security', name: 'PDF Security', icon: 'Shield' }
];
