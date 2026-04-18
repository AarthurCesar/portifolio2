interface DeviceMockupProps {
  type: 'desktop' | 'mobile'
  image: string
  alt: string
}

export function DeviceMockup({ type, image, alt }: DeviceMockupProps) {
  if (type === 'mobile') {
    return (
      <div className="relative mx-auto" style={{ width: 200 }}>
        {/* Phone frame */}
        <div className="relative bg-slate-800 rounded-[2.5rem] p-[10px] border-2 border-slate-600 shadow-2xl">
          {/* Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-slate-900 rounded-full z-10" />
          {/* Screen */}
          <div className="rounded-[2rem] overflow-hidden bg-black" style={{ aspectRatio: '9/19' }}>
            {image ? (
              <img src={image} alt={alt} className="w-full h-full object-cover object-top" />
            ) : (
              <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                <span className="text-slate-600 text-xs text-center px-2">Screenshot Mobile</span>
              </div>
            )}
          </div>
          {/* Home indicator */}
          <div className="flex justify-center mt-2">
            <div className="w-16 h-1 bg-slate-600 rounded-full" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full">
      {/* Browser chrome */}
      <div className="bg-slate-800 rounded-t-xl px-3 py-2 border border-slate-700 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 bg-slate-900 rounded px-3 py-0.5 text-xs text-slate-500">
          https://portfolio.dev
        </div>
      </div>
      {/* Screen */}
      <div className="border border-t-0 border-slate-700 rounded-b-xl overflow-hidden bg-black" style={{ aspectRatio: '16/9' }}>
        {image ? (
          <img src={image} alt={alt} className="w-full h-full object-cover object-top" />
        ) : (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center">
            <span className="text-slate-600 text-sm">Screenshot Desktop</span>
          </div>
        )}
      </div>
    </div>
  )
}
