import "./globals.css";
import { Playfair_Display, Poppins } from "next/font/google";
import { AuthProvider } from "@/components/Auth";
import { StoreProvider } from "@/components/Store";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});
const sans = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "BANANA FIBRE – Nature in every thread",
  description:
    "Eco-friendly handcrafted banana fibre bags, mats, décor, fabrics, yarn and stationery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* AuthProvider velila, StoreProvider ulla */}
        <AuthProvider>
          <StoreProvider>{children}</StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
 
