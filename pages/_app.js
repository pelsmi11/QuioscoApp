import "../styles/globals.css";
import { Fraunces, Outfit } from "next/font/google";
import { QuioscoProvider } from "../context/QuioscoProvider";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-fraunces",
});

function MyApp({ Component, pageProps }) {
  return (
    <div className={`${outfit.variable} ${fraunces.variable} font-sans`}>
      <QuioscoProvider>
        <Component {...pageProps} />
      </QuioscoProvider>
    </div>
  );
}

export default MyApp;
