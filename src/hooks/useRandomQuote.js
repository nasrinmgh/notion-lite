import { useEffect, useState } from "react";

const QUOTE_API_URL = "https://dummyjson.com/quotes/random";
const REQUEST_TIMEOUT_MS = 8000;

const FALLBACK_QUOTE = {
  quote: "A thought written down is a thought half done.",
  author: "Desk motto",
};

export const useRandomQuote = () => {
  const [state, setState] = useState({
    quote: "",
    author: "",
    status: "loading",
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS,
    );

    const loadQuote = async () => {
      try {
        const response = await fetch(QUOTE_API_URL, {
          signal: controller.signal,
          cache: "no-store",
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Quote request failed with ${response.status}`);
        }

        const data = await response.json();
        const quote = typeof data?.quote === "string" ? data.quote.trim() : "";
        const author =
          typeof data?.author === "string" ? data.author.trim() : "";

        if (!quote) throw new Error("Quote response was empty");

        if (!cancelled) {
          setState({
            quote,
            author: author || "Unknown",
            status: "ready",
          });
        }
      } catch {
        if (!cancelled) {
          setState({ ...FALLBACK_QUOTE, status: "fallback" });
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    loadQuote();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return state;
};
