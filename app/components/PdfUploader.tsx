"use client";

interface PdfUploaderProps {
  file: File | null;
  setFile: (file: File | null) => void;
}

export default function PdfUploader({ file, setFile }: PdfUploaderProps) {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
      <input
        type="file"
        accept="application/pdf"
        className="block w-full text-sm text-gray-600
          file:mr-4 file:py-2 file:px-4
          file:rounded-lg file:border-0
          file:text-sm file:font-semibold
          file:bg-gray-100 file:text-gray-700
          hover:file:bg-gray-200"
        onChange={(e) => {
          if (e.target.files) {
            setFile(e.target.files[0]);
          }
        }}
      />

      {file && (
        <p className="mt-2 text-sm text-gray-500">
          Uploaded: <span className="font-medium">{file.name}</span>
        </p>
      )}
    </div>
  );
}
