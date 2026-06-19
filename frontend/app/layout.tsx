import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: {
    default: "Aplikasi Support NewAPKT",
    template: "%s | Aplikasi Support NewAPKT",
  },
  description: "Enterprise Dashboard System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {children}

        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={10}
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "12px",
              background: "#0f172a",
              color: "#fff",
              padding: "14px 18px",
              fontSize: "14px",
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: "#22c55e",
                secondary: "#fff",
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}