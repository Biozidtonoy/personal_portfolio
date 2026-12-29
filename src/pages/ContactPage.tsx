import { useEffect } from "react";
import ContactSection from "../components/sections/ContactSection";
import { applyPageSeo } from "../utils/seo";

export default function ContactPage() {
  useEffect(() => {
    applyPageSeo({
      title: "Contact | Biozid Bhuiyan Tonoy — Cybersecurity Engineer",
      description:
        "Contact Biozid Bhuiyan Tonoy via email, GitHub, or LinkedIn for Cybersecurity Engineer and SOC Analyst opportunities.",
      path: "/contact",
      type: "website",
    });
  }, []);

  return <ContactSection />;
}
