interface BadgeProps {
  children: React.ReactNode;
  color?: "gray" | "green" | "amber" | "red" | "blue" | "indigo" | "purple" | "orange" | "rose" | "teal";
  className?: string;
}

const colors = {
  gray:   "bg-gray-100 text-gray-700",
  green:  "bg-green-100 text-green-800",
  amber:  "bg-amber-100 text-amber-800",
  red:    "bg-red-100 text-red-800",
  blue:   "bg-blue-100 text-blue-800",
  indigo: "bg-indigo-100 text-indigo-800",
  purple: "bg-purple-100 text-purple-800",
  orange: "bg-orange-100 text-orange-800",
  rose:   "bg-rose-100 text-rose-800",
  teal:   "bg-teal-100 text-teal-800",
};

export function Badge({ children, color = "gray", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}
