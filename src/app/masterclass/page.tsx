import type { Metadata } from "next";
import Script from "next/script";
import { MasterclassLandingPage } from "@/components/masterclass/masterclass-landing-page";
import { MASTERCLASS_LANDING } from "@/lib/masterclass-landing-content";
import { MASTERCLASS_REPLAY_EO_FORM_ID } from "@/lib/masterclass-replay-eo";

const { title, description } = MASTERCLASS_LANDING.meta;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function MasterclassRoute() {
  return (
    <>
      {/* EO loads the modal and wires [data-eo-form-toggle-id] clicks natively. */}
      <Script
        src={`https://eomail5.com/form/${MASTERCLASS_REPLAY_EO_FORM_ID}.js`}
        strategy="afterInteractive"
        data-form={MASTERCLASS_REPLAY_EO_FORM_ID}
      />
      <MasterclassLandingPage />
    </>
  );
}
