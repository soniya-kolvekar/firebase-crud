import "./globals.css";

export const metadata = {
  title: "Event App",
  description: "Event Management App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 min-h-screen">
        {children}
      </body>
    </html>
  );
}
