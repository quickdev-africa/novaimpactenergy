import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsOfUsePage() {
  return (
    <main>
      <Navbar />

      {/* Terms of Use section */}
      <section className="pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Terms of Use</h1>
          <p className="text-lg text-[#1d1d1f] mb-4">Please read these Terms of Use carefully before using the Apple website. By using the Apple website, you signify your agreement to these Terms of Use.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Content</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">All content included on this site, such as text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, is the property of Apple or its content suppliers and protected by international copyright laws.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Your Account</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">If you use this site, you are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.</p>
          <h2 className="text-2xl font-medium text-[#1d1d1f] mb-2">Disclaimer of Warranties and Limitation of Liability</h2>
          <p className="text-lg text-[#1d1d1f] mb-4">This site is provided by Apple on an "as is" and "as available" basis. Apple makes no representations or warranties of any kind, express or implied, as to the operation of this site or the information, content, materials, or products included on this site.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

