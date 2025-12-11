import CopyToClipboard from "../components/buttons/CopyToClipboard";
import FAQSection from "../components/section/Faq";
import HowSection from "../components/section/How";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Nexcratch!</h1>
      <p className="muted" style={{ lineHeight: "1.8" }}>
        Nexcratch or <i className="badge">NextJS from Scratch</i> is the
        simplest Next.js boilerplate built from scratch. It provides a clean and
        minimal starting point for your Next.js projects, allowing you to focus
        on building your application out of the box.
      </p>

      <CopyToClipboard />
      <br />
      <p className="muted">
        You may also want make the installation on your own. Follow this{" "}
        <a href="#how-section" className="link-underline">
          step-by-step guide
        </a>{" "}
        instead.
      </p>
      <HowSection />
      <FAQSection />
    </main>
  );
}
