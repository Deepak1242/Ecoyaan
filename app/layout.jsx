import "./globals.css";
import { CheckoutProvider } from "../context/CheckoutContext";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Ecoyaan",
  description: "Sustainable products for a better planet",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CheckoutProvider>
          <Navbar />
          <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        </CheckoutProvider>
      </body>
    </html>
  );
}
