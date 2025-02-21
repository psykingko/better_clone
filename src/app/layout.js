import "./globals.css";
import Navbar from "./components/Navbar"; // Import the Navbar

export const metadata = {
  title: "Better.com Clone",
  description: "A simple clone of Better.com using Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar /> {/* Add Navbar at the top */}
        {children}
      </body>
    </html>
  );
}
