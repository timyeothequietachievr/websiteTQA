/**
 * Email Octopus helpers for the masterclass replay gate (/masterclassreplay).
 * Form opens as EO’s native popup; on success we redirect to YouTube.
 */

export const MASTERCLASS_REPLAY_EO_FORM_ID = "96ef9e38-8a7a-11f1-8c9e-5dbe765ef454";
export const MASTERCLASS_REPLAY_YOUTUBE_URL = "https://youtu.be/vgsnCR-8ezE";
export const MASTERCLASS_REPLAY_EO_SUCCESS_EVENT = "emailoctopus:form.success";

function getForm(formId: string): HTMLElement | null {
  return document.querySelector(
    `[data-form="${formId}"]:not(script)`,
  ) as HTMLElement | null;
}

function showForm(form: HTMLElement) {
  form.style.removeProperty("display");
  form.classList.add("active");
}

function isVisible(form: HTMLElement) {
  return form.classList.contains("active") && getComputedStyle(form).display !== "none";
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/**
 * Ensure the EO script is present. The route may already have injected it via next/script.
 * If not, inject it here. Then wait for the modal node.
 */
export async function ensureMasterclassReplayEoReady(
  formId: string = MASTERCLASS_REPLAY_EO_FORM_ID,
): Promise<HTMLElement | null> {
  if (typeof document === "undefined") return null;

  const existing = getForm(formId);
  if (existing) return existing;

  const src = `https://eomail5.com/form/${formId}.js`;
  let script = document.querySelector(
    `script[data-form="${formId}"], script[src="${src}"]`,
  ) as HTMLScriptElement | null;

  const waitForScriptLoad = (el: HTMLScriptElement) =>
    new Promise<void>((resolve) => {
      const done = () => resolve();
      el.addEventListener("load", done, { once: true });
      el.addEventListener("error", done, { once: true });
      window.setTimeout(done, 8000);
    });

  if (!script) {
    script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.setAttribute("data-form", formId);
    document.body.appendChild(script);
    await waitForScriptLoad(script);
  } else if (!getForm(formId)) {
    // next/script may still be downloading — wait for load, then poll for the node.
    await waitForScriptLoad(script);
  }

  for (let i = 0; i < 60; i += 1) {
    const form = getForm(formId);
    if (form) return form;
    await sleep(50);
  }
  return getForm(formId);
}

export async function openMasterclassReplayEoForm(
  formId: string = MASTERCLASS_REPLAY_EO_FORM_ID,
): Promise<boolean> {
  if (typeof document === "undefined") return false;

  try {
    const form = await ensureMasterclassReplayEoReady(formId);
    if (!form) return false;

    for (let i = 0; i < 25; i += 1) {
      showForm(form);
      await sleep(40);
      if (isVisible(form)) return true;
    }
    return isVisible(form);
  } catch {
    return false;
  }
}

/** Redirect to YouTube after EO signup success (wins race against EO’s own redirect). */
export function bindMasterclassReplayEoSuccessRedirect(
  successRedirectUrl: string,
  formId: string = MASTERCLASS_REPLAY_EO_FORM_ID,
): () => void {
  const go = () => {
    window.top!.location.href = successRedirectUrl;
  };

  const onSuccess = (event: Event) => {
    const detail = (event as CustomEvent<{ form_id?: string }>).detail;
    if (detail?.form_id && detail.form_id !== formId) return;
    go();
    const intervalId = window.setInterval(go, 16);
    window.setTimeout(() => window.clearInterval(intervalId), 400);
  };

  document.addEventListener(MASTERCLASS_REPLAY_EO_SUCCESS_EVENT, onSuccess);
  return () => {
    document.removeEventListener(MASTERCLASS_REPLAY_EO_SUCCESS_EVENT, onSuccess);
  };
}
