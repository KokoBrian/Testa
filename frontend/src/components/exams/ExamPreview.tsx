import { useRef } from 'react';
import { Question } from '../../types';
import { X, Edit, Printer, Download } from 'lucide-react';
import html2pdf from 'html2pdf.js';

interface ExamPreviewProps {
  title: string;
  questions: Question[];
  duration: number;
  onClose: () => void;
  onEdit: () => void;
  schoolName: string;
  schoolLogoUrl: string;
  schoolSlogan: string;
}

export function ExamPreview({
  title,
  questions,
  duration,
  onClose,
  onEdit,
  schoolName,
  schoolLogoUrl,
  schoolSlogan,
}: ExamPreviewProps) {
  const totalMarks = questions.reduce((sum, q) => sum + q.points, 0);
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    if (!contentRef.current) return;

    const opt = {
      margin: 0.5,
      filename: `${title.replace(/\s+/g, '_')}_Exam.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    };

    const element = contentRef.current;

    html2pdf()
      .set(opt)
      .from(element)
      .toPdf()
      .get('pdf')
      .then((pdf) => {
        const totalPages = pdf.internal.getNumberOfPages();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const now = new Date();
        const dateStr = now.toLocaleDateString();
        const timeStr = now.toLocaleTimeString();

        for (let i = 1; i <= totalPages; i++) {
          pdf.setPage(i);

          // Header
          pdf.setFontSize(9);
          pdf.setTextColor(100);
          pdf.text(`${schoolName} - ${title}`, 0.5, 0.3);
          pdf.text(`Date: ${dateStr}  Time: ${timeStr}`, pageWidth - 3.5, 0.3);

          // Footer - page numbers and confidential notice
          pdf.text(`Page ${i} of ${totalPages}`, pageWidth - 1.5, pageHeight - 0.3);

          pdf.setFontSize(7);
          pdf.setTextColor(150);
          pdf.text('Confidential - For Examination Use Only', 0.5, pageHeight - 0.3);
        }
      })
      .save();
  };

  // Split questions into groups of 3 for page breaks
  const renderQuestionsInGroups = () => {
    const groups: Question[][] = [];
    for (let i = 0; i < questions.length; i += 3) {
      groups.push(questions.slice(i, i + 3));
    }

    return groups.map((group, groupIndex) => (
      <div key={groupIndex} className={groupIndex < groups.length - 1 ? 'page-break' : ''}>
        {group.map((question, index) => (
          <div
            key={question.id}
            className="text-base border-b border-dashed border-gray-300 pb-6 mb-6"
          >
            <p className="mb-2">
              <span className="font-semibold">{groupIndex * 3 + index + 1}.</span> {question.content}
              <span className="ml-2 text-sm text-gray-600">({question.points} marks)</span>
            </p>

            {/* Multiple Choice */}
            {question.type === 'mcq' && question.options && (
              <div className="pl-6 space-y-1 text-sm">
                {question.options.map((option, i) => (
                  <p key={i}>
                    {String.fromCharCode(65 + i)}. {option}
                  </p>
                ))}
              </div>
            )}

            {/* Essay Answer Space */}
            {question.type === 'essay' && (
              <div className="mt-4 space-y-2">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-gray-400 h-6 w-full bg-gray-50"
                  ></div>
                ))}
              </div>
            )}

            {/* Structured/Math Answer Space */}
            {(question.type === 'structured' || question.type === 'math') && (
              <div className="mt-4 space-y-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-gray-400 h-6 w-full bg-gray-50"
                  ></div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    ));
  };

  return (
    <div className="fixed inset-0 bg-gray-100 overflow-y-auto z-50 p-6 text-gray-900 font-serif print:bg-white print:p-0">
      <div
        ref={contentRef}
        className="max-w-4xl mx-auto bg-white border border-gray-300 rounded-md p-10 shadow-lg shadow-gray-300 print:shadow-none print:border-0 print:p-4"
      >
        {/* HEADER */}
        <header className="flex justify-between items-start mb-8 border-b pb-4 border-gray-400">
          <img
            src={schoolLogoUrl}
            alt={`${schoolName} Logo`}
            className="h-20 w-20 object-contain"
          />
          <div className="text-center flex-1">
            <h1 className="text-2xl font-bold uppercase tracking-wide text-gray-800">
              {schoolName}
            </h1>
            <p className="italic text-sm text-gray-600">{schoolSlogan}</p>
            <p className="text-lg font-semibold uppercase mt-1">{title}</p>
            <p className="text-md uppercase mt-1">Kenya Certificate of Secondary Education</p>
            <p className="text-sm mt-1">
              Duration: {duration} minutes | Total Marks: {totalMarks}
            </p>
          </div>
        </header>

        {/* CANDIDATE INFO */}
        <section className="mb-10 text-sm space-y-3 bg-gray-50 border border-gray-300 p-4 rounded page-break">
          <div className="flex justify-between">
            <div className="w-1/2">
              <span className="font-semibold">Candidate's Name: </span>
              <div className="border-b border-gray-500 mt-1 h-6"></div>
            </div>
            <div className="w-1/3">
              <span className="font-semibold">Index Number: </span>
              <div className="border-b border-gray-500 mt-1 h-6"></div>
            </div>
          </div>
        </section>

        {/* INSTRUCTIONS */}
        <section className="mb-10 page-break">
          <h3 className="font-bold text-md underline mb-3 text-gray-800">
            Instructions to Candidates:
          </h3>
          <ul className="list-decimal list-inside space-y-2 text-sm leading-relaxed text-gray-700">
            <li>Read all questions carefully before answering.</li>
            <li>Answer all questions in the spaces provided.</li>
            <li>Show all working clearly for mathematical problems.</li>
            <li>Use proper grammar and spelling in essay answers.</li>
            <li>Manage your time wisely – you have {duration} minutes.</li>
          </ul>
        </section>

        {/* QUESTIONS */}
        <section className="space-y-10">{renderQuestionsInGroups()}</section>

        {/* FOOTER */}
        <footer className="mt-12 border-t pt-6 text-sm text-gray-700 text-center italic tracking-wider page-break">
          <p>--- End of Paper ---</p>
        </footer>
      </div>

      {/* ACTION BUTTONS */}
      <div className="mt-8 flex justify-end space-x-4 print:hidden max-w-4xl mx-auto px-10">
        <button
          onClick={onEdit}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 shadow"
          title="Edit Exam"
        >
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 shadow"
          title="Print Preview"
        >
          <Printer className="h-4 w-4" />
          <span>Print</span>
        </button>

        <button
          onClick={handleDownloadPDF}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 shadow"
          title="Download PDF"
        >
          <Download className="h-4 w-4" />
          <span>Download PDF</span>
        </button>

        <button
          onClick={onClose}
          className="p-2 text-gray-600 hover:text-gray-900 rounded"
          title="Close Preview"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
