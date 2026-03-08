const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-sm text-muted-foreground">
          © 2026 ONCHAIN_LORDD. Built different.
        </div>
        <div className="flex items-center gap-4">
          <a href="https://x.com/0xOlaOnchain" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm">
            X
          </a>
          <a href="https://t.me/Onchain_lordPOW" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm">
            Telegram
          </a>
          <a href="mailto:olamideolamzgold118@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
