import "./globals.css";
// Adjust the import path based on where you saved the file in Step 1
import { ThemeProvider } from "../components/theme-provider"; 

export const metadata = {
  title: "DeepResearch AI",
  description: "Autonomous Research Agent",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning is required for next-themes
    <html lang="en" suppressHydrationWarning> 
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}