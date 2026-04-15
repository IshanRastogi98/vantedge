"use client";

import { useState, useRef } from "react";
import { Upload, FileSpreadsheet, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ingestRoadmapAction } from "@/actions/roadmap/ingestRoadmap";
import { cn } from "@/lib/utils";

/**
 * RoadmapUploader
 *
 * Drag-and-drop / file-input XLSX uploader.
 * Converts file to base64 client-side, sends to ingestRoadmapAction server action.
 *
 * @param {{ userId: string, onSuccess: (result: Object) => void }} props
 */
export function RoadmapUploader({ userId, onSuccess }) {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const inputRef = useRef(null);

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) validateAndSetFile(dropped);
  }

  function handleFileChange(e) {
    const f = e.target.files?.[0];
    if (f) validateAndSetFile(f);
  }

  function validateAndSetFile(f) {
    setError(null);
    if (!f.name.endsWith(".xlsx") && !f.name.endsWith(".xls")) {
      setError("Only .xlsx or .xls files are supported.");
      return;
    }
    if (f.size > 7 * 1024 * 1024) {
      setError("File must be under 7 MB.");
      return;
    }
    setFile(f);
    // Pre-fill title from filename
    if (!title) {
      setTitle(f.name.replace(/\.(xlsx|xls)$/i, ""));
    }
  }

  async function handleUpload() {
    if (!file || !title.trim()) {
      setError("Please provide a title and select an XLSX file.");
      return;
    }
    setUploading(true);
    setError(null);

    try {
      // Convert file to base64 on client
      const buffer = await file.arrayBuffer();
      const base64 = btoa(
        new Uint8Array(buffer).reduce((s, b) => s + String.fromCharCode(b), "")
      );

      const result = await ingestRoadmapAction(userId, title.trim(), base64);

      if (!result.success) {
        setError(result.error);
      } else {
        setSuccess(result.data);
        onSuccess?.(result.data);
      }
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  if (success) {
    return (
      <div className="glass-card p-10 flex flex-col items-center text-center gap-4">
        <div className="size-16 rounded-full gradient-primary flex items-center justify-center">
          <CheckCircle2 className="size-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Roadmap Created!</h3>
        <p className="text-muted-foreground text-sm">
          <strong className="text-foreground">{success.totalProblems}</strong> problems
          across <strong className="text-foreground">{success.topicCount}</strong> topics.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 space-y-5 max-w-lg mx-auto w-full">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-1">Upload Roadmap</h3>
        <p className="text-sm text-muted-foreground">
          Upload a 2-column XLSX file: <span className="font-mono text-primary">Topic | Problem</span>. Embedded hyperlinks in the Problem column are automatically extracted.
        </p>
      </div>

      {/* Title input */}
      <div>
        <label htmlFor="roadmap-title" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block">
          Roadmap Name
        </label>
        <Input
          id="roadmap-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. SDE Sheet 450"
          className="bg-muted/30 border-border/50 rounded-xl focus:border-primary"
        />
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 cursor-pointer transition-all duration-200",
          dragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : file
            ? "border-primary/50 bg-primary/5"
            : "border-border/60 hover:border-primary/40 hover:bg-muted/30"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={handleFileChange}
        />
        {file ? (
          <>
            <FileSpreadsheet className="size-10 text-primary" />
            <p className="text-sm font-medium text-foreground">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {(file.size / 1024).toFixed(1)} KB — click to change
            </p>
          </>
        ) : (
          <>
            <Upload className="size-10 text-muted-foreground/60" />
            <p className="text-sm font-medium text-foreground">
              Drag & drop or <span className="text-primary">browse</span>
            </p>
            <p className="text-xs text-muted-foreground">.xlsx or .xls · max 7 MB</p>
          </>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 text-destructive text-sm bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3">
          <AlertCircle className="size-4 mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      <Button
        onClick={handleUpload}
        disabled={!file || !title.trim() || uploading}
        className="w-full h-11 gradient-primary text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
      >
        {uploading ? (
          <>
            <Loader2 className="size-4 mr-2 animate-spin" />
            Uploading & Parsing…
          </>
        ) : (
          <>
            <Upload className="size-4 mr-2" />
            Create Roadmap
          </>
        )}
      </Button>
    </div>
  );
}
