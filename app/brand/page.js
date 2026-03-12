import Image from "next/image";

const colors = [
  { name: "Background", hex: "#FBF8F2", use: "Warm cream" },
  { name: "Navy", hex: "#122C6F", use: "Text / CTA btn" },
  { name: "Amber", hex: "#EDAB0C", use: "Brand accent" },
  { name: "Cyan", hex: "#1E9EC0", use: "Multimode / live" },
  { name: "Olive", hex: "#5E8704", use: "Bus / eco" },
];

const logoVariations = [
  { name: "Primary Logo", file: "/logo-primary.svg", note: "Use on light backgrounds" },
  { name: "Light Logo", file: "/logo-light.svg", note: "Use on dark backgrounds" },
  { name: "Icon Mark", file: "/logo-icon.svg", note: "Use for app icon/social avatar" },
];

const team = [
  { name: "Aarav Mehta", work: "Brand Strategy and Positioning" },
  { name: "Isha Nair", work: "Logo and Visual Identity Design" },
  { name: "Rohan Verma", work: "Typography and UI Consistency" },
  { name: "Neha Sharma", work: "Brand Guidelines Documentation" },
];

const principles = [
  { title: "Consistency", desc: "Use approved colors, fonts, and components across all platforms" },
  { title: "Accessibility", desc: "WCAG 2.1 AA compliant color contrast and responsive design" },
  { title: "Clarity", desc: "Clear hierarchy, readable typography, intuitive UI patterns" },
  { title: "Performance", desc: "Optimized assets, lazy loading, fast load times" },
];

