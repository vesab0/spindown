export default function LabelValue({ label, value, light = false }) {
  return (
    <div className="font-akshar text-[22px]">
      <div className="font-bold text-white">{label}</div>
      <div className={`font-normal ${light ? 'text-white/90' : 'text-white/60'}`}>{value}</div>
    </div>
  )
}