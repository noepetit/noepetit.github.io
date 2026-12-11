/* ==========================================================================
   terminal-player.js — rejoue l'enregistrement d'une session de terminal
   Format : { "events": [[secondes, "texte"], ...] }, couleurs ANSI comprises.
   Sans JavaScript, la page affiche directement la partie complète.
   ========================================================================== */

(() => {
  const ANSI = /\x1b\[([0-9;]*)m/g;
  const SPEEDS = [1, 2, 4];

  class TerminalPlayer {
    constructor(root) {
      this.root = root;
      this.screen = root.querySelector(".terminal-screen");
      this.playBtn = root.querySelector('[data-action="play"]');
      this.speedBtn = root.querySelector('[data-action="speed"]');
      this.events = [];
      this.index = 0;
      this.elapsed = 0;          // temps écoulé dans l'enregistrement (s)
      this.speed = 1;
      this.state = "idle";       // idle | playing | paused | ended
      this.ansiClass = null;
      this.timer = null;
    }

    async init() {
      try {
        const response = await fetch(this.root.dataset.demo);
        if (!response.ok) return;
        this.events = (await response.json()).events;
      } catch {
        return; // la transcription statique reste affichée
      }
      this.playBtn.hidden = false;
      this.speedBtn.hidden = false;
      this.playBtn.addEventListener("click", () => this.toggle());
      this.speedBtn.addEventListener("click", () => this.cycleSpeed());
    }

    toggle() {
      if (this.state === "playing") {
        this.pause();
      } else {
        if (this.state === "idle" || this.state === "ended") this.reset();
        this.play();
      }
    }

    reset() {
      this.screen.textContent = "";
      this.index = 0;
      this.elapsed = 0;
      this.ansiClass = null;
    }

    play() {
      this.state = "playing";
      this.updateButton();
      this.scheduleNext();
    }

    pause() {
      clearTimeout(this.timer);
      this.state = "paused";
      this.updateButton();
    }

    cycleSpeed() {
      this.speed = SPEEDS[(SPEEDS.indexOf(this.speed) + 1) % SPEEDS.length];
      this.speedBtn.textContent = `Vitesse ×${this.speed}`;
    }

    scheduleNext() {
      if (this.index >= this.events.length) {
        this.state = "ended";
        this.updateButton();
        return;
      }
      const [time, text] = this.events[this.index];
      const wait = Math.max(0, time - this.elapsed) / this.speed;
      this.timer = setTimeout(() => {
        this.elapsed = time;
        this.write(text);
        this.index += 1;
        this.scheduleNext();
      }, wait * 1000);
    }

    /* Ajoute du texte à l'écran en convertissant les couleurs ANSI en <span>. */
    write(raw) {
      const text = raw.replace(/\r\n/g, "\n").replace(/\r/g, "");
      let last = 0;
      for (const match of text.matchAll(ANSI)) {
        this.append(text.slice(last, match.index));
        const code = match[1] || "0";
        this.ansiClass = code === "0" ? null : code;
        last = match.index + match[0].length;
      }
      this.append(text.slice(last));
      this.screen.scrollTop = this.screen.scrollHeight;
    }

    append(chunk) {
      if (!chunk) return;
      if (this.ansiClass) {
        const span = document.createElement("span");
        span.className = `ansi-${this.ansiClass}`;
        span.textContent = chunk;
        this.screen.append(span);
      } else {
        this.screen.append(chunk);
      }
    }

    updateButton() {
      const labels = {
        playing: "❚❚ Pause",
        paused: "▶ Reprendre",
        ended: "↻ Rejouer",
      };
      this.playBtn.textContent = labels[this.state] || "▶ Lancer la démo";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".terminal[data-demo]").forEach((root) => {
      new TerminalPlayer(root).init();
    });
  });
})();
