import React, { useState } from 'react';
import { UploadCloud, FileText, Download, CheckCircle2, AlertTriangle, RefreshCw, Check } from 'lucide-react';
import { ImportHistoryItem, Contact, ScreenType } from '../../types';

interface BulkImportViewProps {
  importHistory: ImportHistoryItem[];
  onAddImportHistory: (item: ImportHistoryItem) => void;
  onBulkAddContacts: (contacts: Contact[]) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const BulkImportView: React.FC<BulkImportViewProps> = ({
  importHistory,
  onAddImportHistory,
  onBulkAddContacts,
  onNavigate,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    processFile(file);
  };

  const processFile = (file: File) => {
    setIsUploading(true);

    setTimeout(() => {
      setIsUploading(false);

      const newItem: ImportHistoryItem = {
        id: `imp-${Date.now()}`,
        fileName: file.name,
        uploadDate: `${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • ${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        importedCount: 120,
        duplicatesCount: 3,
        failedCount: 0,
        status: 'Completed',
      };

      onAddImportHistory(newItem);

      // Generate sample contacts from upload
      const newContacts: Contact[] = [
        {
          id: `c-imp-1-${Date.now()}`,
          name: 'David Vance',
          phone: '+1 (555) 789-0123',
          email: 'd.vance@imported.com',
          country: 'United States',
          source: 'Bulk CSV',
          tags: ['CSV Import'],
          status: 'Active',
          createdDate: 'Just now',
        },
        {
          id: `c-imp-2-${Date.now()}`,
          name: 'Aisha Bello',
          phone: '+234 813 998 1234',
          email: 'aisha@techhub.ng',
          country: 'Nigeria',
          source: 'Bulk CSV',
          tags: ['CSV Import', 'Tech'],
          status: 'Active',
          createdDate: 'Just now',
        },
      ];

      onBulkAddContacts(newContacts);
      setToast(`File "${file.name}" imported successfully! 120 contacts added.`);
      setTimeout(() => setToast(null), 4000);
    }, 1500);
  };

  const downloadTemplate = () => {
    const content = 'data:text/csv;charset=utf-8,Full Name,Phone Number,Email Address,Country,Lead Source,Tags\nJohn Doe,+15551234567,john@example.com,United States,Organic,VIP;Q3';
    const encodedUri = encodeURI(content);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'sample_contact_import_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Toast Notification */}
      {toast && (
        <div 
          className="fixed top-20 right-8 z-50 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-blue-400"
          style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
          Bulk Contact Import
        </h1>
        <p className="text-xs text-[#565e74] mt-1">
          Streamline your workflow by importing contact data in bulk. Upload your CSV files and we'll handle the validation and mapping for you.
        </p>
      </div>

      {/* Upload Drag & Drop Area */}
      <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-[#2563eb]/30 hover:border-[#2563eb] transition-all shadow-sm flex flex-col items-center justify-center text-center mb-8 relative">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
        />

        <div className="w-14 h-14 rounded-2xl bg-[#eff4ff] text-[#2563eb] flex items-center justify-center mb-4 shadow-sm">
          {isUploading ? (
            <RefreshCw className="w-7 h-7 animate-spin" />
          ) : (
            <UploadCloud className="w-7 h-7" />
          )}
        </div>

        <h2 className="text-base font-bold text-[#0b1c30]">
          {isUploading ? 'Validating and parsing CSV file...' : 'Click or drag CSV file to upload'}
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          Maximum file size: 50MB. Only .csv files with header rows are supported.
        </p>

        <button
          type="button"
          onClick={downloadTemplate}
          className="mt-5 relative z-20 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-[#004ac6] font-semibold text-xs rounded-lg flex items-center gap-1.5 border border-blue-200 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Sample CSV Template</span>
        </button>
      </div>

      {/* Import History Section */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="p-5 border-b border-[#e2e8f0] flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#0b1c30]">Import History</h2>
          <button
            onClick={() => onNavigate('contacts')}
            className="text-xs font-semibold text-[#2563eb] hover:underline"
          >
            View All Contacts
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#eff4ff] text-[#565e74] font-semibold uppercase tracking-wider text-[10px] border-b border-[#e2e8f0]">
              <tr>
                <th className="px-6 py-3.5">File Name & Date</th>
                <th className="px-6 py-3.5">Imported</th>
                <th className="px-6 py-3.5">Duplicates</th>
                <th className="px-6 py-3.5">Failed</th>
                <th className="px-6 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {importHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-[#0b1c30]">{item.fileName}</div>
                        <div className="text-[11px] text-slate-400">{item.uploadDate}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-bold text-slate-800">
                    {item.importedCount.toLocaleString()}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {item.duplicatesCount}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {item.failedCount}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${
                        item.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {item.status === 'Completed' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      )}
                      <span>{item.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
