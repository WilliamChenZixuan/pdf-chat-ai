"use client";

interface ResponseBoxProps {
  reply: string;
}

export default function ResponseBox({ reply }: ResponseBoxProps) {
  if (!reply) return null;

  return (
    <div className="bg-gray-50 border rounded-lg p-4">
      <p className="text-sm font-semibold text-gray-700 mb-1">AI Response</p>
      <p className="text-gray-800 whitespace-pre-wrap">{reply}</p>
    </div>
  );
}
