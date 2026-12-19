"use client";
import { useRef } from "react";
import LetterSubscribe from "./LetterSubscribe";

export default function SubscribeDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    <button className="cta" onClick={() => ref.current?.showModal()}>Get my next letter</button>
    <dialog ref={ref} aria-label="Get my next letter" onClick={event => {
      if (event.target === event.currentTarget) ref.current?.close();
    }}>
      <div className="dialog-content">
        <button className="close-dialog" onClick={() => ref.current?.close()}>Close</button>
        <LetterSubscribe />
      </div>
    </dialog>
  </>;
}
