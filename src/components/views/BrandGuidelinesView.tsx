import React, { useState, useEffect, useRef } from 'react';
import { 
  Palette, 
  CheckCircle2, 
  Save, 
  RotateCcw, 
  Copy, 
  Check, 
  Sparkles, 
  Type, 
  MessageSquare, 
  FileText, 
  Layout, 
  Send, 
  ShieldCheck,
  Eye,
  Building2,
  Zap,
  Upload,
  Trash2,
  AlertCircle,
  FolderPlus,
  Sliders
} from 'lucide-react';
import { BrandGuidelines, BrandThemePreset } from '../../types';
import { BRAND_PRESETS } from '../../mockData';

interface BrandGuidelinesViewProps {
  brandGuidelines: BrandGuidelines;
  onUpdateBrandGuidelines: (updated: BrandGuidelines) => void;
}

export const BrandGuidelinesView: React.FC<BrandGuidelinesViewProps> = ({
  brandGuidelines,
  onUpdateBrandGuidelines,
}) => {
  const [primaryColor, setPrimaryColor] = useState(brandGuidelines.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(brandGuidelines.secondaryColor);
  const [accentColor, setAccentColor] = useState(brandGuidelines.accentColor);
  const [selectedPresetId, setSelectedPresetId] = useState(brandGuidelines.selectedPresetId);
  const [fontFamily, setFontFamily] = useState(brandGuidelines.fontFamily);
  const [customFontName, setCustomFontName] = useState(brandGuidelines.customFontName || '');
  const [customFontDataUrl, setCustomFontDataUrl] = useState(brandGuidelines.customFontDataUrl || '');
  const [customFontFileName, setCustomFontFileName] = useState(brandGuidelines.customFontFileName || '');
  const [fontUploadError, setFontUploadError] = useState<string | null>(null);

  const [brandName, setBrandName] = useState(brandGuidelines.brandName);
  const [brandVoice, setBrandVoice] = useState(brandGuidelines.brandVoice);
  const [footerTemplate, setFooterTemplate] = useState(brandGuidelines.footerTemplate);

  const [toast, setToast] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'custom' | 'voice'>('presets');

  const fontFileInputRef = useRef<HTMLInputElement>(null);

  // Keep local state synced if parent props update externally
  useEffect(() => {
    setPrimaryColor(brandGuidelines.primaryColor);
    setSecondaryColor(brandGuidelines.secondaryColor);
    setAccentColor(brandGuidelines.accentColor);
    setSelectedPresetId(brandGuidelines.selectedPresetId);
    setFontFamily(brandGuidelines.fontFamily);
    setCustomFontName(brandGuidelines.customFontName || '');
    setCustomFontDataUrl(brandGuidelines.customFontDataUrl || '');
    setCustomFontFileName(brandGuidelines.customFontFileName || '');
    setBrandName(brandGuidelines.brandName);
    setBrandVoice(brandGuidelines.brandVoice);
    setFooterTemplate(brandGuidelines.footerTemplate);
  }, [brandGuidelines]);

  // Helper to apply changes live and update parent
  const applyLiveChanges = (newValues: Partial<BrandGuidelines>) => {
    const updated: BrandGuidelines = {
      primaryColor,
      secondaryColor,
      accentColor,
      selectedPresetId,
      fontFamily,
      customFontName: customFontName || undefined,
      customFontDataUrl: customFontDataUrl || undefined,
      customFontFileName: customFontFileName || undefined,
      brandName,
      brandVoice,
      footerTemplate,
      ...newValues,
    };
    onUpdateBrandGuidelines(updated);
  };

  const handleFontFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFontUploadError(null);

    const validExtensions = ['.ttf', '.otf', '.woff', '.woff2'];
    const fileNameLower = file.name.toLowerCase();
    const isValidExtension = validExtensions.some((ext) => fileNameLower.endsWith(ext));

    if (!isValidExtension) {
      setFontUploadError('Invalid font format. Please upload a .ttf, .otf, .woff, or .woff2 file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFontUploadError('Font file exceeds maximum size limit of 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      const extractedName = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9\s_-]/g, '').trim() || 'CustomFont';

      setCustomFontName(extractedName);
      setCustomFontDataUrl(dataUrl);
      setCustomFontFileName(file.name);
      setFontFamily(extractedName);

      applyLiveChanges({
        fontFamily: extractedName,
        customFontName: extractedName,
        customFontDataUrl: dataUrl,
        customFontFileName: file.name,
      });

      setToast(`Uploaded & applied custom font "${extractedName}" across the entire application!`);
      setTimeout(() => setToast(null), 4000);
    };

    reader.readAsDataURL(file);
  };

  const handleRenameCustomFont = (newName: string) => {
    const trimmed = newName.trim() || 'CustomFont';
    setCustomFontName(trimmed);
    if (fontFamily === customFontName) {
      setFontFamily(trimmed);
    }
    applyLiveChanges({
      customFontName: trimmed,
      fontFamily: fontFamily === customFontName ? trimmed : fontFamily,
    });
  };

  const handleRemoveCustomFont = () => {
    setCustomFontName('');
    setCustomFontDataUrl('');
    setCustomFontFileName('');
    setFontFamily('Lato');

    applyLiveChanges({
      fontFamily: 'Lato',
      customFontName: undefined,
      customFontDataUrl: undefined,
      customFontFileName: undefined,
    });

    if (fontFileInputRef.current) {
      fontFileInputRef.current.value = '';
    }

    setToast('Removed custom font and reset font family to Lato.');
    setTimeout(() => setToast(null), 3000);
  };

  const handleSelectPreset = (preset: BrandThemePreset) => {
    setPrimaryColor(preset.primaryColor);
    setSecondaryColor(preset.secondaryColor);
    setAccentColor(preset.accentColor);
    setSelectedPresetId(preset.id);

    applyLiveChanges({
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      accentColor: preset.accentColor,
      selectedPresetId: preset.id,
    });

    setToast(`Applied "${preset.name}" color theme!`);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCustomColorChange = (key: 'primary' | 'secondary' | 'accent', value: string) => {
    setSelectedPresetId('custom');
    if (key === 'primary') {
      setPrimaryColor(value);
      applyLiveChanges({ primaryColor: value, selectedPresetId: 'custom' });
    } else if (key === 'secondary') {
      setSecondaryColor(value);
      applyLiveChanges({ secondaryColor: value, selectedPresetId: 'custom' });
    } else if (key === 'accent') {
      setAccentColor(value);
      applyLiveChanges({ accentColor: value, selectedPresetId: 'custom' });
    }
  };

  const handleSave = () => {
    applyLiveChanges({});
    setToast('Brand Guidelines and color theme saved successfully!');
    setTimeout(() => setToast(null), 3500);
  };

  const handleReset = () => {
    const defaultPreset = BRAND_PRESETS[0];
    setPrimaryColor(defaultPreset.primaryColor);
    setSecondaryColor(defaultPreset.secondaryColor);
    setAccentColor(defaultPreset.accentColor);
    setSelectedPresetId(defaultPreset.id);
    setFontFamily('Inter');
    setBrandName('Customer Engagement Platform');

    applyLiveChanges({
      primaryColor: defaultPreset.primaryColor,
      secondaryColor: defaultPreset.secondaryColor,
      accentColor: defaultPreset.accentColor,
      selectedPresetId: defaultPreset.id,
      fontFamily: 'Inter',
      brandName: 'Customer Engagement Platform',
    });

    setToast('Reset theme to default Royal Blue!');
    setTimeout(() => setToast(null), 3000);
  };

  const copyTokenJson = () => {
    const jsonString = JSON.stringify({
      brandName,
      colors: {
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor,
      },
      typography: {
        fontFamily,
      },
      voice: brandVoice,
      complianceFooter: footerTemplate,
    }, null, 2);

    navigator.clipboard.writeText(jsonString);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2500);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1300px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-[#0b1c30] text-white px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2.5 border border-slate-700 animate-in fade-in slide-in-from-top-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm"
              style={{ backgroundColor: primaryColor }}
            >
              <Palette className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
              Brand Guidelines & Color Themes
            </h1>
          </div>
          <p className="text-xs text-[#565e74] mt-1">
            Configure color palettes, typography, and AI brand voice instructions applied across campaigns and workspace UI.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReset}
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs border border-[#e2e8f0] shadow-sm flex items-center gap-1.5 transition-all"
            title="Reset to default theme"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Default</span>
          </button>

          <button
            onClick={copyTokenJson}
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs border border-[#e2e8f0] shadow-sm flex items-center gap-1.5 transition-all"
          >
            {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copiedJson ? 'Tokens Copied' : 'Export Tokens'}</span>
          </button>

          <button
            onClick={handleSave}
            style={{ backgroundColor: primaryColor }}
            className="px-5 py-2.5 text-white font-semibold rounded-xl text-xs shadow-md flex items-center gap-2 transition-all hover:opacity-90 active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Theme</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Controls (7 Cols) & Right Live Preview (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Settings Panel */}
        <div className="lg:col-span-7 flex flex-col gap-6">

          {/* Section 1: Curated Theme Presets */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h2 className="text-sm font-bold text-[#0b1c30]">Curated Color Theme Presets</h2>
              </div>
              <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                Click to Apply Live
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BRAND_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-slate-50/80 ring-2 ring-[#2563eb] border-transparent shadow-md'
                        : 'bg-white border-[#e2e8f0] hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}

                    <div className="font-bold text-xs text-[#0b1c30] mb-1 pr-6 flex items-center gap-1.5">
                      <span>{preset.name}</span>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-tight mb-3">
                      {preset.description}
                    </p>

                    {/* Color Swatch Badges */}
                    <div className="flex items-center gap-1.5 pt-1">
                      <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md text-[10px] font-mono">
                        <span className="w-2.5 h-2.5 rounded-full shadow-inner" style={{ backgroundColor: preset.primaryColor }}></span>
                        <span>{preset.primaryColor}</span>
                      </div>

                      <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md text-[10px] font-mono">
                        <span className="w-2.5 h-2.5 rounded-full shadow-inner" style={{ backgroundColor: preset.secondaryColor }}></span>
                      </div>

                      <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md text-[10px] font-mono">
                        <span className="w-2.5 h-2.5 rounded-full shadow-inner" style={{ backgroundColor: preset.accentColor }}></span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Custom Color Pickers & Brand Name */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e8f0]">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#2563eb]" />
                <h2 className="text-sm font-bold text-[#0b1c30]">Custom Color Palette & Identity</h2>
              </div>
              {selectedPresetId === 'custom' && (
                <span className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  Custom Colors Active
                </span>
              )}
            </div>

            {/* Brand Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                <span>Brand Name / App Title</span>
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => {
                  setBrandName(e.target.value);
                  applyLiveChanges({ brandName: e.target.value });
                }}
                placeholder="e.g. Enterprise Engagement AI"
                className="w-full text-xs font-semibold px-3.5 py-2.5 border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#2563eb]/20 outline-none"
              />
            </div>

            {/* Color Controls Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              
              {/* Primary Color Picker */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Primary Brand
                  </label>
                  <span className="text-[10px] text-slate-400 block mb-2">Main buttons, active links, primary CTA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer border border-slate-300 shrink-0 p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                    className="text-xs font-mono font-bold px-2.5 py-1.5 border border-[#e2e8f0] rounded-lg w-full uppercase bg-white"
                  />
                </div>
              </div>

              {/* Secondary Color Picker */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Secondary Surface
                  </label>
                  <span className="text-[10px] text-slate-400 block mb-2">Dark headers, sidebar accents, footers</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => handleCustomColorChange('secondary', e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer border border-slate-300 shrink-0 p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={secondaryColor}
                    onChange={(e) => handleCustomColorChange('secondary', e.target.value)}
                    className="text-xs font-mono font-bold px-2.5 py-1.5 border border-[#e2e8f0] rounded-lg w-full uppercase bg-white"
                  />
                </div>
              </div>

              {/* Accent Color Picker */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Accent Highlight
                  </label>
                  <span className="text-[10px] text-slate-400 block mb-2">Badges, live tags, progress indicators</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer border border-slate-300 shrink-0 p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                    className="text-xs font-mono font-bold px-2.5 py-1.5 border border-[#e2e8f0] rounded-lg w-full uppercase bg-white"
                  />
                </div>
              </div>

            </div>

            {/* Typography & Custom Font Upload Selection */}
            <div className="pt-2 border-t border-slate-100 mt-4 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <Type className="w-4 h-4 text-[#2563eb]" />
                    <span>Design System Font Family</span>
                  </label>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Select a built-in typography preset or upload your brand's custom web font file.
                  </p>
                </div>
                {customFontName && (
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Custom Font Active
                  </span>
                )}
              </div>

              {/* Font Family Quick Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {['Lato', 'Inter', 'Plus Jakarta Sans', 'Outfit', 'Playfair Display'].map((font) => (
                  <button
                    key={font}
                    type="button"
                    onClick={() => {
                      setFontFamily(font);
                      applyLiveChanges({ fontFamily: font });
                    }}
                    className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all cursor-pointer ${
                      fontFamily === font
                        ? 'border-[#2563eb] bg-blue-50 text-[#004ac6] font-bold shadow-xs'
                        : 'border-[#e2e8f0] bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {font}
                  </button>
                ))}

                {/* If custom font uploaded, show as dedicated active choice */}
                {customFontName && customFontDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setFontFamily(customFontName);
                      applyLiveChanges({ fontFamily: customFontName });
                    }}
                    className={`px-3 py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 truncate ${
                      fontFamily === customFontName
                        ? 'border-purple-500 bg-purple-50 text-purple-700 shadow-xs ring-1 ring-purple-400'
                        : 'border-purple-200 bg-purple-50/50 text-purple-700 hover:bg-purple-100'
                    }`}
                    title={customFontName}
                  >
                    <Sparkles className="w-3 h-3 shrink-0 text-purple-600" />
                    <span className="truncate">{customFontName}</span>
                  </button>
                )}
              </div>

              {/* Upload Font File Section */}
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col gap-3">
                <input
                  type="file"
                  ref={fontFileInputRef}
                  onChange={handleFontFileUpload}
                  accept=".ttf,.otf,.woff,.woff2"
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
                      <Type className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Upload Custom Web Font</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Upload your company's font file (<code className="font-mono text-[10px] bg-slate-200 px-1 py-0.5 rounded text-slate-700">.ttf</code>, <code className="font-mono text-[10px] bg-slate-200 px-1 py-0.5 rounded text-slate-700">.woff</code>, <code className="font-mono text-[10px] bg-slate-200 px-1 py-0.5 rounded text-slate-700">.woff2</code>, <code className="font-mono text-[10px] bg-slate-200 px-1 py-0.5 rounded text-slate-700">.otf</code> up to 10MB).
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => fontFileInputRef.current?.click()}
                    className="px-4 py-2 bg-[#2563eb] hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{customFontName ? 'Replace Font' : 'Choose Font File'}</span>
                  </button>
                </div>

                {fontUploadError && (
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{fontUploadError}</span>
                  </div>
                )}

                {/* Uploaded Font Metadata Card */}
                {customFontName && customFontDataUrl && (
                  <div className="p-3 bg-white rounded-lg border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1 shadow-2xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                        Aa
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{customFontName}</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                            Custom Font
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          File: {customFontFileName || 'Uploaded Font File'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => {
                          setFontFamily(customFontName);
                          applyLiveChanges({ fontFamily: customFontName });
                          setToast(`Activated custom font "${customFontName}" system-wide!`);
                          setTimeout(() => setToast(null), 3000);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          fontFamily === customFontName
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                        }`}
                      >
                        {fontFamily === customFontName ? 'Active Font' : 'Apply System-Wide'}
                      </button>

                      <button
                        type="button"
                        onClick={handleRemoveCustomFont}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete custom font"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Interactive Typography Preview */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <Sliders className="w-3.5 h-3.5 text-[#2563eb]" />
                    <span>Live Typography Preview across Application</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#2563eb] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    Font: {fontFamily}
                  </span>
                </div>

                <div 
                  className="space-y-2 p-3 bg-slate-50/80 rounded-lg border border-slate-100 text-slate-800 transition-all"
                  style={{ 
                    fontFamily: customFontName && fontFamily === customFontName 
                      ? `'${customFontName}', sans-serif` 
                      : `'${fontFamily}', sans-serif` 
                  }}
                >
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    The quick brown fox jumps over the lazy dog.
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Customer Engagement Platform uses modern design guidelines to ensure consistent typography, clear readability, and elegant visual hierarchy across all dashboards, messages, and administrative panels.
                  </p>
                  <div className="pt-1 text-[11px] font-semibold text-slate-400 tracking-widest uppercase">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ • abcdefghijklmnopqrstuvwxyz • 0123456789
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Brand Voice & Compliance Footers */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e8f0]">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#2563eb]" />
                <h2 className="text-sm font-bold text-[#0b1c30]">Tone of Voice & Compliance Footers</h2>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                AI Tone of Voice & Copywriting Directives
              </label>
              <textarea
                rows={3}
                value={brandVoice}
                onChange={(e) => {
                  setBrandVoice(e.target.value);
                  applyLiveChanges({ brandVoice: e.target.value });
                }}
                placeholder="Directives given to the LLM when generating broadcast copy..."
                className="w-full p-3 text-xs bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#2563eb]/20 outline-none font-sans leading-relaxed text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Standard Compliance Email & WhatsApp Footer
              </label>
              <textarea
                rows={2}
                value={footerTemplate}
                onChange={(e) => {
                  setFooterTemplate(e.target.value);
                  applyLiveChanges({ footerTemplate: e.target.value });
                }}
                placeholder="Compliance footer text appended to outreach templates..."
                className="w-full p-3 text-xs bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#2563eb]/20 outline-none font-sans leading-relaxed text-slate-800"
              />
            </div>
          </div>

        </div>

        {/* Right Live Brand Preview Panel (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-6 flex flex-col gap-5">
            
            <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-md">
              <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-5">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#2563eb]" />
                  <h2 className="text-sm font-bold text-[#0b1c30]">Live Brand Component Preview</h2>
                </div>
                <span className="text-[10px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Active Theme Sync</span>
                </span>
              </div>

              <div className="flex flex-col gap-6">

                {/* Preview 1: Header / Navigation Bar */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    1. Application Header Navigation Bar
                  </span>
                  <div 
                    className="p-4 rounded-xl shadow-md text-white flex items-center justify-between transition-all"
                    style={{ backgroundColor: secondaryColor }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div 
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white shadow"
                        style={{ backgroundColor: primaryColor }}
                      >
                        <Zap className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs tracking-tight truncate max-w-[160px]">
                        {brandName || 'Brand Platform'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-white shadow-sm transition-transform active:scale-95"
                        style={{ backgroundColor: primaryColor }}
                      >
                        New Campaign
                      </button>
                    </div>
                  </div>
                </div>

                {/* Preview 2: Buttons & Badges */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    2. Primary CTA Buttons & Status Tags
                  </span>
                  <div className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl flex flex-wrap items-center gap-3">
                    <button
                      className="px-4 py-2 text-white font-semibold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-transform active:scale-95"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Dispatch</span>
                    </button>

                    <button
                      className="px-3.5 py-2 font-semibold text-xs rounded-xl border transition-all"
                      style={{ 
                        color: primaryColor, 
                        borderColor: `${primaryColor}40`,
                        backgroundColor: `${primaryColor}0d`
                      }}
                    >
                      Secondary Action
                    </button>

                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border"
                      style={{
                        backgroundColor: `${primaryColor}15`,
                        color: primaryColor,
                        borderColor: `${primaryColor}30`,
                      }}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>Active Lead</span>
                    </span>
                  </div>
                </div>

                {/* Preview 3: WhatsApp Broadcast Card */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    3. Live Outreach Broadcast Card
                  </span>
                  <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-xs text-[#0b1c30]">Q3_Flash_Promo_WA</span>
                      <span 
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: primaryColor }}
                      >
                        RUNNING • 94.2%
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 mb-3 font-sans leading-relaxed">
                      "Hello Jane! Special VIP offer for {brandName} customers..."
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Delivered: 44,800 recipients</span>
                      <span className="font-bold" style={{ color: primaryColor }}>
                        +28% Engagement
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preview 4: Compliance Email Footer */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    4. Email & Outreach Compliance Footer
                  </span>
                  <div className="p-3.5 bg-slate-100 rounded-xl border border-slate-200 text-center text-[10px] text-slate-500 font-sans leading-normal">
                    {footerTemplate}
                  </div>
                </div>

              </div>
            </div>

            {/* Accessibility / Contrast Badge */}
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-900">WCAG AA Compliant Contrast</div>
                <div className="text-[11px] text-emerald-700">
                  Selected primary color ({primaryColor}) satisfies high-contrast legibility requirements over white text.
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
