import Script from "next/script";

/** The Botpress assistant, loaded once the page itself is ready. */
export function Chatur() {
  return (
    <>
      <Script src="https://cdn.botpress.cloud/webchat/v3.2/inject.js" strategy="lazyOnload" />
      <Script src="https://files.bpcontent.cloud/2025/08/27/15/20250827152312-MXZDYA3Z.js" strategy="lazyOnload" />
    </>
  );
}
