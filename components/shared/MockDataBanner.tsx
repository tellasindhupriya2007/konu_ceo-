export default function MockDataBanner() {
  return (
    <div className="flex items-center gap-2.5 px-5 py-2 bg-amber-50 border-b border-amber-100 text-xs text-amber-700">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
      <span className="font-medium">Mock data</span>
      <span className="text-amber-500">·</span>
      <span className="text-amber-600">All figures are synthetic. No real KONU business data is shown until source connectors are validated.</span>
    </div>
  );
}
