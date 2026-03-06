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
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </CheckoutProvider>
      </body>
    </html>
  );
}
