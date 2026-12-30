/** Three glowing rings spinning on different axes. Purely decorative. */
export default function Gyro({ size = 320, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`gy-scene ${className}`} aria-hidden="true">
      <div className="gy" style={{ ["--s" as string]: `${size}px` }}>
        <i /><i /><i />
      </div>
    </div>
  );
}
