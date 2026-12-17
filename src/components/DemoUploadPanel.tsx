import { useRef, useState } from 'react';
import {
  FileSpreadsheet,
  FileText,
  Info,
  Plus,
  RotateCcw,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { SAMPLE_DEMO_FILES, type SampleDemoFile } from '../data/sampleYearData';

interface DemoUploadPanelProps {
  onShowDemoToast: (message: string) => void;
}

const EXTRA_DEMO_PRESETS: SampleDemoFile[] = [
  {
    id: 'preset-q4-cal',
    name: 'q4_calendar_blocks.csv',
    format: 'CSV',
    sizeLabel: '185 KB',
    sampleCategory: 'Demo Preset (Not Parsed)',
  },
  {
    id: 'preset-dec-notes',
    name: 'december_reflection_notes.txt',
    format: 'TXT',
    sizeLabel: '42 KB',
    sampleCategory: 'Demo Preset (Not Parsed)',
  },
];

function formatDemoSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function DemoUploadPanel({ onShowDemoToast }: DemoUploadPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [demoFiles, setDemoFiles] = useState<SampleDemoFile[]>(SAMPLE_DEMO_FILES);
  const [isDragging, setIsDragging] = useState(false);

  const handleDemoSelect = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const added: SampleDemoFile[] = Array.from(fileList).map((file, idx) => {
      const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
      return {
        id: `demo-${Date.now()}-${idx}`,
        name: file.name,
        format: ext,
        sizeLabel: formatDemoSize(file.size),
        sampleCategory: 'Selected in UI (Not Parsed)',
      };
    });

    setDemoFiles((prev) => [...added, ...prev]);
    onShowDemoToast(
      `Added ${added.length} file(s) to the interface preview list. No extraction or analysis was performed—dashboard continues showing static sample data.`
    );

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddPresetBatch = () => {
    const timestamp = Date.now();
    const added = EXTRA_DEMO_PRESETS.map((item, idx) => ({
      ...item,
      id: `${item.id}-${timestamp}-${idx}`,
    }));
    setDemoFiles((prev) => [...added, ...prev]);
    onShowDemoToast(
      'Added 2 demonstration preset filenames to the preview queue. No document parsing or analysis occurs in Basic Edition.'
    );
  };

  const handleRemoveDemoFile = (id: string, name: string) => {
    setDemoFiles((prev) => prev.filter((item) => item.id !== id));
    onShowDemoToast(`Removed "${name}" from the UI preview queue.`);
  };

  const handleResetDemoList = () => {
    setDemoFiles(SAMPLE_DEMO_FILES);
    onShowDemoToast('Restored the default sample file list.');
  };

  return (
    <section
      id="upload-demo"
      className="bg-white border border-slate-200 rounded-lg p-6"
      aria-labelledby="upload-demo-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700">
            Interface Demonstration Only · Static Prototype
          </p>
          <h2
            id="upload-demo-heading"
            className="text-lg font-semibold text-slate-900 mt-0.5"
          >
            Document Upload Preview
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Demonstrates how users stage journals, calendars, expenses, and retrospectives (PDF, TXT, CSV, XLSX, DOCX).
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handleAddPresetBatch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Load Demo Preset</span>
          </button>

          <button
            type="button"
            onClick={handleResetDemoList}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Demo List</span>
          </button>
        </div>
      </div>

      {/* Explicit Prototype Disclaimer */}
      <div className="mt-4 bg-slate-50 border border-slate-200 rounded-md px-4 py-3 flex items-start gap-2.5 text-xs text-slate-700">
        <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold text-slate-900">Prototype notice:</span>{' '}
          Files dropped or selected here are displayed strictly for UI demonstration. This Basic Edition does not parse files, extract text, or run AI/backend analysis—all charts and summaries below use fixed sample data.
        </p>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleDemoSelect(e.dataTransfer.files);
        }}
        className={`mt-4 border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragging
            ? 'border-blue-700 bg-blue-50/50'
            : 'border-slate-300 bg-slate-50/60 hover:border-slate-400'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.csv,.xlsx,.docx"
          onChange={(e) => handleDemoSelect(e.target.files)}
          className="sr-only"
          id="demo-upload-input"
        />

        <div className="flex flex-col items-center">
          <UploadCloud className="w-8 h-8 text-slate-500 mb-2.5" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-900">
            Drop sample files here to preview the upload queue
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Planned formats: PDF · TXT · CSV · XLSX · DOCX
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Select Sample Files
          </button>
        </div>
      </div>

      {/* Demonstration File List */}
      <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
        <span>
          {demoFiles.length} {demoFiles.length === 1 ? 'item' : 'items'} in UI preview list
        </span>
        <span className="font-mono">UI Display Only · Not Analysed</span>
      </div>

      <div className="mt-2 border border-slate-200 rounded-md overflow-hidden">
        {demoFiles.length === 0 ? (
          <div className="py-8 px-4 text-center">
            <p className="text-sm font-medium text-slate-900">
              Preview queue is empty
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Select files, load the demo preset, or restore the default sample list.
            </p>
            <button
              type="button"
              onClick={handleResetDemoList}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Restore Sample Files
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-3.5">File Name</th>
                  <th className="py-2.5 px-3">Format</th>
                  <th className="py-2.5 px-3">Demo Status</th>
                  <th className="py-2.5 px-3 text-right">Size</th>
                  <th className="py-2.5 px-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {demoFiles.map((file) => {
                  const Icon =
                    file.format === 'CSV' || file.format === 'XLSX'
                      ? FileSpreadsheet
                      : FileText;
                  return (
                    <tr key={file.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3.5 font-medium text-slate-900">
                        <div className="flex items-center gap-2">
                          <Icon
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate max-w-xs">{file.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-xs font-mono text-slate-600">
                        {file.format}
                      </td>
                      <td className="py-2.5 px-3 text-xs text-slate-600">
                        {file.sampleCategory}
                      </td>
                      <td className="py-2.5 px-3 text-right text-xs font-mono tabular-nums text-slate-500">
                        {file.sizeLabel}
                      </td>
                      <td className="py-2.5 px-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveDemoFile(file.id, file.name)}
                          aria-label={`Remove ${file.name} from preview list`}
                          className="inline-flex items-center justify-center p-1.5 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
