interface DividerProps {
  className?: string;
}

export default function Divider({ className = "" }: DividerProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="h-px flex-1 bg-[#2e2620]" />
      <div className="w-1 h-1 bg-[#c9a84c] rounded-full" />
      <div className="h-px flex-1 bg-[#2e2620]" />
    </div>
  );
}
