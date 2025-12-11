"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = ({ metadata }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <div className="brand-wrap">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            {metadata?.title ?? "Nexcratch"}
          </Link>
          <span className="brand-badge">
            <Image
              src="/next.svg"
              alt="next"
              width={48}
              height={12}
              className="brand-icon"
            />
          </span>
        </div>

        <div className="nav-links">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
