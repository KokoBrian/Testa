import React, { useState, useRef } from 'react';
import { Upload, X, FileText, AlertCircle, CheckCircle, Download } from 'lucide-react';
import { Question } from '../../types';

interface BulkUploadProps {
  onUpload: (questions: Question[]) => void;
  onCancel: () => void;
}

export function BulkUpload({ onUpload, onCancel }: BulkUploadProps) {
  const [uploadMethod, setUploadMethod] = useState<'csv' | 'manual'>('csv');
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [uploadResults, setUploadResults] = useState<{
    successful: number;
    failed: number;
    errors: string[];
  }>({ successful: 0, failed: 0, errors: [] });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUploadStatus('idle');
    }
  };

  const processCSVFile = async (file: File): Promise<Question[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const csv = e.target?.result as string;
          const lines = csv.split('\n');
          const headers = lines[0].split(',').map(h => h.trim());
          
          const questions: Question[] = [];
          
          for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            
            const values = line.split(',').map(v => v.trim());
            const questionData: any = {};
            
            headers.forEach((header, index) => {
              questionData[header] = values[index] || '';
            });
            
            // Map CSV data to Question format
            const question: Question = {
              id: `bulk_${Date.now()}_${i}`,
              type: (questionData.type || 'mcq') as Question['type'],
              content: questionData.content || questionData.question || '',
              options: questionData.options ? questionData.options.split('|') : undefined,
              correctAnswer: questionData.correctAnswer || questionData.answer,
              points: parseInt(questionData.points || questionData.marks || '1'),
              strandId: questionData.strand || questionData.subject || 'general',
              subStrandId: questionData.substrand || questionData.topic || 'general',
              difficulty: (questionData.difficulty || 'medium') as Question['difficulty'],
              bloomsLevel: questionData.bloomsLevel || questionData.blooms || 'remember',
              estimatedTime: parseInt(questionData.estimatedTime || questionData.time || '2')
            };
            
            if (question.content) {
              questions.push(question);
            }
          }
          
          resolve(questions);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploadStatus('processing');
    
    try {
      const questions = await processCSVFile(file);
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setUploadResults({
        successful: questions.length,
        failed: 0,
        errors: []
      });
      
      setUploadStatus('success');
      
      // Call the onUpload callback after a short delay
      setTimeout(() => {
        onUpload(questions);
      }, 2000);
      
    } catch (error) {
      setUploadStatus('error');
      setUploadResults({
        successful: 0,
        failed: 1,
        errors: ['Failed to process file. Please check the format and try again.']
      });
    }
  };

  const downloadTemplate = () => {
    const csvContent = `content,type,options,correctAnswer,points,strand,substrand,difficulty,bloomsLevel,estimatedTime
"What is the capital of Kenya?",mcq,"Nairobi|Mombasa|Kisumu|Nakuru",Nairobi,2,geography,capitals,easy,remember,1
"Explain the water cycle",essay,"","",10,geography,environment,medium,understand,15
"Calculate: 2x + 5 = 15",structured,"","x = 5",5,mathematics,algebra,medium,apply,3`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'question_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Bulk Upload Questions</h2>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {uploadStatus === 'idle' && (
            <>
              {/* Upload Method Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Upload Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setUploadMethod('csv')}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      uploadMethod === 'csv'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <FileText className="h-8 w-8 text-blue-600 mb-2" />
                    <h4 className="font-medium text-gray-900">CSV/Excel Upload</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Upload questions from a spreadsheet file
                    </p>
                  </button>
                  
                  <button
                    onClick={() => setUploadMethod('manual')}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      uploadMethod === 'manual'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Upload className="h-8 w-8 text-green-600 mb-2" />
                    <h4 className="font-medium text-gray-900">Manual Entry</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Enter multiple questions manually
                    </p>
                  </button>
                </div>
              </div>

              {uploadMethod === 'csv' && (
                <>
                  {/* CSV Upload Section */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-900">Upload CSV File</h4>
                      <button
                        onClick={downloadTemplate}
                        className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download Template</span>
                      </button>
                    </div>
                    
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 cursor-pointer transition-colors"
                    >
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      {file ? (
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-sm text-gray-600 mb-2">
                            Click to select a CSV file or drag and drop
                          </p>
                          <p className="text-xs text-gray-500">
                            Supported formats: .csv, .xlsx
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>

                  {/* CSV Format Guide */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h5 className="font-medium text-blue-900 mb-2">CSV Format Requirements</h5>
                    <div className="text-sm text-blue-800 space-y-1">
                      <p><strong>Required columns:</strong> content, type, points</p>
                      <p><strong>Optional columns:</strong> options (separated by |), correctAnswer, strand, substrand, difficulty, bloomsLevel, estimatedTime</p>
                      <p><strong>Question types:</strong> mcq, essay, structured, math</p>
                      <p><strong>Difficulty levels:</strong> easy, medium, hard</p>
                    </div>
                  </div>
                </>
              )}

              {uploadMethod === 'manual' && (
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Manual Entry</h4>
                  <p className="text-gray-600 mb-4">
                    Manual bulk entry feature is coming soon. For now, please use the CSV upload method or create questions individually.
                  </p>
                  <button
                    onClick={() => setUploadMethod('csv')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Switch to CSV Upload
                  </button>
                </div>
              )}
            </>
          )}

          {uploadStatus === 'processing' && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Processing Questions</h4>
              <p className="text-gray-600">
                Please wait while we process your uploaded questions...
              </p>
            </div>
          )}

          {uploadStatus === 'success' && (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Upload Successful!</h4>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="text-sm text-green-800">
                  <p><strong>{uploadResults.successful}</strong> questions uploaded successfully</p>
                  {uploadResults.failed > 0 && (
                    <p><strong>{uploadResults.failed}</strong> questions failed to upload</p>
                  )}
                </div>
              </div>
              <p className="text-gray-600">
                Questions will be added to your question bank shortly...
              </p>
            </div>
          )}

          {uploadStatus === 'error' && (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Upload Failed</h4>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="text-sm text-red-800">
                  {uploadResults.errors.map((error, index) => (
                    <p key={index}>{error}</p>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setUploadStatus('idle')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {uploadStatus === 'idle' && (
          <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={!file || uploadMethod !== 'csv'}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Upload Questions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}