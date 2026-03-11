interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  helper?: string;
  onChange: (value: number) => void;
  formatValue?: (v: number) => string;
}

export default function SliderInput({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  helper,
  onChange,
  formatValue,
}: SliderInputProps) {
  const display = formatValue ? formatValue(value) : `${value}${unit}`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white/80">{label}</label>
        <span className="text-sm font-semibold text-brand-accent tabular-nums">{display}</span>
      </div>
      {helper && <p className="text-xs text-white/40">{helper}</p>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1 accent-brand-accent"
        style={{
          background: `linear-gradient(to right, #3cff5a ${((value - min) / (max - min)) * 100}%, #2a2d32 ${((value - min) / (max - min)) * 100}%)`
        }}
      />
      <div className="flex justify-between text-xs text-white/30">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
}
