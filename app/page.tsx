"use client";
import { useState } from "react";

import PdfUploader from "./components/PdfUploader";
import QuestionInput from "./components/QuestionInput";
import SubmitButton from "./components/SubmitButton";
import ResponseBox from "./components/ResponseBox";
import QuickActions from "./components/QuickActions";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(promptOverride?: string) {
    const question = promptOverride ?? input;

    if (!file) {
      setReply("Please upload a PDF first ❌");
      return;
    }

    if (!question.trim()) {
      setReply("Please enter a question ❌");
      return;
    }

    setLoading(true);
    setReply("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("question", question);

      const res = await fetch("/api/pdf-chat", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setReply(data.reply);
    } catch (err) {
      console.error(err);
      setReply("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  }

  function handleQuickAction(prompt: string) {
    setInput(prompt);
    sendMessage(prompt);
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">
          PDF Chat Assistant
        </h1>

        <PdfUploader file={file} setFile={setFile} />

        <QuickActions
          onSelect={handleQuickAction}
          disabled={loading || !file}
        />

        <QuestionInput input={input} setInput={setInput} />

        <SubmitButton
          loading={loading}
          disabled={loading || !file || !input.trim()}
          onClick={() => sendMessage()}
        />

        <ResponseBox reply={reply} />
      </div>
    </main>
  );
}
