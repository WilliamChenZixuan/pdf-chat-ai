"use client";

interface QuestionInputProps {
  input: string;
  setInput: (value: string) => void;
}

export default function QuestionInput({
  input,
  setInput,
}: QuestionInputProps) {
  return (
    <textarea
      rows={4}
      className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Ask a question about the PDF..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
}
