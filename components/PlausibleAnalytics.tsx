import Script from "next/script";

export function PlausibleAnalytics() {
  return (
    <>
      {/* Privacy-friendly analytics by Plausible */}
      <Script
        async
        id="plausible-analytics"
        src="https://plausible.io/js/pa-KCwHWDUrKZvQuEdaIvriT.js"
        strategy="afterInteractive"
      />
      <Script id="plausible-init" strategy="afterInteractive">
        {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init()`}
      </Script>
    </>
  );
}
