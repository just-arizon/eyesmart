import "@fontsource-variable/outfit";
import "./globals.css";
export const metadata = {
  title: "EyeSmart Vision Foundation | Eye care & eyewear",
  description:
    "Explore eyewear and plan your eye exam with EyeSmart Vision Foundation in Nigeria.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="site-body">{children}</body>
    </html>
  );
}
