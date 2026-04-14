// ✅ Pure HTML details/summary accordion — No JS needed, SEO-friendly
// Content is in the DOM for Google to read. Collapsed by default (no `open` attr).

interface FaqItem {
  q: string
  a: string
}

interface FaqAccordionProps {
  items: FaqItem[]
  className?: string
}

export default function FaqAccordion({ items, className = '' }: FaqAccordionProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <details
          key={i}
          className="group border border-slate-200 rounded-xl overflow-hidden bg-white"
        >
          <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none select-none hover:bg-slate-50 transition-colors duration-200">
            <span className="font-semibold text-slate-800 font-['Poppins'] text-sm sm:text-base pr-4">
              {item.q}
            </span>
            {/* Plus / minus icon via CSS — no JS */}
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-lg transition-transform duration-200 group-open:bg-blue-700 group-open:text-white group-open:border-blue-700">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:block">−</span>
            </span>
          </summary>
          <div className="px-5 pb-5 pt-2 border-t border-slate-100">
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
