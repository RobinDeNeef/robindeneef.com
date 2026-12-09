type Props = {
  className?: string;
};

export default function SubstackSubscribe({ className = "" }: Props) {
  return (
    <div className={className}>
      <iframe
        src="https://robindeneef.substack.com/embed"
        title="Subscribe to Robin De Neef on Substack"
        className="w-full max-w-[480px] min-h-[150px] border-0 bg-transparent"
        scrolling="no"
      />
    </div>
  );
}