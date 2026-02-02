"use client";

interface QuickActionsProps {
  onSelect: (prompt: string) => void;
  disabled: boolean;
}

const actions = [
  { label: "Summarise", prompt: "Summarise this document." },
  { label: "Key Points", prompt: "List the key points from this document." },
  { label: "Action Items", prompt: "Extract action items from this document." },
];

export default function QuickActions({
  onSelect,
  disabled,
}: QuickActionsProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => onSelect(action.prompt)}
          disabled={disabled}
          className={`px-3 py-1.5 rounded-full text-sm font-medium border transition
            ${
              disabled
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-white hover:bg-gray-100 text-gray-700"
            }`}
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}
