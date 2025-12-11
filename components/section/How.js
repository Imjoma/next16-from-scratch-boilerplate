import React from "react";

const HowSection = () => {
  return (
    <section id="how-section" className="section">
      <h1 className="section-title">
        Step-by-Step Guide: Install Next.js from Scratch
      </h1>

      <p>
        <strong>Step 1: Ensure Node.js is Installed.</strong> Make sure you have
        Node.js installed on your system (version 14 or later). You can verify
        your installation in your terminal by running{" "}
        <code className="inline-code">node -v</code>.
      </p>

      <p>
        <strong>
          Step 2: Create Your Project Directory and Initialize npm.
        </strong>{" "}
        Navigate to your desired directory in the terminal. Create a new folder
        for your project using{" "}
        <code className="inline-code">mkdir my-nextjs-app</code> and then move
        into it with <code className="inline-code">cd my-nextjs-app</code>.
        Initialize it as a Node.js project by running{" "}
        <code className="inline-code">npm init -y</code>.
      </p>

      <p>
        <strong>Step 3: Install Required Packages.</strong> Install the
        necessary Next.js, React, and React DOM packages using the command{" "}
        <code className="inline-code">npm install next react react-dom</code>.
      </p>

      <p>
        <strong>Step 4: Add Development Scripts.</strong> Open the{" "}
        <code>package.json</code> file and manually add the following scripts
        within the <code>"scripts"</code> object:{" "}
        <code className="inline-code">"dev": "next dev"</code>,{" "}
        <code className="inline-code">"build": "next build"</code>,{" "}
        <code className="inline-code">"start": "next start"</code>, and{" "}
        <code className="inline-code">"lint": "next lint"</code>.
      </p>

      <p>
        <strong>Step 5: Create Necessary Files and Folders.</strong> Next.js
        requires specific folders. Create the application directory using{" "}
        <code className="inline-code">mkdir app</code> and the public directory
        using <code className="inline-code">mkdir public</code>. Then, create
        the necessary files:{" "}
        <code className="inline-code">touch app/layout.jsx</code> and{" "}
        <code className="inline-code">touch app/page.jsx</code>.
      </p>

      <p>
        <strong>Step 6: Add Code to the Page and Layout Files.</strong> Add
        minimal React components to your new files. The{" "}
        <code className="inline-code">app/layout.jsx</code> file needs a root
        layout component that returns an{" "}
        <code className="inline-code">&lt;html&gt;</code> structure. The{" "}
        <code className="inline-code">app/page.jsx</code> file needs a default
        exported component for the home page content.
      </p>

      <p>
        <strong>Step 7: Run the Development Server.</strong> Start your
        application's development server using the command{" "}
        <code className="inline-code">npm run dev</code>.
      </p>
    </section>
  );
};

export default HowSection;
