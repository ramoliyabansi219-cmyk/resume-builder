import { useCoverLetter } from "../../contexts/CoverLetterContext";
import { useResume } from "../../contexts/ResumeContext";
import ModernCoverLetter from "./templates/ModernCoverLetter";
import ClassicCoverLetter from "./templates/ClassicCoverLetter";
import { FiDownload, FiLayout } from "react-icons/fi";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CoverLetterPreview() {
  const { coverLetterData, setTemplate } = useCoverLetter();
  const { resumeData } = useResume();
  const { template } = coverLetterData;
  const { personalInfo } = resumeData;
  const [isDownloading, setIsDownloading] = useState(false);

  const renderTemplate = () => {
    switch (template) {
      case 'classic': return <ClassicCoverLetter />;
      case 'modern': 
      default: 
        return <ModernCoverLetter />;
    }
  };

  const handleDownloadPdf = async () => {
    const element = document.getElementById('cover-letter-preview-container');
    if (!element) return;

    setIsDownloading(true);
    const toastId = toast.loading("Generating high-quality PDF...");

    try {
      const originalClasses = element.className;
      element.className = "w-[21cm] bg-[#ffffff]"; 
      
      const canvas = await html2canvas(element, {
        scale: 2, 
        useCORS: true,
        logging: false,
      });

      element.className = originalClasses;

      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      const fileName = `${personalInfo?.firstName || 'Cover_Letter'}_${personalInfo?.lastName || ''}.pdf`.replace(/\s+/g, '_');
      pdf.save(fileName);
      
      toast.success("PDF Downloaded Successfully!", { id: toastId });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error(`PDF Error: ${error.message || "Unknown error"}`, { id: toastId });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative group">
      <div className="absolute -top-12 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-3 z-10 items-center">
        
        <div className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-lg">
          <FiLayout className="text-slate-400" />
          <select 
            value={template} 
            onChange={(e) => setTemplate(e.target.value)}
            className="bg-transparent text-slate-200 text-xs font-medium outline-none cursor-pointer"
          >
            <option value="modern" className="bg-slate-800">Modern</option>
            <option value="classic" className="bg-slate-800">Classic</option>
          </select>
        </div>

        <div className="px-3 py-1.5 bg-slate-800/90 backdrop-blur-md text-slate-300 text-xs rounded-lg border border-white/10 font-medium shadow-lg">
          A4
        </div>
        
        <button 
          className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleDownloadPdf}
          disabled={isDownloading}
        >
          <FiDownload className={isDownloading ? "animate-bounce" : ""} /> 
          {isDownloading ? "Generating..." : "Download PDF"}
        </button>
      </div>

      <div className="w-[21cm] origin-top transform transition-all duration-300 ease-in-out bg-[#ffffff] rounded-md overflow-hidden shadow-2xl" id="cover-letter-preview-container">
        {renderTemplate()}
      </div>
    </div>
  );
}
