import { Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-forest text-cream">
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="text-4xl mb-4">🐼</div>
        <h3 className="text-2xl font-display font-bold mb-6">Panda Palz</h3>

        {/* Social Links */}
        <div className="flex justify-center mb-8">
          <a
            href="https://x.com/ThePandaPalz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-cream/10 hover:bg-sunset-gold/30 rounded-xl transition-colors duration-300"
          >
            <Twitter className="w-5 h-5" />
            <span className="font-semibold">Twitter / X</span>
          </a>
        </div>

        {/* Divider */}
        <div className="w-24 h-1 bg-sunset-gold/40 rounded-full mx-auto mb-6" />

        {/* Copyright */}
        <p className="text-sm text-cream/60">
          © 2025 Panda Palz. All rights reserved.
        </p>
        <p className="text-xs text-cream/40 mt-2">
          Made with 🎋 in the Grove
        </p>
      </div>
    </footer>
  );
};

export default Footer;
