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
      className={`bg-housr-green-dark rounded-full text-white cursor-pointer ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
