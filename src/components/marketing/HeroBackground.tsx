"use client";

import { useEffect, useRef } from "react";

import styles from "./HeroBackground.module.css";

const MAX_HORIZONTAL_SHIFT = 18;
const MAX_VERTICAL_SHIFT = 12;

export function HeroBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const interactionArea = background?.parentElement;
    if (!background || !interactionArea) return;

    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame: number | null = null;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const renderPosition = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      background.style.setProperty("--hero-pointer-x", `${currentX}px`);
      background.style.setProperty("--hero-pointer-y", `${currentY}px`);
      background.style.setProperty(
        "--hero-depth-x",
        `${currentX * -0.45}px`,
      );
      background.style.setProperty(
        "--hero-depth-y",
        `${currentY * -0.45}px`,
      );

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        animationFrame = window.requestAnimationFrame(renderPosition);
      } else {
        currentX = targetX;
        currentY = targetY;
        background.style.setProperty("--hero-pointer-x", `${currentX}px`);
        background.style.setProperty("--hero-pointer-y", `${currentY}px`);
        background.style.setProperty(
          "--hero-depth-x",
          `${currentX * -0.45}px`,
        );
        background.style.setProperty(
          "--hero-depth-y",
          `${currentY * -0.45}px`,
        );
        animationFrame = null;
      }
    };

    const schedulePosition = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(renderPosition);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = interactionArea.getBoundingClientRect();
      const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetX = Math.max(
        -MAX_HORIZONTAL_SHIFT,
        Math.min(MAX_HORIZONTAL_SHIFT, relativeX * MAX_HORIZONTAL_SHIFT * 2),
      );
      targetY = Math.max(
        -MAX_VERTICAL_SHIFT,
        Math.min(MAX_VERTICAL_SHIFT, relativeY * MAX_VERTICAL_SHIFT * 2),
      );
      schedulePosition();
    };

    const resetPosition = () => {
      targetX = 0;
      targetY = 0;
      schedulePosition();
    };

    const syncInteraction = () => {
      interactionArea.removeEventListener("pointermove", handlePointerMove);
      interactionArea.removeEventListener("pointerleave", resetPosition);
      resetPosition();

      if (finePointerQuery.matches && !reducedMotionQuery.matches) {
        interactionArea.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        interactionArea.addEventListener("pointerleave", resetPosition);
      }
    };

    syncInteraction();
    finePointerQuery.addEventListener("change", syncInteraction);
    reducedMotionQuery.addEventListener("change", syncInteraction);

    return () => {
      interactionArea.removeEventListener("pointermove", handlePointerMove);
      interactionArea.removeEventListener("pointerleave", resetPosition);
      finePointerQuery.removeEventListener("change", syncInteraction);
      reducedMotionQuery.removeEventListener("change", syncInteraction);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className={styles.root}
      aria-hidden="true"
    >
      <div className={styles.grid} />
      <div className={`${styles.halo} ${styles.haloPrimary}`} />
      <div className={`${styles.halo} ${styles.haloSecondary}`} />
      <div className={styles.pointerHalo} />

      <div className={styles.orbitDepth}>
        <div className={styles.orbitSpin}>
          <div className={`${styles.orbit} ${styles.orbitLarge}`}>
            <span className={`${styles.spark} ${styles.sparkOne}`} />
            <span className={`${styles.spark} ${styles.sparkTwo}`} />
          </div>
          <div className={`${styles.orbit} ${styles.orbitSmall}`}>
            <span className={`${styles.spark} ${styles.sparkThree}`} />
          </div>
        </div>
      </div>

      <div className={styles.readabilityWash} />
    </div>
  );
}
