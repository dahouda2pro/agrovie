import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "AGROVIE | Agriculture & Agribusiness",
 description: "AGROVIE — solutions agricoles, produits et services pour une agriculture durable."
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="fr"><body>{children}</body></html>;
}