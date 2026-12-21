"use client";

import Script from "next/script";

/** Go High Level booking calendar. The embed script resizes the iframe to fit the calendar. */
export const BOOKING_CALENDAR = {
  src: "https://api.webamp.biz/widget/booking/8xPOtQM8CeIh1QbE7KNR",
  id: "8xPOtQM8CeIh1QbE7KNR_1797813602981",
  script: "https://api.webamp.biz/js/form_embed.js",
};

export function CalendarEmbed() {
  return (
    <div data-wa="calendar" className="min-h-[560px]">
      <iframe
        src={BOOKING_CALENDAR.src}
        id={BOOKING_CALENDAR.id}
        title="Book an appointment with WebAmp"
        allow="payment"
        scrolling="no"
        style={{ width: "100%", border: "none", overflow: "hidden", minHeight: 560 }}
      />
      <Script src={BOOKING_CALENDAR.script} strategy="afterInteractive" />
    </div>
  );
}
