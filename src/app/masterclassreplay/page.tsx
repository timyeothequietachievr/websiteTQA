import type { Metadata } from "next";
import { MasterclassReplayPage } from "@/components/masterclass/masterclass-replay-page";
import {
  MASTERCLASS_REPLAY_EO_FORM_ID,
  MASTERCLASS_REPLAY_YOUTUBE_URL,
} from "@/lib/masterclass-replay-eo";

export const metadata: Metadata = {
  title: "Masterclass Replay | Tim Yeo",
  description:
    "Get the free masterclass replay: How I went from overlooked to $300k Principal & Leadership Roles.",
};

/**
 * Plain scripts in the HTML (not next/script afterInteractive) so the EO popup
 * auto-opens even when client hydration is slow.
 */
const EO_AUTO_OPEN = `
(function () {
  var formId = ${JSON.stringify(MASTERCLASS_REPLAY_EO_FORM_ID)};
  function getForm() {
    return document.querySelector('[data-form="' + formId + '"]:not(script)');
  }
  function show(form) {
    form.style.removeProperty("display");
    form.classList.add("active");
    return form.classList.contains("active") && window.getComputedStyle(form).display !== "none";
  }
  function tryOpen(left) {
    var form = getForm();
    if (form && show(form)) return;
    if (left <= 0) return;
    window.setTimeout(function () { tryOpen(left - 1); }, 100);
  }
  window.setTimeout(function () { tryOpen(60); }, 100);
})();
`;

export default function MasterclassReplayRoute() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-sync-scripts -- intentional: EO gate must load without waiting on hydration */}
      <script
        async
        src={`https://eomail5.com/form/${MASTERCLASS_REPLAY_EO_FORM_ID}.js`}
        data-form={MASTERCLASS_REPLAY_EO_FORM_ID}
      />
      <script
        // eslint-disable-next-line react/no-danger -- tiny auto-open helper for EO modal
        dangerouslySetInnerHTML={{ __html: EO_AUTO_OPEN }}
      />
      <MasterclassReplayPage
        successRedirectUrl={MASTERCLASS_REPLAY_YOUTUBE_URL}
        description="Enter your email in the form — you’ll be taken to the replay right after."
      />
    </>
  );
}
