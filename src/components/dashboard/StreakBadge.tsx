import { Flame } from "lucide-react";

import styles from "./StreakBadge.module.css";

export function StreakBadge() {
  return (
    <div
      role="group"
      aria-label="Racha actual: 5 días"
      className={styles.badge}
    >
      <span className={styles.content} aria-hidden="true">
        <Flame className={styles.flame} size={17} />
        <span>Racha de 5 días</span>
      </span>
    </div>
  );
}
