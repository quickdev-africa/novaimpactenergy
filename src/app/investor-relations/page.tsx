import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function InvestorRelationsPage() {
  return (
    <main>
      <Navbar />

      {/* Investor Relations section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Investor Relations</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Welcome to Apple Investor Relations. Here you will find financial information, stock information, and corporate governance details.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Financial Information</h2>
          <ul className="list-disc list-inside text-lg text-[#1d1d1f] mb-4">
            <li>**Quarterly Earnings:** Access our latest earnings releases and webcasts.</li>
            <li>**Annual Reports:** Download our annual reports and SEC filings.</li>
            <li>**Financial News:** Stay up-to-date with the latest financial news from Apple.</li>
          </ul>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Stock Information</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">View our stock quote, historical data, and dividend information.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Corporate Governance</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">Learn about our Board of Directors, executive team, and corporate governance principles.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

