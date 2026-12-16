"use client";

import { useRef } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import styles from "./PresentationButton.module.css";

export default function PresentationButton() {
  const dialog = useRef(null);
  const film = useRef(null);

  function openPresentation() {
    dialog.current.showModal();
    film.current.play().catch(() => {
      // Native controls remain available when autoplay is blocked.
    });
  }

  return (
    <>
      <button type="button" className={styles.trigger} aria-haspopup="dialog" onClick={openPresentation}>
        <Play size={16} fill="currentColor" strokeWidth={1.5} aria-hidden />
        Ver apresentação
      </button>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label="Apresentação da Morramidy"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onClose={() => {
          film.current.pause();
          film.current.currentTime = 0;
        }}
      >
        <div className={styles.dialogInner}>
          <div className={styles.heading}>
            <a href="#diagnostico" onClick={() => dialog.current.close()}>
              Falar sobre meu projeto <ArrowUpRight size={16} aria-hidden />
            </a>
            <button type="button" aria-label="Fechar apresentação" title="Fechar" onClick={() => dialog.current.close()}>
              <X size={22} aria-hidden />
            </button>
          </div>
          <video
            ref={film}
            src="/assets/motion/apresentacao.mp4"
            poster="/assets/motion/apresentacao.webp"
            preload="none"
            controls
            playsInline
            aria-label="Como a Morramidy transforma processos manuais em software"
            aria-describedby="film-summary"
          />
          <p id="film-summary" className={styles.summary}>
            A Morramidy desenvolve software para conectar processos, automatizar aprovações e
            reunir indicadores em um só lugar. As telas ilustram produtos com dados fictícios.
          </p>
        </div>
      </dialog>
    </>
  );
}
