type FilterButtonProps = {
  onClick?: () => void;
  text: string;
  className?: string;
};

export default function FilterButton({
  onClick,
  text,
  className,
}: FilterButtonProps) {
  return (
    <button
      className={`bg-black rounded-full border border-gray-400 text-white cursor-pointer px-4 py-1 ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
