import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Calendar, Clock, MapPin, Phone, Map as MapIcon, CalendarPlus, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { CALENDAR, COPY, COUPLE, EVENTS, type InviteEvent } from "@/config";
import { downloadIcs } from "@/lib/ics";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.2 } } };

function useItem(): Variants {
  const reduce = useReducedMotion();
  return reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
}

function Item({ children, className = "" }: { children: ReactNode; className?: string }) {
  const v = useItem();
  return (
    <motion.div variants={v} className={className}>
      {children}
    </motion.div>
  );
}

function SlideRow({ children, from = -24 }: { children: ReactNode; from?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : { hidden: { opacity: 0, x: from }, show: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
      className="flex items-start justify-center gap-2.5 text-ivory"
    >
      {children}
    </motion.div>
  );
}

function Script({ children, className = "text-5xl" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={
        reduce
          ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
          : { hidden: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.2, ease: "easeInOut" } } }
      }
      className={`font-display italic font-medium leading-tight text-gold-gradient gold-glow px-2 py-1 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Divider() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : { hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 0.8 } } }}
      className="mx-auto my-2 flex w-40 items-center gap-2"
    >
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold" />
    </motion.div>
  );
}

const Arabic = ({ children, className = "text-3xl" }: { children: ReactNode; className?: string }) => (
  <Item>
    <p dir="rtl" lang="ar" className={`font-arabic leading-loose text-gold-soft ${className}`}>
      {children}
    </p>
  </Item>
);

export function Monogram({ onTap }: { onTap: () => void }) {
  return (
    <Item>
      <button
        type="button"
        onClick={onTap}
        aria-label="A&A monogram – tap for flower rain"
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 shadow-[0_0_24px_-4px_var(--gold)] transition-transform active:scale-95"
      >
        <span className="font-display text-2xl italic text-gold-gradient">{COUPLE.monogram}</span>
      </button>
    </Item>
  );
}

function Heart() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 12 } } }}
      className="relative mx-auto my-1 h-16 w-16"
    >
      <motion.svg
        viewBox="0 0 24 24"
        className="h-full w-full drop-shadow-[0_0_10px_var(--gold)]"
        animate={reduce ? {} : { scale: [1, 1.12, 1, 1.08, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, delay: 0.8 }}
      >
        <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3 4.5 6.6 4.5c2.1 0 3.7 1.2 5.4 3.2 1.7-2 3.3-3.2 5.4-3.2 3.6 0 5.8 3.7 4.2 7.3C19.5 16.4 12 21 12 21z" fill="var(--gold)" />
      </motion.svg>
      <span className="absolute inset-0 flex items-center justify-center pb-1 font-serif text-xs font-semibold tracking-wider text-navy-deep">Weds</span>
    </motion.div>
  );
}

function EventScene({ ev }: { ev: InviteEvent }) {
  const Icon = ({ children }: { children: ReactNode }) => <span className="mt-0.5 shrink-0 text-gold">{children}</span>;
  return (
    <>
      <Arabic className="text-2xl">{COPY.inshaAllah}</Arabic>
      <Script className="text-6xl">{ev.title}</Script>
      <Divider />
      <div className="mt-2 space-y-3 font-serif text-lg">
        <SlideRow>
          <Icon><Calendar size={18} /></Icon>
          <span>{ev.dateLabel}</span>
        </SlideRow>
        <SlideRow from={24}>
          <Icon><Clock size={18} /></Icon>
          <span>{ev.timeLabel}</span>
        </SlideRow>
        <SlideRow>
          <Icon><MapPin size={18} /></Icon>
          <span className="max-w-[260px]">
            <span className="block font-bold tracking-wider">{ev.venue}</span>
            {ev.venueSub && <span className="block text-sm tracking-wider">{ev.venueSub}</span>}
            <span className="block text-base text-ivory/80">{ev.address}</span>
          </span>
        </SlideRow>
      </div>
    </>
  );
}

function DrawHeart() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)]"
      animate={reduce ? {} : { scale: [1, 1, 1.12, 1, 1.08, 1] }}
      transition={{ duration: 1.6, delay: 1.6, repeat: Infinity, repeatDelay: 0.3 }}
    >
      <motion.path
        d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3 4.5 6.6 4.5c2.1 0 3.7 1.2 5.4 3.2 1.7-2 3.3-3.2 5.4-3.2 3.6 0 5.8 3.7 4.2 7.3C19.5 16.4 12 21 12 21z"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.2"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
    </motion.svg>
  );
}

function SaveTheDate() {
  const cells: (number | null)[] = [...Array<null>(CALENDAR.firstWeekday).fill(null), ...Array.from({ length: CALENDAR.days }, (_, i) => i + 1)];
  const marked = new Set(EVENTS.map((e) => e.day));
  return (
    <>
      <Script className="text-4xl">{COPY.saveTheDate}</Script>
      <Item>
        <p className="font-serif text-sm tracking-[0.3em] text-gold-soft">{CALENDAR.year} · {CALENDAR.monthLabel}</p>
      </Item>
      <Item className="mx-auto mt-3 w-full max-w-[300px]">
        <div className="grid grid-cols-7 gap-y-2 text-center font-serif">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="text-xs tracking-wider text-gold">{d}</span>
          ))}
          {cells.map((d, i) => (
            <span key={i} className={`relative mx-auto flex h-8 w-8 items-center justify-center text-sm ${d && marked.has(d) ? "font-bold text-gold" : "text-ivory/80"}`}>
              {d}
              {d && marked.has(d) && <DrawHeart />}
            </span>
          ))}
        </div>
      </Item>
      <Item>
        <p className="mt-3 font-serif text-sm italic tracking-wider text-gold-soft">19 Nikah · 21 Walima</p>
      </Item>
    </>
  );
}

function FinalScene({ onReplay }: { onReplay: () => void }) {
  const btn = "flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-serif text-sm font-semibold transition-transform active:scale-95";
  const primary = `${btn} shimmer bg-gold-gradient text-navy-deep shadow-[0_6px_20px_-8px_var(--gold)]`;
  const ghost = `${btn} border border-gold/60 text-gold-soft`;
  const [nikah, walima] = EVENTS as [InviteEvent, InviteEvent];
  return (
    <>
      <Script className="text-3xl">{COPY.finalHeading}</Script>
      <div className="mt-3 grid w-full grid-cols-2 gap-2.5">
        {EVENTS.map((e) => (
          <Item key={e.id} className="min-w-0 rounded-xl border border-gold/40 bg-navy/60 p-3 text-left backdrop-blur-sm">
            <p className="font-display italic font-medium text-2xl text-gold-gradient">{e.title}</p>
            <p className="mt-1 font-serif text-sm text-ivory">{e.shortDate}</p>
            <p className="font-serif text-xs text-ivory/80">7:30 PM</p>
            <p className="mt-1 break-words font-serif text-xs font-bold tracking-wide text-gold-soft">{e.venue}</p>
          </Item>
        ))}
      </div>
      <Item className="mt-4 grid w-full grid-cols-2 gap-2.5">
        <a className={primary} href={nikah.mapUrl} target="_blank" rel="noreferrer"><MapIcon size={16} />Nikah Map</a>
        <a className={primary} href={walima.mapUrl} target="_blank" rel="noreferrer"><MapIcon size={16} />Walima Map</a>
        <button type="button" className={ghost} onClick={() => downloadIcs(nikah)}><CalendarPlus size={16} />Nikah Calendar</button>
        <button type="button" className={ghost} onClick={() => downloadIcs(walima)}><CalendarPlus size={16} />Walima Calendar</button>
        <a className={ghost} href={COPY.phoneTel}><Phone size={16} />Call</a>
        <button type="button" className={ghost} onClick={onReplay}><RotateCcw size={16} />Replay</button>
      </Item>
    </>
  );
}

export function Scene({ index, onMonogram, onReplay }: { index: number; onMonogram: () => void; onReplay: () => void }) {
  let body: ReactNode = null;
  switch (index) {
    case 0:
      body = (<><Arabic className="text-4xl">{COPY.salamArabic}</Arabic><Script className="text-4xl">{COPY.salam}</Script></>);
      break;
    case 1:
      body = (
        <>
          <Arabic className="text-3xl">{COPY.bismillahArabic}</Arabic>
          <Item><p className="mx-auto max-w-[290px] font-serif text-lg italic text-ivory/90">{COPY.bismillah}</p></Item>
          <div className="mt-5"><Monogram onTap={onMonogram} /></div>
        </>
      );
      break;
    case 2:
      body = (
        <>
          <Item><p className="font-serif text-lg italic text-gold-soft">{COPY.blessingsOf}</p></Item>
          <Divider />
          <Item><p className="font-serif text-2xl font-bold tracking-wider text-ivory">{COPY.host}</p></Item>
          <Item><p className="mx-auto mt-4 max-w-[300px] font-serif text-lg leading-relaxed text-ivory/90">{COPY.request}</p></Item>
        </>
      );
      break;
    case 3:
      body = (
        <>
          <Script className="text-4xl">{COUPLE.groom}</Script>
          <Item><p className="font-serif text-sm italic text-ivory/80">{COUPLE.groomParent}</p></Item>
          <Heart />
          <Script className="text-4xl">{COUPLE.bride}</Script>
          <Item><p className="font-serif text-sm italic text-ivory/80">{COUPLE.brideParent}</p></Item>
        </>
      );
      break;
    case 4:
      body = <EventScene ev={EVENTS[0]!} />;
      break;
    case 5:
      body = <EventScene ev={EVENTS[1]!} />;
      break;
    case 6:
      body = <SaveTheDate />;
      break;
    case 7:
      body = (
        <>
          <Item><p className="font-serif text-xl font-bold tracking-[0.4em] text-ivory">{COPY.barakallah}</p></Item>
          <Script className="text-4xl">{COPY.duaTitle}</Script>
          <Arabic className="text-2xl">{COPY.duaArabic}</Arabic>
          <Item><p className="mx-auto max-w-[300px] font-serif text-base italic text-gold-soft">{COPY.duaTranslit}</p></Item>
          <Item><p className="mx-auto mt-3 max-w-[300px] font-serif text-base text-ivory/90">{COPY.duaMeaning}</p></Item>
        </>
      );
      break;
    case 8:
      body = (
        <>
          <Item><p className="font-serif text-base font-semibold tracking-[0.3em] text-gold">{COPY.compliments.toUpperCase()}</p></Item>
          <Script className="text-3xl">{COPY.complimentsFrom}</Script>
          <Item>
            <a href={COPY.phoneTel} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-5 font-serif text-lg text-ivory">
              <Phone size={16} className="text-gold" />{COPY.phoneDisplay}
            </a>
          </Item>
        </>
      );
      break;
    default:
      body = <FinalScene onReplay={onReplay} />;
  }
  return (
    <motion.div
      key={index}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(7rem,calc(env(safe-area-inset-top)+6rem))] text-center"
      variants={container}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      {body}
    </motion.div>
  );
}
