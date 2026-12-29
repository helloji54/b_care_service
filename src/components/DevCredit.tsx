// "Website developed by" line at the bottom of every page.
// Number with 91, no + or spaces. Used for both call and WhatsApp.
const DEV_NAME = "Daud Ansari";
const DEV_PHONE = "919931018766";

export default function DevCredit() {
  const text = encodeURIComponent("Hi, mujhe website banwani hai.");
  return (
    <p className="px-md py-md text-center text-sm text-light-on-surface-variant">
      Website developed by {DEV_NAME}.{" "}
      <a href={`tel:+${DEV_PHONE}`} className="inline-block min-h-[44px] px-xs py-sm underline">
        Call {DEV_PHONE.slice(2)}
      </a>{" "}
      <a href={`https://wa.me/${DEV_PHONE}?text=${text}`} target="_blank" rel="noopener noreferrer" className="inline-block min-h-[44px] px-xs py-sm underline">
        WhatsApp
      </a>
    </p>
  );
}
