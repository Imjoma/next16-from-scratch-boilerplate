export default function FAQSection() {
  return (
    <section className="section">
      <h1 className="section-title">Frequently Asked Questions (FAQ)</h1>

      <div className="faq-item">
        <h2 className="faq-question">
          Q: Why use this repository instead of the official `create-next-app`
          command?
        </h2>
        <p className="muted">
          The official installer sometimes leads to environmental conflicts,
          especially on Windows or specific configurations of Node.js/NPM. This
          repository provides a pre-configured, battle-tested boilerplate that
          bypasses those common installation headaches.
        </p>
        <p className="muted mt">
          If you have ever encountered issues like `'install' is not recognized
          as a command` or `Module not found` errors, this repository is the
          stable starting point you are looking for.
        </p>
      </div>

      <div className="faq-item">
        <h2 className="faq-question">
          Q: What is included in this boilerplate?
        </h2>
        <ul
          style={{
            listStyleType: "disc",
            marginLeft: "1.5rem",
            color: "var(--muted)",
          }}
        >
          <li>
            Next.js (Latest stable version): Using the modern App Router
            structure.
          </li>
          <li>
            React & React DOM: Core libraries for building user interfaces.
          </li>
          <li>Geist Font: A clean, modern default font.</li>
          <li>
            SEO Metadata: Configured to handle titles and descriptions
            automatically.
          </li>
          <li>
            Vanilla CSS Structure: Uses standard CSS for styling flexibility.
          </li>
        </ul>
      </div>

      <div className="faq-item">
        <h2 className="faq-question">Q: How do I run this project locally?</h2>
        <p className="muted">
          1. Clone the repository to your local machine.
          <br />
          2. Navigate into the project folder in your terminal.
          <br />
          3. Install dependencies:{" "}
          <code className="inline-code">npm install</code>
          <br />
          4. Run the development server:{" "}
          <code className="inline-code">npm run dev</code>
          <br />
          5. View in your browser at{" "}
          <a href="http://localhost:3000" className="link-underline">
            http://localhost:3000
          </a>
          .
        </p>
      </div>

       <div className="faq-item">
        <h2 className="faq-question">Q: I still get errors running `npm run dev` on Windows. What should I
          do?</h2>
 <p className="muted">
       To contribute your idea, such as a solution for the Windows 'Module not found' error, you should submit a Pull Request (PR) to the repository.
        </p>

        <p className="muted">
          1. Fork the Repository
          <br />
          2. Clone Your Fork 
          <br />
          3. Create a New Branch 
          <br />
          4. Make Your Changes 
          <br />
          5. Commit and Push
           <br />
          6. Fill out the PR form
        </p>
      </div>

    </section>
  );
}
