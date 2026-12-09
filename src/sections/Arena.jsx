import { useRef, useState } from "react";
import { gsap } from "../experience/smoothScroll";
import { useGsap, Media, isVideo, useIsMobile, SectionHead } from "../components/kit";
import Modal from "../components/Modal";
import { games } from "../data/games";
import { zoroGifs, animeGifs } from "../data/mediaAssets";

const N = games.length;
const STEP = 360 / N;

const ANIME = [
  { src: zoroGifs[0], name: "Roronoa Zoro" },
  { src: animeGifs[0], name: "Monkey D. Luffy" },
  { src: animeGifs[1], name: "Itachi Uchiha" },
  { src: animeGifs[2], name: "Sung Jin-Woo" },
  { src: zoroGifs[1], name: "Santoryu" },
];

function GameDetail({ game, onClose }) {
  const [clip, setClip] = useState(0);
  const clips = game.clips?.length ? game.clips : [game.clip];
  return (
    <Modal onClose={onClose} label={game.title} accent={game.accentColor}>
      <div className="p-6 md:p-10">
        <p className="eyebrow mb-3" style={{ color: game.accentColor }}>
          {game.category} · {game.status}
        </p>
        <h3 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{game.title}</h3>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black">
          <Media
            key={clips[clip]}
            src={clips[clip]}
            alt={`${game.title} clip ${clip + 1}`}
            className="max-h-[58vh] w-full object-contain"
            controls={isVideo(clips[clip])}
            autoPlay
            eager
          />
        </div>
        {clips.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {clips.map((c, i) => (
              <button
                key={c + i}
                type="button"
                onClick={() => setClip(i)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition ${
                  i === clip ? "border-transparent text-void" : "border-white/15 text-mute hover:text-ink"
                }`}
                style={i === clip ? { background: game.accentColor } : undefined}
              >
                Clip {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        )}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">The game</p>
            <p className="mt-3 leading-relaxed text-ink/85">{game.description}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Why I play it</p>
            <p className="mt-3 leading-relaxed text-ink/85">{game.whyILike}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {game.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </Modal>
  );
}

export default function Arena() {
  const root = useRef(null);
  const pin = useRef(null);
  const ring = useRef(null);
  const [front, setFront] = useState(0);
  const [open, setOpen] = useState(null);
  const mobile = useIsMobile();
  const cardW = mobile ? 180 : 230;
  const radius = Math.round(cardW / 2 / Math.tan(Math.PI / N)) + (mobile ? 18 : 40);

  useGsap(
    root,
    () => {
      const cards = gsap.utils.toArray(".game-card");
      let last = 0;
      const shade = (rot) => {
        cards.forEach((card, i) => {
          const angle = ((i * STEP + rot) * Math.PI) / 180;
          const facing = Math.cos(angle);
          card.style.opacity = String(0.18 + Math.max(0, facing) * 0.82);
          card.style.filter = facing > 0.92 ? "none" : `grayscale(${(1 - Math.max(0, facing)) * 0.9})`;
        });
        const idx = ((Math.round(-rot / STEP) % N) + N) % N;
        if (idx !== last) {
          last = idx;
          setFront(idx);
        }
      };

      const state = { rot: 0 };
      shade(0);
      gsap.to(state, {
        rot: -STEP * (N - 1),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
        onUpdate: () => {
          if (ring.current) gsap.set(ring.current, { rotateY: state.rot });
          shade(state.rot);
        },
      });

      gsap.from(".arena-stage", {
        scale: 0.6,
        rotateX: 40,
        autoAlpha: 0,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: pin.current, start: "top 65%" },
      });

      gsap.from(".anime-tile", {
        y: 80,
        rotateX: -30,
        autoAlpha: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".anime-row", start: "top 85%" },
      });
    },
    [mobile]
  );

  const g = games[front];

  return (
    <section ref={root} data-section="arena" id="arena" className="relative">
      <div ref={pin} className="relative flex h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
        <div className="container-x flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 !text-ember">
              <span className="text-ink/40">04</span>
              <span className="h-px w-10 bg-ember/60" />
              After hours
            </p>
            <h2 className="h-section">
              The editor closes,
              <br />
              <span className="text-outline">the lobby opens.</span>
            </h2>
          </div>
          <p className="lede max-w-sm text-sm md:text-base">
            Free Fire squads, horror escapes and ghost hunts. Scroll to spin the arena — tap a
            game to watch the clips.
          </p>
        </div>

        <div className="relative flex flex-1 items-center justify-center" style={{ perspective: mobile ? "900px" : "1400px" }}>
          <div className="arena-stage relative" style={{ transformStyle: "preserve-3d" }}>
            <div style={{ transformStyle: "preserve-3d", transform: `rotateX(-5deg) translateZ(-${radius}px)` }}>
            <div
              ref={ring}
              className="relative"
              style={{ width: cardW, height: cardW * 1.3, transformStyle: "preserve-3d" }}
            >
              {games.map((game, i) => (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => setOpen(game)}
                  className="game-card absolute inset-0 overflow-hidden rounded-[20px] border border-white/10 bg-black text-left transition-[filter] duration-300"
                  style={{
                    transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`,
                    boxShadow: i === front ? `0 0 60px -10px ${game.accentColor}` : "none",
                    borderColor: i === front ? `${game.accentColor}aa` : undefined,
                  }}
                  aria-label={`Open ${game.title}`}
                >
                  <Media src={game.image} alt={game.title} className="h-full w-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: game.accentColor }}>
                      {game.category}
                    </span>
                    <span className="mt-1 block font-display text-sm font-semibold leading-tight md:text-base">{game.title}</span>
                  </span>
                </button>
              ))}
            </div>
            </div>
          </div>
        </div>

        <div className="container-x pb-8 md:pb-10">
          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] text-mute">
                {String(front + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </span>
              <span className="font-display text-lg font-semibold md:text-2xl" style={{ color: g.accentColor }}>
                {g.title}
              </span>
            </div>
            <p className="line-clamp-1 max-w-xl text-sm text-mute">{g.description}</p>
            <button type="button" onClick={() => setOpen(g)} className="btn-ghost self-start !px-4 !py-2.5 text-xs md:self-auto">
              Watch clips
            </button>
          </div>
        </div>
      </div>

      <div className="anime-row container-x py-24 md:py-32">
        <SectionHead index="04.5" label="Anime fuel" title="Characters I train with.">
          <p className="lede max-w-lg">
            The energy behind the aesthetic — discipline from Zoro, drive from Luffy, focus from
            Itachi and Jin-Woo.
          </p>
        </SectionHead>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5" style={{ perspective: "1200px" }}>
          {ANIME.map((a, i) => (
            <figure
              key={a.name}
              className={`anime-tile group relative overflow-hidden rounded-[20px] border border-white/10 bg-black ${
                i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""
              }`}
            >
              <img src={a.src} alt={a.name} loading="lazy" className="aspect-square h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                {a.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open && <GameDetail game={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
