import { useResume } from "../../contexts/ResumeContext";
import ModernTemplate from "./templates/ModernTemplate";
import ClassicTemplate from "./templates/ClassicTemplate";
import MinimalistTemplate from "./templates/MinimalistTemplate";
import { FiDownload, FiLayout } from "react-icons/fi";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ResumePreview() {
  const { resumeData, setTemplate } = useResume();
  const { template, personalInfo } = resumeData;
  const [isDownloading, setIsDownloading] = useState(false);

  const renderTemplate = () => {
    switch (template) {
      case 'classic': return <ClassicTemplate />;
      case 'minimalist': return <MinimalistTemplate />;
      case 'modern': 
      default: 
        return <ModernTemplate />;
    }
  };

  const handleDownloadPdf = async () => {
    const element = document.getElementById('resume-preview-container');
    if (!element) return;

    setIsDownloading(true);
    const toastId = toast.loading("Generating high-quality PDF...");

    try {
      // Temporarily remove border radius and shadow for clean capture
      const originalClasses = element.className;
      element.className = "w-[21cm] bg-[#ffffff]"; 
      
      const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better resolution
        useCORS: true,
        logging: false,
      });

      // Restore classes
      element.className = originalClasses;

      const imgData = canvas.toDataURL('image/png');
      
      // A4 dimensions in mm: 210 x 297
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      const fileName = `${personalInfo.firstName || 'Resume'}_${personalInfo.lastName || ''}.pdf`.replace(/\s+/g, '_');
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
      {/* Tool bar that appears on hover over preview */}
      <div className="absolute -top-12 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-3 z-10 items-center">
        
        {/* Template Switcher */}
        <div className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-lg">
          <FiLayout className="text-slate-400" />
          <select 
            value={template} 
            onChange={(e) => setTemplate(e.target.value)}
            className="bg-transparent text-slate-200 text-xs font-medium outline-none cursor-pointer"
          >
            <option value="modern" className="bg-slate-800">Modern</option>
            <option value="classic" className="bg-slate-800">Classic</option>
            <option value="minimalist" className="bg-slate-800">Minimalist</option>
          </select>
        </div>

        <div className="px-3 py-1.5 bg-slate-800/90 backdrop-blur-md text-slate-300 text-xs rounded-lg border border-white/10 font-medium shadow-lg">
          A4
        </div>
        
        {/* Download Button */}
        <button 
          className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleDownloadPdf}
          disabled={isDownloading}
        >
          <FiDownload className={isDownloading ? "animate-bounce" : ""} /> 
          {isDownloading ? "Generating..." : "Download PDF"}
        </button>
      </div>

      {/* The actual preview A4 page */}
      {/* We fix the width to 21cm so it's always exactly A4 proportion for the PDF generator, and scale it via CSS if needed */}
      <div className="w-[21cm] origin-top transform transition-all duration-300 ease-in-out bg-[#ffffff] rounded-md overflow-hidden shadow-2xl" id="resume-preview-container">
        {renderTemplate()}
      </div>
    </div>
  );
}
