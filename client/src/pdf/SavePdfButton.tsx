import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EmptyContentError, exportPdf } from "./exportPdf";
import "./save-pdf.css";

export function SavePdfButton({
  filename,
  className = "",
  omit,
}: {
  filename: string;
  className?: string;
  /** Leave this button out of the PDF. */
  omit?: boolean;
}) {
  const [message, setMessage] = useState("");
  const busy = useRef(false);

  const save = async () => {
    if (busy.current) return;
    busy.current = true;
    // Shown outside the sheets, so it never appears in the PDF.
    setMessage("Preparing PDF…");
    try {
      await exportPdf(
        Array.from(document.querySelectorAll<HTMLElement>(".sheet")),
        filename
      );
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof EmptyContentError
          ? "There is nothing to put in a PDF yet."
          : "The PDF could not be created. Please try again, or use your browser's Print menu."
      );
      window.setTimeout(() => setMessage(""), 6000);
    } finally {
      busy.current = false;
    }
  };

  return (
    <>
      <button
        type="button"
        data-pdf-omit={omit || undefined}
        className={`save-pdf ${className}`}
        onClick={save}
      >
        Save page as PDF
      </button>
      {message &&
        createPortal(
          <div className="pdf-status" role="status">
            {message}
          </div>,
          document.body
        )}
    </>
  );
}
