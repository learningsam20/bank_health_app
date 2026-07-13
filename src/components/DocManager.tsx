import React, { useState, useEffect } from "react";
import { SlideDoc } from "../types";
import { Download, Copy, Save, FileText, Check, Edit2, Play, ChevronLeft, ChevronRight, Eye, RefreshCw } from "lucide-react";

interface DocManagerProps {
  darkMode: boolean;
}

export default function DocManager({ darkMode }: DocManagerProps) {
  const [docs, setDocs] = useState<SlideDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch documents from server
  const fetchDocs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/docs");
      if (res.ok) {
        const data = await res.json();
        setDocs(data);
        if (data.length > 0) {
          setEditorContent(data[activeSlideIndex]?.content || "");
        }
      }
    } catch (err) {
      console.error("Error fetching docs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  // Update editor when active slide changes
  useEffect(() => {
    if (docs[activeSlideIndex]) {
      setEditorContent(docs[activeSlideIndex].content);
    }
  }, [activeSlideIndex, docs]);

  const activeDoc = docs[activeSlideIndex];

  // Save the current slide edits to disk
  const handleSave = async () => {
    if (!activeDoc) return;
    setSaving(true);
    setSaveSuccess(false);
    try {
      const res = await fetch(`/api/docs/${activeDoc.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editorContent })
      });
      if (res.ok) {
        // Update local docs list
        const updatedDocs = [...docs];
        updatedDocs[activeSlideIndex] = { ...activeDoc, content: editorContent };
        setDocs(updatedDocs);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Error saving slide:", err);
    } finally {
      setSaving(false);
    }
  };

  // Copy current slide markdown to clipboard
  const handleCopyCurrent = () => {
    if (!activeDoc) return;
    navigator.clipboard.writeText(editorContent);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Download slide as .md file
  const handleDownloadCurrent = () => {
    if (!activeDoc) return;
    const blob = new Blob([editorContent], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", activeDoc.id);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Copy complete combined deck to clipboard
  const handleCopyAll = () => {
    const combined = docs.map(d => d.content).join("\n\n---\n\n");
    navigator.clipboard.writeText(combined);
    alert("Full slide deck content copied! You can now paste this directly into your PPT generator or markdown viewer.");
  };

  // Render markdown helper (without external libraries for maximum safety)
  const renderSimpleMarkdown = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith("# ")) {
        return <h1 key={idx} className="text-2xl sm:text-3xl font-extrabold text-indigo-500 mt-6 mb-4">{line.replace("# ", "")}</h1>;
      }
      if (line.startsWith("## ")) {
        return <h2 key={idx} className="text-lg sm:text-xl font-bold text-slate-300 mt-5 mb-3 border-b border-slate-700/50 pb-1">{line.replace("## ", "")}</h2>;
      }
      if (line.startsWith("### ")) {
        return <h3 key={idx} className="text-base font-bold text-slate-400 mt-4 mb-2">{line.replace("### ", "")}</h3>;
      }
      // Lists
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const itemText = line.replace(/^[\*\-]\s+/, "");
        return (
          <li key={idx} className="ml-5 list-disc text-sm text-slate-300 mb-1.5 leading-relaxed">
            {formatBoldText(itemText)}
          </li>
        );
      }
      // Table rows
      if (line.startsWith("|")) {
        if (line.includes("---")) return null; // skip separators
        const cells = line.split("|").map(c => c.trim()).filter(c => c !== "");
        return (
          <div key={idx} className="grid grid-cols-3 gap-4 py-2 border-b border-slate-800 text-xs text-slate-300">
            {cells.map((cell, cidx) => (
              <div key={cidx} className={cidx === 0 ? "font-bold text-slate-200" : ""}>{cell}</div>
            ))}
          </div>
        );
      }
      // Regular paragraphs
      if (line.trim() === "") return <div key={idx} className="h-2" />;
      return (
        <p key={idx} className="text-sm text-slate-300 leading-relaxed mb-3">
          {formatBoldText(line)}
        </p>
      );
    });
  };

  // Format double asterisk bold formatting
  const formatBoldText = (text: string) => {
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, index) => {
      // Odd indices are the captured bold texts
      if (index % 2 === 1) {
        return <strong key={index} className="text-indigo-400 font-bold">{part}</strong>;
      }
      return part;
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <RefreshCw className="w-8 h-8 animate-spin text-indigo-500" />
        <p className="text-sm font-mono text-slate-500">Loading master deck resources...</p>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full rounded-2xl border ${darkMode ? "bg-[#151F32] border-[#1E293B]" : "bg-white border-slate-200"} overflow-hidden shadow-md`}>
      {/* Top Deck Control Panel */}
      <div className={`p-4 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${darkMode ? "bg-[#1B2942]/40 border-[#1E293B]" : "bg-slate-50/50 border-slate-100"}`}>
        <div>
          <h2 className="text-base font-bold flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-500" />
            <span>PPT Deck Master Document Builder</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Review, revise, and download the 16 slides of your MSME credit intelligence deck.
          </p>
        </div>

        <button
          onClick={handleCopyAll}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow transition-all flex items-center space-x-1.5 self-stretch sm:self-auto justify-center"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Copy Complete PPT Source</span>
        </button>
      </div>

      {/* Slide Navigator & Editor split layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Hand list of Slide titles */}
        <div className={`w-full lg:w-72 border-r p-4 overflow-y-auto ${darkMode ? "border-[#1E293B] bg-[#0E1522]" : "border-slate-200 bg-slate-50/30"}`}>
          <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider mb-3">
            Deck Slide Index ({docs.length} slides)
          </p>
          <div className="space-y-1">
            {docs.map((doc, idx) => (
              <button
                key={doc.id}
                onClick={() => {
                  setActiveSlideIndex(idx);
                  setIsEditing(false);
                }}
                className={`w-full text-left p-2.5 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-all ${
                  activeSlideIndex === idx
                    ? `${darkMode ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-600 font-bold"}`
                    : `${darkMode ? "text-slate-400 hover:bg-[#151F32] hover:text-slate-200" : "text-slate-600 hover:bg-slate-100"}`
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] ${
                  activeSlideIndex === idx
                    ? `${darkMode ? "bg-white/20" : "bg-indigo-200"}`
                    : `${darkMode ? "bg-slate-800 text-slate-500" : "bg-slate-200 text-slate-500"}`
                }`}>
                  {idx + 1}
                </span>
                <span className="truncate">{doc.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Hand Slide Viewer or Editor Workspace */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {activeDoc ? (
            <>
              {/* Slide Actions Toolbar */}
              <div className={`px-6 py-3 border-b flex justify-between items-center ${darkMode ? "border-[#1E293B] bg-[#121B2A]" : "border-slate-200 bg-slate-50/20"}`}>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-500/10 rounded-md">
                    Slide {activeSlideIndex + 1} of {docs.length}
                  </span>
                  <span className="text-xs text-slate-500 truncate max-w-[150px] sm:max-w-xs">{activeDoc.id}</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`p-2 rounded-xl border text-xs transition-all flex items-center space-x-1 ${
                      isEditing
                        ? `${darkMode ? "bg-slate-800 border-indigo-500 text-indigo-400" : "bg-slate-100 border-indigo-500 text-indigo-600"}`
                        : `${darkMode ? "bg-[#1E293B] border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"}`
                    }`}
                  >
                    {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
                    <span>{isEditing ? "View Preview" : "Edit Source"}</span>
                  </button>

                  <button
                    onClick={handleCopyCurrent}
                    className={`p-2 rounded-xl border text-xs transition-all flex items-center justify-center ${
                      darkMode ? "bg-[#1E293B] border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                    title="Copy Markdown Source"
                  >
                    {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={handleDownloadCurrent}
                    className={`p-2 rounded-xl border text-xs transition-all flex items-center justify-center ${
                      darkMode ? "bg-[#1E293B] border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                    title="Download .md file"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Working Area: Preview or Editor */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#0B0F19]">
                {isEditing ? (
                  <div className="h-full flex flex-col space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-mono text-slate-400">MARKDOWN WRITER</label>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold shadow transition-all flex items-center space-x-1"
                      >
                        {saving ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                        <span>{saveSuccess ? "Saved!" : "Save Slide Edits"}</span>
                      </button>
                    </div>
                    <textarea
                      value={editorContent}
                      onChange={(e) => setEditorContent(e.target.value)}
                      className="w-full flex-1 p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs sm:text-sm outline-none focus:border-indigo-500 resize-none min-h-[300px]"
                    />
                  </div>
                ) : (
                  <div className="max-w-2xl mx-auto rounded-2xl bg-[#151F32]/60 p-6 sm:p-8 border border-[#1E293B] shadow-lg relative overflow-hidden">
                    {/* Visual Slide background card details */}
                    <div className="absolute top-0 right-0 p-4 opacity-10 font-bold font-mono text-8xl text-slate-500 select-none pointer-events-none">
                      {activeSlideIndex + 1}
                    </div>
                    <div className="relative">
                      {renderSimpleMarkdown(editorContent)}
                    </div>
                  </div>
                )}
              </div>

              {/* Slide Bottom Pagination Controls */}
              <div className={`p-4 border-t flex justify-between items-center ${darkMode ? "border-[#1E293B] bg-[#0E1522]" : "border-slate-200 bg-slate-50/20"}`}>
                <button
                  disabled={activeSlideIndex === 0}
                  onClick={() => {
                    setActiveSlideIndex(prev => prev - 1);
                    setIsEditing(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-1 disabled:opacity-30 ${
                    darkMode ? "bg-[#1E293B] border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Slide</span>
                </button>

                <span className="text-xs text-slate-500 font-mono">
                  Slide {activeSlideIndex + 1} of {docs.length}
                </span>

                <button
                  disabled={activeSlideIndex === docs.length - 1}
                  onClick={() => {
                    setActiveSlideIndex(prev => prev + 1);
                    setIsEditing(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-1 disabled:opacity-30 ${
                    darkMode ? "bg-[#1E293B] border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>Next Slide</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8 font-mono">
              <p>No Slide Selected</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
