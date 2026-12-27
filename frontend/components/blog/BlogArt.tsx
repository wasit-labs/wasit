/**
 * The drawing at the top of /blog, made for this page: a paper printer putting out a story,
 * a coin on its way to it and a check seal. Ink outlines on flat blocks; the colours are the
 * CSS variables of .blog-art (app/blog/blog.css), so it follows both themes.
 */
export function BlogArt() {
  return (
    <svg className="blog-art" viewBox="0 0 520 380" aria-hidden="true">
      {/* loose colour blocks behind */}
      <path className="ba-wash" d="M92 92 250 40l190 62 18 168-168 72-196-58z" />
      <path className="ba-soft" d="m52 318 70-24 96 10 110-20 148 26-84 30-128-6-118 14z" />

      {/* the printed page */}
      <g className="ba-line">
        <path className="ba-paper" d="M170 52 338 38l18 190-168 14z" />
        <path className="ba-blue" d="m190 72 126-11 4 46-126 11z" />
        <path fill="none" d="m197 138 116-10M199 158l96-8M201 178l110-10M203 198l70-6" />
      </g>

      {/* the printer */}
      <g className="ba-line">
        <path className="ba-ink" d="m116 236 64-30 210-16 44 34-60 34-208 16z" />
        <path className="ba-blue" d="m116 236 50 38 208-16v56l-208 18-50-38z" />
        <path className="ba-deep" d="m374 258 60-34v54l-60 36z" />
        <path className="ba-paper" d="m190 288 96-8v14l-96 8z" />
        <circle className="ba-yellow" cx="340" cy="290" r="9" />
        <path className="ba-paper" d="m188 224 166-13 12 16-166 14z" />
      </g>

      {/* a coin on its way */}
      <g className="ba-line">
        <circle className="ba-yellow" cx="92" cy="152" r="40" />
        <circle fill="none" cx="92" cy="152" r="27" />
        <path fill="none" d="m78 163 28-22M80 150l20-15M84 169l20-15" />
        <path fill="none" d="M44 196q-10 16-6 32M62 206q-6 10-4 22" />
      </g>

      {/* the check seal */}
      <g className="ba-line">
        <path className="ba-yellow" d="m420 62 16 20 26-2-2 26 20 17-20 17 2 26-26-2-16 20-17-20-26 2 2-26-20-17 20-17-2-26 26 2z" />
        <path fill="none" strokeWidth="9" d="m398 125 16 16 30-34" />
      </g>

      {/* sparks */}
      <path className="ba-line" fill="none" d="m128 62 14 22M162 36l4 24M104 92l22 10M466 200l26-6M460 226l20 14" />
    </svg>
  )
}
