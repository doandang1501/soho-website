import type { LegalDocument } from "@/lib/legalContent";

interface LegalDocumentViewProps {
  doc: LegalDocument;
  compact?: boolean;
}

export default function LegalDocumentView({ doc, compact = false }: LegalDocumentViewProps) {
  return (
    <div>
      {doc.intro.length > 0 && (
        <div
          className={`space-y-2.5 font-sans text-sm text-[#495057] leading-relaxed ${
            compact ? "pb-5 mb-5" : "pb-8 mb-8"
          } border-b border-[#e9ecef]`}
        >
          {doc.intro.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      )}

      <div className={compact ? "space-y-5" : "space-y-6"}>
        {doc.sections.map((section) => {
          const isSubSection = /^\d+\.\d+\./.test(section.title);
          return (
            <section
              key={section.title}
              className={
                isSubSection
                  ? "pl-4 sm:pl-5 border-l-2 border-[#c99a2c]/40 py-1"
                  : `${compact ? "p-4 sm:p-5" : "p-6"} rounded-2xl bg-[#f8f9fa] border border-[#e9ecef]`
              }
            >
              <h2
                className={
                  isSubSection
                    ? "font-sans text-sm sm:text-base font-bold text-[#1e2022] mb-2"
                    : "font-serif text-lg sm:text-xl font-semibold text-[#1e2022] mb-3"
                }
              >
                {section.title}
              </h2>

              <div className="space-y-2.5">
                {section.blocks.map((block, bIdx) => {
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={bIdx}
                        className="font-sans text-sm text-[#495057] leading-relaxed"
                      >
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === "bullets") {
                    return (
                      <ul
                        key={bIdx}
                        className="space-y-1.5 pl-5 list-disc font-sans text-sm text-[#495057] leading-relaxed marker:text-[#c99a2c]"
                      >
                        {block.items.map((item, iIdx) => (
                          <li key={iIdx}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === "table") {
                    return (
                      <div key={bIdx} className="overflow-x-auto my-3">
                        <table className="w-full text-left border-collapse rounded-xl overflow-hidden border border-[#e9ecef] bg-white text-xs sm:text-sm font-sans">
                          <thead>
                            <tr className="bg-[#fff9eb] border-b border-[#e9ecef]">
                              {block.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-3.5 py-2.5 font-semibold text-[#1e2022]"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-[#e9ecef] last:border-b-0"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 text-[#495057] ${
                                      cIdx === 0 ? "font-medium text-[#1e2022]" : ""
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