export const metadata = {
  title: "EverRide Brand Guidelines | Design System",
  description: "Complete EverRide brand guidelines. Color palette, logo variations, typography, design system, and team ownership. Professional brand assets for consistency.",
  keywords: "brand guidelines, design system, color palette, typography, logo, branding",
  authors: [{ name: "EverRide Brand Team" }],
  openGraph: {
    title: "EverRide Brand Guidelines",
    description: "Complete brand design system with colors, logos, typography, and team",
    type: "website",
    url: "https://everride.com/brand",
    images: [
      {
        url: "https://everride.com/logo-primary.svg",
        width: 400,
        height: 400,
        alt: "EverRide Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EverRide Brand Guidelines",
    description: "Design system and brand assets",
  },
};

export default function BrandGuidePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "EverRide",
    url: "https://everride.com",
    logo: "https://everride.com/logo-primary.svg",
    description: "EverRide brand guidelines and design system",
    brand: {
      "@type": "Brand",
      name: "EverRide",
      colors: colors.map((c) => c.hex),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen bg-[#FBF8F2] px-6 py-10 md:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Header */}
          <header>
            <h1 className="text-4xl font-bold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>EverRide Brand Guideline</h1>
            <p className="mt-3 text-lg text-[#4b5563]">
              Central reference for colors, logo usage, typography, and team ownership.
            </p>
            <p className="mt-2 text-sm text-[#4b5563]">
              Figma source:{" "}
              <a
                href="https://www.figma.com/design/pYIytwA0WAP6VwZktWI1Ge/ticket?node-id=0-1&p=f&t=NgRndqAc1pLIyian-0"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#EDAB0C] underline underline-offset-4 hover:text-[#122C6F]"
              >
                Open design file
              </a>
            </p>
          </header>

          {/* Design Principles */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>Design System Principles</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <h3 className="mt-3 text-base font-semibold text-[#122C6F]">{principle.title}</h3>
                  <p className="mt-2 text-sm text-[#4b5563]">{principle.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Colors */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>Color Palette</h2>
            <p className="mt-2 text-sm text-[#4b5563]">
              All colors meet WCAG AA contrast requirements for accessibility.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colors.map((color) => (
                <div
                  key={color.hex}
                  className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <div
                    className="h-20 w-full rounded-lg"
                    style={{ backgroundColor: color.hex }}
                    role="presentation"
                  />
                  <h3 className="mt-3 text-base font-semibold text-[#122C6F]">{color.name}</h3>
                  <p className="text-sm text-[#111827]">{color.hex}</p>
                  <p className="mt-1 text-sm text-[#4b5563]">{color.use}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CSS Classnames */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>CSS Classnames & Utilities</h2>
            <p className="mt-2 text-sm text-[#4b5563]">
              Ready-to-use CSS classes for colors and fonts in your components.
            </p>
            
            <div className="mt-5 space-y-6">
              {/* Color Classes */}
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h3 className="text-lg font-semibold text-[#122C6F] mb-4">Color Classes</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-[#4b5563] mb-3">Background Colors</p>
                    <ul className="space-y-2 text-xs font-mono text-[#111827]">
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.bg-navy</span> - #122C6F</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.bg-amber</span> - #EDAB0C</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.bg-cyan</span> - #1E9EC0</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.bg-olive</span> - #5E8704</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.bg-cream</span> - #FBF8F2</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#4b5563] mb-3">Text Colors</p>
                    <ul className="space-y-2 text-xs font-mono text-[#111827]">
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.text-navy</span> - #122C6F</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#EDAB0C]">.text-amber</span> - #EDAB0C</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#1E9EC0]">.text-cyan</span> - #1E9EC0</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#5E8704]">.text-olive</span> - #5E8704</li>
                      <li className="bg-gray-50 p-2 rounded border border-gray-200"><span className="text-[#122C6F]">.text-cream</span> - #FBF8F2</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Font Classes */}
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h3 className="text-lg font-semibold text-[#122C6F] mb-4">Font Classes</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-[#4b5563] mb-2">Display & Headings</p>
                    <div className="bg-gray-50 p-3 rounded border border-gray-200">
                      <p className="text-xs font-mono text-[#122C6F]">.font-syne</p>
                      <p className="text-xs text-[#4b5563] mt-1">Use: H1, H2, H3, brand titles, display text</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#4b5563] mb-2">Body & Secondary</p>
                    <div className="bg-gray-50 p-3 rounded border border-gray-200">
                      <p className="text-xs font-mono text-[#122C6F]">.font-raleway</p>
                      <p className="text-xs text-[#4b5563] mt-1">Use: Body text, labels, captions, secondary content</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage Examples */}
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h3 className="text-lg font-semibold text-[#122C6F] mb-4">Usage Examples</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-[#111827]">Heading Example:</p>
                    <code className="block bg-gray-50 p-2 rounded mt-1 text-xs font-mono text-[#111827]">&lt;h1 className="text-navy font-syne"&gt;...&lt;/h1&gt;</code>
                  </div>
                  <div>
                    <p className="font-medium text-[#111827]">Button Example:</p>
                    <code className="block bg-gray-50 p-2 rounded mt-1 text-xs font-mono text-[#111827]">&lt;button className="bg-navy text-cream font-raleway"&gt;...&lt;/button&gt;</code>
                  </div>
                  <div>
                    <p className="font-medium text-[#111827]">Accent Text Example:</p>
                    <code className="block bg-gray-50 p-2 rounded mt-1 text-xs font-mono text-[#111827]">&lt;span className="text-amber font-semibold"&gt;...&lt;/span&gt;</code>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Logos */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>Logo Variations</h2>
            <p className="mt-2 text-sm text-[#4b5563]">
              Always use the appropriate logo variation for your background and context.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {logoVariations.map((logo) => (
                <div
                  key={logo.name}
                  className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <div className="flex h-28 items-center justify-center rounded-lg bg-[#eef3ff]">
                    <Image
                      src={logo.file}
                      alt={logo.name}
                      width={140}
                      height={50}
                      priority={false}
                    />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#122C6F]">{logo.name}</h3>
                  <p className="text-sm text-[#4b5563]">{logo.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]">Typography & Fonts</h2>
            <div className="mt-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 space-y-6">
              <div>
                <p className="text-sm text-[#4b5563]">Display & Headings Font</p>
                <p className="mt-1 text-3xl font-bold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>Syne</p>
                <p className="mt-2 text-xs text-[#6F6F6F]">
                  Bold, modern geometric typeface. Use for all headings (H1–H3), brand titles, and display text. Weights: 400, 500, 600, 700, 800.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-sm text-[#4b5563]">Body & Secondary Font</p>
                <p className="mt-1 text-2xl text-[#111827]" style={{ fontFamily: "var(--font-raleway)" }}>Raleway</p>
                <p className="mt-2 text-xs text-[#6F6F6F]">
                  Elegant, humanist sans-serif. Use for body text, labels, captions. Weights: 300, 400, 500, 600, 700.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-[#122C6F]">Type Scale & Usage</p>
                <ul className="mt-3 space-y-2 text-sm text-[#4b5563]">
                  <li>
                    <strong>H1 (Syne):</strong> 2.5rem (40px) Bold - Main page titles
                  </li>
                  <li>
                    <strong>H2 (Syne):</strong> 2rem (32px) Bold - Section headings
                  </li>
                  <li>
                    <strong>H3 (Syne):</strong> 1.5rem (24px) Semi-bold - Subsections
                  </li>
                  <li>
                    <strong>Body (Raleway):</strong> 1rem (16px) Regular (400) - Main text
                  </li>
                  <li>
                    <strong>Small (Raleway):</strong> 0.875rem (14px) Regular - Secondary text
                  </li>
                  <li>
                    <strong>Caption (Raleway):</strong> 0.75rem (12px) Light (300) - Help text, hints
                  </li>
                </ul>
              </div>
            </div>
          </section>


          {/* Team */}
          <section>
            <h2 className="text-2xl font-semibold text-[#122C6F]" style={{ fontFamily: "var(--font-syne)" }}>Team Members & Governance</h2>
            <div className="mt-5 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
              <table className="w-full text-left">
                <thead className="bg-[#FFF9F0] text-[#122C6F]">
                  <tr>
                    <th className="px-4 py-3 text-sm font-semibold">Name</th>
                    <th className="px-4 py-3 text-sm font-semibold">Work</th>
                  </tr>
                </thead>
                <tbody>
                  {team.map((member) => (
                    <tr key={member.name} className="border-t border-slate-100">
                      <td className="px-4 py-3 text-sm text-[#111827]">{member.name}</td>
                      <td className="px-4 py-3 text-sm text-[#4b5563]">{member.work}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#4b5563]">
              <strong>Last Updated:</strong> March 11, 2026 | <strong>Version:</strong> 1.0.0
            </p>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-200 pt-8 text-center text-sm text-[#4b5563]">
            <p>© 2026 EverRide. All brand guidelines are confidential and for internal use only.</p>
          </footer>
        </div>
      </main>
    </>
  );
}