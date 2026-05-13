import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Diya } from "./Diya";
import { Petals, Sparkles } from "./Petals";
import { Lightbox } from "./Lightbox";
import { playChime, playBell } from "@/lib/sound";
import mandap from "@/assets/mandap.jpg";

/* ---------- About: flip cards ---------- */
function FlipCard({
  name, role, bio, facts,
}: { name: string; role: string; bio: string; facts: string[] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      className="group relative w-full h-[420px] [perspective:1500px] focus:outline-none"
    >
      <motion.div
        className="relative w-full h-full [transform-style:preserve-3d] transition-transform duration-1000"
        animate={{ rotateY: flipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl gold-border bg-gradient-to-b from-card to-background shadow-card overflow-hidden flex flex-col items-center justify-center p-8">
          <div className="absolute inset-2 rounded-xl border border-gold/30" />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-gold text-2xl">❦</div>
          <p className="font-script text-saffron text-3xl mb-2">{role}</p>
          <h3 className="font-display text-5xl text-gradient-gold mb-4">{name}</h3>
          <div className="w-16 h-px bg-gold/60 mb-4" />
          <p className="text-foreground/70 italic text-center">{bio}</p>
          <p className="absolute bottom-4 text-xs uppercase tracking-[0.3em] text-gold/60 group-hover:text-gold transition">
            ↻ Tap to flip
          </p>
        </div>
        {/* Back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl gold-border bg-gradient-to-br from-secondary to-background shadow-card overflow-hidden p-8 flex flex-col">
          <h4 className="font-display text-2xl text-gold mb-4">Fun Facts</h4>
          <ul className="space-y-3 text-foreground/85">
            {facts.map((f, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-saffron">✦</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto text-xs uppercase tracking-[0.3em] text-gold/60">↺ Tap to return</p>
        </div>
      </motion.div>
    </button>
  );
}

export function About() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <p className="font-script text-saffron text-3xl">our story</p>
        <h2 className="font-display text-5xl md:text-6xl text-gradient-gold">The Bride & Groom</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        <FlipCard
          name="Priyanka"
          role="The Bride"
          bio="Daughter of Mr. & Mrs. Sharma — architect by day, classical dancer by heart."
          facts={[
            "Can recite every Shah Rukh Khan dialogue",
            "Mastered 12 forms of Kathak",
            "Will out-dance you at the sangeet",
            "Favourite mithai: rasmalai",
          ]}
        />
        <FlipCard
          name="Arjun"
          role="The Groom"
          bio="Son of Mr. & Mrs. Iyer — software engineer, weekend trekker, terrible singer."
          facts={[
            "Met Priyanka at a Holi party in 2021",
            "Proposed atop Triund with 108 marigolds",
            "Brews chai stronger than your wifi",
            "Cricket fanatic — Chennai forever",
          ]}
        />
      </div>
    </section>
  );
}

/* ---------- Schedule with rising mandap ---------- */
const EVENTS = [
  { name: "Mehendi", date: "Fri · 12 Dec 2026", time: "11:00 AM", icon: "✋", desc: "Henna, music & laughter at the Sharma residence." },
  { name: "Sangeet", date: "Sat · 13 Dec 2026", time: "7:00 PM", icon: "🎶", desc: "An evening of dance battles between both families." },
  { name: "Haldi", date: "Sun · 14 Dec 2026", time: "10:00 AM", icon: "🌼", desc: "Turmeric blessings before the big day." },
  { name: "Vivah", date: "Mon · 15 Dec 2026", time: "6:30 PM", icon: "🔥", desc: "The seven sacred vows around the agni." },
  { name: "Reception", date: "Tue · 16 Dec 2026", time: "8:00 PM", icon: "💫", desc: "Toast the newlyweds at The Leela Palace." },
];

export function Schedule() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mandapY = useTransform(scrollYProgress, [0, 0.5], ["100%", "0%"]);
  const mandapOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 0.55]);

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      <motion.img
        src={mandap}
        alt=""
        style={{ y: mandapY, opacity: mandapOpacity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[140%] max-w-none object-contain pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background pointer-events-none" />
      <Sparkles count={20} />

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-script text-saffron text-3xl">save the dates</p>
          <h2 className="font-display text-5xl md:text-6xl text-gradient-gold">The Festivities</h2>
        </div>

        <div className="space-y-8">
          {EVENTS.map((e, i) => (
            <motion.div
              key={e.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="group relative flex items-center gap-6 p-6 rounded-2xl gold-border bg-card/70 backdrop-blur-md shadow-card hover:shadow-glow transition-all"
            >
              <div className="absolute -top-4 -left-4">
                <Diya size={48} delay={i * 0.3} />
              </div>
              <div className="text-5xl ml-8">{e.icon}</div>
              <div className="flex-1">
                <h3 className="font-display text-3xl text-gold">{e.name}</h3>
                <p className="text-saffron font-script text-2xl">{e.date}</p>
                <p className="text-foreground/70 italic">{e.desc}</p>
              </div>
              <div className="hidden md:block text-right">
                <p className="text-xs uppercase tracking-[0.3em] text-gold/70">begins</p>
                <p className="font-display text-2xl text-gradient-gold">{e.time}</p>
              </div>
              <span className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="shimmer absolute inset-0 rounded-2xl" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Countdown ---------- */
function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const mins = Math.floor((diff / 60000) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export function Countdown() {
  const { days, hours, mins, secs } = useCountdown(new Date("2026-12-15T18:30:00"));
  const items = [
    { label: "Days", v: days },
    { label: "Hours", v: hours },
    { label: "Minutes", v: mins },
    { label: "Seconds", v: secs },
  ];
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <Petals count={16} />
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-script text-saffron text-3xl">until we say "I do"</p>
        <h2 className="font-display text-5xl md:text-6xl text-gradient-gold mb-12">The Countdown</h2>

        <div className="flex justify-center gap-6 mb-10">
          {[0, 1, 2].map((i) => (
            <Diya key={i} size={56} delay={i * 0.4} />
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {items.map((it) => (
            <div
              key={it.label}
              className="relative gold-border rounded-2xl bg-card/60 backdrop-blur-md p-6 shadow-card"
            >
              <div className="font-display text-5xl md:text-6xl text-gradient-gold glow-text tabular-nums">
                {String(it.v).padStart(2, "0")}
              </div>
              <p className="text-xs uppercase tracking-[0.4em] text-gold/80 mt-2">{it.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */
const GALLERY = [
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800",
  "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=800",
  "https://images.unsplash.com/photo-1600025161250-04ed40fb53cf?w=800",
  "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800",
  "https://images.unsplash.com/photo-1623091410901-00e2d268901f?w=800",
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-script text-saffron text-3xl">moments</p>
          <h2 className="font-display text-5xl md:text-6xl text-gradient-gold">A Glimpse</h2>
          <p className="text-xs uppercase tracking-[0.4em] text-gold/70 mt-4">tap any photo to enter the memory</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {GALLERY.map((src, i) => (
            <motion.button
              key={i}
              onClick={() => { setActive(i); playChime(1180); }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ rotateX: 4, rotateY: -4, scale: 1.03 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden gold-border shadow-card text-left focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="shimmer absolute inset-0" />
              </span>
              <Petals count={4} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-[0.3em] text-gold bg-background/60 px-3 py-1 rounded-full">
                view
              </span>
            </motion.button>
          ))}
        </div>
      </div>
      <Lightbox
        images={GALLERY}
        index={active}
        onClose={() => { setActive(null); playChime(880); }}
        onNavigate={(i) => setActive(i)}
      />
    </section>
  );
}

/* ---------- RSVP — door split ---------- */
export function RSVP() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="font-script text-saffron text-3xl">will you join us?</p>
        <h2 className="font-display text-5xl md:text-6xl text-gradient-gold">RSVP</h2>
      </div>

      <div className="relative max-w-2xl mx-auto h-[560px] rounded-3xl overflow-hidden gold-border shadow-card bg-gradient-to-b from-secondary/40 to-background">
        {/* Doors */}
        {!open && (
          <button
            onClick={() => { setOpen(true); playBell(540); }}
            className="absolute inset-0 z-20 grid grid-cols-2 group"
          >
            {[0, 1].map((i) => (
              <div
                key={i}
                className="relative bg-curtain border-y border-gold/40 flex items-center justify-center transition-transform duration-1000 ease-[cubic-bezier(.7,0,.3,1)] group-hover:scale-[1.005]"
                style={{
                  borderLeft: i === 1 ? "1px solid var(--gold)" : "none",
                  borderRight: i === 0 ? "1px solid var(--gold)" : "none",
                  backgroundImage:
                    "var(--gradient-curtain), repeating-linear-gradient(90deg, oklch(0 0 0 / 0.2) 0 6px, transparent 6px 18px)",
                  backgroundBlendMode: "multiply",
                }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gold/90 shadow-glow flex items-center justify-center text-background text-2xl"
                  style={{ [i === 0 ? "right" : "left"]: "8px" } as React.CSSProperties}>
                  ✦
                </div>
              </div>
            ))}
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="px-6 py-3 rounded-full bg-background/70 backdrop-blur font-display text-gold tracking-[0.3em] uppercase text-sm">
                Open the doors
              </span>
            </span>
          </button>
        )}
        {open && (
          <>
            <motion.div
              className="absolute top-0 left-0 h-full w-1/2 bg-curtain z-10"
              initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ duration: 1.4, ease: [0.7, 0, 0.3, 1] }}
            />
            <motion.div
              className="absolute top-0 right-0 h-full w-1/2 bg-curtain z-10"
              initial={{ x: 0 }} animate={{ x: "100%" }} transition={{ duration: 1.4, ease: [0.7, 0, 0.3, 1] }}
            />
          </>
        )}

        {/* Form */}
        <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-center">
          {submitted ? (
            <div className="text-center">
              <Sparkles count={20} />
              <p className="font-script text-saffron text-4xl mb-3">Dhanyavaad!</p>
              <p className="text-foreground/80 italic">Your blessings have been received. We can't wait to see you.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); playBell(880); }}
              className="space-y-4"
            >
              <h3 className="font-display text-3xl text-gradient-gold mb-2">Reserve your seat</h3>
              <input required placeholder="Your name" className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold focus:shadow-glow transition" />
              <input required type="email" placeholder="Email" className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold focus:shadow-glow transition" />
              <div className="grid grid-cols-2 gap-3">
                <select className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition">
                  <option>Joyfully accept</option>
                  <option>Regretfully decline</option>
                </select>
                <input type="number" min={1} defaultValue={1} className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition" />
              </div>
              <textarea placeholder="A note for the couple..." rows={3} className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition" />
              <button className="w-full py-4 rounded-full bg-gradient-to-r from-saffron via-gold to-saffron text-background font-display tracking-[0.2em] uppercase text-sm shadow-glow hover:scale-[1.02] active:scale-95 transition relative overflow-hidden">
                <span className="relative z-10">Send blessings</span>
                <span className="shimmer absolute inset-0" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Wishes Wall ---------- */
type Wish = { id: number; name: string; msg: string };
const SEED: Wish[] = [
  { id: 1, name: "Aunty Meena", msg: "May your love shine brighter than a thousand diyas." },
  { id: 2, name: "Rohan", msg: "Two beautiful souls, one beautiful journey. Cheers!" },
  { id: 3, name: "Kavya", msg: "From college canteens to the mandap — what a story!" },
];
export function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(SEED);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    setWishes([{ id: Date.now(), name, msg }, ...wishes]);
    setName(""); setMsg("");
    playChime(1480);
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <Petals count={20} />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-script text-saffron text-3xl">aashirwaad</p>
          <h2 className="font-display text-5xl md:text-6xl text-gradient-gold">Wishes Wall</h2>
        </div>

        <form onSubmit={submit} className="max-w-xl mx-auto mb-12 p-6 rounded-2xl gold-border bg-card/60 backdrop-blur shadow-card space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition" />
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="A blessing for Arjun & Priyanka..." rows={3} className="w-full bg-background/60 border border-gold/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition" />
          <button className="w-full py-3 rounded-full bg-gradient-to-r from-saffron via-gold to-saffron text-background font-display tracking-[0.2em] uppercase text-sm shadow-glow hover:scale-[1.02] active:scale-95 transition">
            ✨ Send your wish ✨
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishes.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              className="relative p-5 rounded-2xl gold-border bg-card/70 backdrop-blur shadow-card"
            >
              <span className="absolute -top-2 -left-2 text-3xl text-gold">❝</span>
              <p className="text-foreground/85 italic mb-3">{w.msg}</p>
              <p className="font-script text-saffron text-2xl">— {w.name}</p>
              <Sparkles count={6} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="relative py-16 px-6 text-center border-t border-gold/30">
      <Diya size={56} className="mx-auto mb-4" />
      <p className="font-script text-saffron text-3xl">with gratitude</p>
      <p className="font-display text-2xl text-gradient-gold">Arjun & Priyanka</p>
      <p className="text-xs uppercase tracking-[0.4em] text-gold/60 mt-4">15 · 12 · 2026 · The Leela Palace, Jaipur</p>
    </footer>
  );
}
