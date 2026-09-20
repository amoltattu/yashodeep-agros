import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { articlesList } from "./BlogsPage";
import { Calendar, Clock, User, ArrowLeft, PhoneCall, Share2, CheckCircle2 } from "lucide-react";

const renderArticleContent = (content: string) => {
  const lines = content.trim().split("\n");
  const blocks: JSX.Element[] = [];

  let inTable = false;
  let tableHeader: string[] = [];
  let tableRows: string[][] = [];

  const flushTable = (keyIndex: number) => {
    if (inTable && (tableHeader.length > 0 || tableRows.length > 0)) {
      blocks.push(
        <div key={`table-${keyIndex}`} className="my-6 overflow-x-auto border border-gray-200 shadow-2xs rounded-none">
          <table className="w-full text-left text-xs sm:text-sm text-gray-700">
            {tableHeader.length > 0 && (
              <thead className="bg-[#0e382c] text-[#d4f268] font-bold text-xs uppercase tracking-wider">
                <tr>
                  {tableHeader.map((h, hIdx) => (
                    <th key={hIdx} className="px-4 py-3 border-b border-gray-200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-gray-200 bg-white">
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#F8F8F3]"}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 font-normal text-gray-800">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = false;
      tableHeader = [];
      tableRows = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    // Table line check
    if (trimmed.startsWith("|")) {
      // Ignore delimiter lines like |---|---|
      if (/^\|[\s-:]+\|[\s-:]+\|?/.test(trimmed)) {
        return;
      }
      const cells = trimmed.split("|").map((c) => c.trim()).filter((c, i, a) => i > 0 && i < a.length - 1 || c !== "");
      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else {
        tableRows.push(cells);
      }
      return;
    } else if (inTable) {
      flushTable(idx);
    }

    if (!trimmed) return;

    // H1/H2 Headings: # Title or ## Title
    if (trimmed.startsWith("# ") || trimmed.startsWith("## ")) {
      const headingText = trimmed.replace(/^#+\s*/, "");
      blocks.push(
        <h2 key={idx} className="text-lg sm:text-2xl font-extrabold text-[#0e382c] pt-6 pb-2 border-b border-gray-200 mt-8 mb-4">
          {headingText}
        </h2>
      );
      return;
    }

    // H3 Heading: ### Title
    if (trimmed.startsWith("### ")) {
      const headingText = trimmed.replace(/^###\s*/, "");
      blocks.push(
        <h3 key={idx} className="text-base sm:text-lg font-bold text-[#0e382c] pt-4 pb-2 mt-6 mb-3">
          {headingText}
        </h3>
      );
      return;
    }

    // Numbered Item: 1. Title or 1. **Question?** Answer
    if (/^\d+\.\s+/.test(trimmed)) {
      const num = trimmed.match(/^(\d+)\./)?.[1] || "";
      const textWithoutNum = trimmed.replace(/^\d+\.\s*/, "");
      const parts = textWithoutNum.split("**");
      
      blocks.push(
        <div key={idx} className="bg-[#F8F8F3] p-4 border border-gray-200/90 rounded-none flex items-start gap-3.5 my-2.5 shadow-2xs">
          <span className="w-6 h-6 rounded-none bg-[#0e382c] text-[#d4f268] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
            {num.padStart(2, '0')}
          </span>
          <div className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
            {parts.map((part, pIdx) =>
              pIdx % 2 === 1 ? (
                <strong key={pIdx} className="font-bold text-[#111827]">{part}</strong>
              ) : (
                <span key={pIdx}>{part}</span>
              )
            )}
          </div>
        </div>
      );
      return;
    }

    // Bullet Item: * Title or - Title
    if (/^[\*\-]\s+/.test(trimmed)) {
      const textWithoutBullet = trimmed.replace(/^[\*\-]\s*/, "");
      const parts = textWithoutBullet.split("**");

      blocks.push(
        <div key={idx} className="flex items-start gap-3 my-1.5 pl-2">
          <div className="w-2 h-2 rounded-none bg-[#0e382c] mt-2 shrink-0" />
          <div className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
            {parts.map((part, pIdx) =>
              pIdx % 2 === 1 ? (
                <strong key={pIdx} className="font-bold text-[#111827]">{part}</strong>
              ) : (
                <span key={pIdx}>{part}</span>
              )
            )}
          </div>
        </div>
      );
      return;
    }

    // Regular Paragraph
    const parts = trimmed.split("**");
    blocks.push(
      <p key={idx} className="text-xs sm:text-sm text-gray-700 leading-relaxed my-3 font-normal">
        {parts.map((part, pIdx) =>
          pIdx % 2 === 1 ? (
            <strong key={pIdx} className="font-bold text-[#111827]">{part}</strong>
          ) : (
            <span key={pIdx}>{part}</span>
          )
        )}
      </p>
    );
  });

  if (inTable) {
    flushTable(9999);
  }

  return <div className="space-y-1">{blocks}</div>;
};

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  
  // Find article by id or fallback to first article
  const article = articlesList.find((a) => a.id === id) || articlesList[0];
  const relatedArticles = articlesList.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Header Banner */}
      <section className="bg-[#0e382c] text-white pt-28 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#d4f268] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Market Updates &amp; Kitchen Tips</span>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[#d4f268] text-[#0e382c] text-xs font-extrabold uppercase px-3.5 py-1 rounded-none">
              {article.category}
            </span>
            <span className="text-xs text-gray-300 flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#d4f268]" />
              {article.date}
            </span>
            <span className="text-xs text-gray-300 flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#d4f268]" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white mb-4">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-normal">
            {article.summary}
          </p>

          <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4 text-xs text-gray-300">
            <User className="w-4 h-4 text-[#d4f268]" />
            <span>Authored by <strong>{article.author}</strong> • Yashodeep Agro Procurement Intelligence</span>
          </div>

        </div>
      </section>

      {/* Article Featured Image & Body */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Main Image */}
        <div className="rounded-none overflow-hidden shadow-md border border-gray-200 mb-10 h-[320px] sm:h-[420px]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover rounded-none"
          />
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-none p-8 sm:p-12 border border-gray-200/90 shadow-2xs space-y-6 text-gray-800 text-sm sm:text-base leading-relaxed">
          
          <div className="bg-[#F8F8F3] p-5 rounded-none border border-gray-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#0e382c] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-gray-700">
              <strong>Executive Summary:</strong> Published by Yashodeep Agro (FSSAI License 21525038002531) to assist Pune &amp; Mumbai hotels, caterers, cloud kitchens, and cafes in optimizing daily fresh produce supply chains.
            </div>
          </div>

          <div>
            {renderArticleContent(article.content)}
          </div>

          {/* Action Callout Box */}
          <div className="mt-10 bg-[#0e382c] text-white p-6 sm:p-8 rounded-none flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#d4f268]">
                Need Wholesale Sourcing for Your Kitchen?
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 mt-1">
                Get daily APMC rate sheets and early morning 4:00 AM delivery in Pune &amp; Mumbai.
              </p>
            </div>

            <a
              href={`https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro%2C%20I%20read%20your%20article%20'${encodeURIComponent(article.title)}'%20and%20need%20a%20wholesale%20rate%20card.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d4f268] text-[#0e382c] hover:bg-[#c4e455] px-6 py-3 rounded-none font-bold text-xs sm:text-sm transition-all shrink-0 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Wholesale Rates</span>
            </a>
          </div>

        </div>

        {/* Related Articles Grid */}
        <div className="mt-16">
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] mb-6">
            Related Market Intelligence
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link key={rel.id} to={`/blogs/${rel.id}`} className="group block">
                <div className="bg-white rounded-none overflow-hidden border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-none"
                    />
                    <div className="p-4">
                      <span className="text-[10px] font-bold text-[#0e382c] bg-emerald-50 px-2.5 py-0.5 rounded-none uppercase">
                        {rel.category}
                      </span>
                      <h3 className="font-bold text-sm text-[#111827] group-hover:text-[#0e382c] transition-colors mt-2 line-clamp-2">
                        {rel.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 pt-0 text-xs text-gray-500 font-medium">
                    {rel.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default BlogPostPage;
