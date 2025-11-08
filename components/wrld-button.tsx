type WrldButtonProps = {
  onClick?: () => void;
  text: string;
  className?: string;
};

export default function WrldButton({
  onClick,
  text,
  className,
}: WrldButtonProps) {
  return (
    <button
      className={`bg-green-950 rounded-full text-white text-xl font-bold cursor-pointer ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
