import { useEffect, useState } from "react";
import { Button } from "../../../../components/common/Button.jsx";

export function DriverUploadField({
  label,
  accept,
  file,
  onFileChange,
  hint,
  required = false,
}) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;
    onFileChange(selectedFile);
  };

  const onDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const onDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFile(droppedFile);
    }
  };

  const fieldId = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="space-y-3 text-sm">
      <div className="flex items-center justify-between">
        <label className="font-semibold text-(--color-text-primary)">{label}</label>
        {required && <span className="text-xs font-medium text-(--color-primary)">Required</span>}
      </div>

      <label
        htmlFor={fieldId}
        className="group block rounded-3xl border border-dashed border-(--color-border) bg-(--color-surface) px-4 py-6 text-center transition hover:border-(--color-primary) hover:bg-white"
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={`${label} preview`}
            className="mx-auto mb-4 h-32 w-full max-w-xs rounded-3xl object-cover"
          />
        ) : (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-(--color-text-primary)">
              Drag & drop or browse
            </p>
            <p className="text-xs text-(--color-text-secondary)">
              {hint || "PNG, JPG, PDF. Max 10MB."}
            </p>
          </div>
        )}

        <input
          id={fieldId}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(event) => {
            handleFile(event.target.files?.[0]);
          }}
        />

        <div className="mt-5 flex justify-center">
          <Button type="button" variant="outline" className="px-5 py-3">
            Browse file
          </Button>
        </div>
      </label>

      {file && (
        <p className="text-xs text-(--color-text-secondary)">{file.name}</p>
      )}
    </div>
  );
}
