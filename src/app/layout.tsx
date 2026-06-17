import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "José Ricardo | Analista de Sistemas Pleno & Dev",
  description: "Portfólio profissional de José Ricardo Toledo Araújo Silva. Especialista em automação de processos, QA, Python, Web Scraping e liderança operacional.",
  keywords: ["Analista de Sistemas", "Pleno", "Automação", "Python", "Web Scraping", "QA", "Suporte", "Developer", "Next.js", "React"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased selection:bg-[#00f2fe]/30 selection:text-[#00f2fe]">
        {children}
      </body>
    </html>
  );
}
