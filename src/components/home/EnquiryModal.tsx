"use client";
import { useEffect, useRef } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import { EMAIL, WHATSAPP_NUMBER, type EyeCareOption } from "./eyeCareOptions";
import css from "../../styles/modules/GetEyeCare.module.css";

export default function EnquiryModal({
  option,
  onClose,
}: {
  option: EyeCareOption | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (option && !dialog?.open) dialog?.showModal();
    if (!option && dialog?.open) dialog.close();
  }, [option]);

  return (
    <dialog
      ref={ref}
      className={css.dialog}
      aria-labelledby="enquiry-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {option && (
        <div className={css.dialogBody}>
          <button
            type="button"
            className={css.close}
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <h2 id="enquiry-title">{option.subject}</h2>
          <p>
            Choose how to contact us. Your message opens ready to edit, and
            nothing is sent until you send it. Please leave out medical details.
          </p>
          <a
            className={css.primary}
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(option.message)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} /> Continue with WhatsApp
          </a>
          <a
            className={css.secondary}
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(option.subject)}&body=${encodeURIComponent(option.message)}`}
          >
            <Mail size={20} /> Send an email
          </a>
          <p className={css.fallback}>
            WhatsApp: +{WHATSAPP_NUMBER}
            <br />
            Email: {EMAIL}
          </p>
        </div>
      )}
    </dialog>
  );
}