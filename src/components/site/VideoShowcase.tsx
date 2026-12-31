import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { useLang, tx } from "@/lib/i18n";

type Reel = { id: string; title: { en: string; ar: string } };
const folder = "https://drive.google.com/drive/folders/1q712CtbGRKeQQt75khB4qAJMBz4IZdFo";

const bunsUp = [
  "1URl8njtL59HoAZHrYbyFYpP69x565esI",
  "17m7H1Zf6onMyC6uc_xTgCiddInoInpYF",
  "1Wu-dUZTe3uU_4qQcr-nLB-hHeqJZQ1vR",
  "1QtmFZ3JFYa5v0-ThIBVQfSX_Z7cnQP5m",
  "1dZd12Q2ABJXqkTGSMY4Ky_ys3rLRPQzo",
  "1rUJysDZYUmA0QlJn7uEdQuVQ7mcS0VcV",
  "1xTjo0EkztCCeIxSVfGTr9OH03QtPmvpK",
  "13E_nYsOiI_LSt474Ofchtv-wLHLkhB4T",
  "12QQBD9XO0vyCORLYt0hyU5oC-41EHDvR",
  "1f3rheEovQAUqMxCCXHZ51y7np668E5B0",
  "1L0lgtRO3vgmGNoqIHjqYa1gboBVOinrS",
  "12gkJO4Fsj4FMYcWb46yexh6z_sLwNFKk",
  "1yH8vqUe9l0z14fp5qzl9MgRkXH94dgIu",
  "1mpE2SWWhUM0dGKLCpa79cGX5RKxCIiqW"
].map((id, i): Reel => ({
  id, title: tx(`Buns Up · Reel ${i + 1}`, `بانز أب · ريل ${i + 1}`),
}));

const originalReels = [
  "1lMGZnmawwRq174ckUSO-OI9KZ89wB7gk",
  "1MxDNKGrGTtmDotw-nRVV2fbGUgocBUsh",
  "1sQ4N1ONn7UfqhKjMsDDqlGsp8UfZkdg-",
  "1WDmAXQrEq7EHzwps6RPxY2hMR0rxP2kt",
  "1ARpYLbeeZzID3REPQHtwLt7raJ0S8eV8",
  "1Bqcffm903fiKJ13nHbmDEwF-BfBf0rtN",
  "1HfMuvcV-pZKFb_LCIvGPH_BYQZnpIZol",
  "19TlSjDOXeAvlg7zJlFI88ntSdxW7W-V1",
  "1SLrviaJvAnrq8WH-HQOhTtzLVvMMoWeh"
].map((id, i): Reel => ({
  id, title: tx(`Reel ${i + 1}`, `ريل ${i + 1}`),
}));

const thumb = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;
const view = (id: string) => `https://drive.google.com/file/d/${id}/view`;

function ReelCard({ reel, index, onPlay }: { reel: Reel; index: number; onPlay: (r: Reel) => void }) {
  const { t } = useLang();
  const [ok, setOk] = useState(true);
  return (
    <motion.button
      type="button"
      aria-label={t(tx("Play ", "تشغيل ")) + t(reel.title)}
      onClick={() => onPlay(reel)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-2 text-start shadow-lg transition-shadow hover:shadow-[0_24px_64px_-16px_rgba(255,46,136,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink"
    >
      {ok ? (
        <img src={thumb(reel.id)} alt="" loading="lazy" decoding="async" onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 bg-gradient-brand opacity-40" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <span className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/25 backdrop-blur-md transition-transform group-hover:scale-110 sm:h-14 sm:w-14">
          <Play size={18} className="translate-x-px fill-white text-white" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium text-white sm:p-4 sm:text-sm">{t(reel.title)}</span>
    </motion.button>
  );
}

function VideoModal({ reel, onClose }: { reel: Reel | null; onClose: () => void }) {
  const { t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!reel || !element) return;
    const previous = document.body.style.overflow;
    const focused = document.activeElement;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
      if (focused instanceof HTMLElement) focused.focus();
    };
  }, [reel]);

  return (
    <dialog ref={dialog}
      aria-label={reel ? t(reel.title) : t(tx("Video player", "مشغل الفيديو"))}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="m-auto max-h-[96dvh] w-[min(94vw,420px)] overflow-y-auto rounded-3xl border border-white/15 bg-ink p-3 text-white shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-lg"
    >
      {reel && (
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-semibold">{t(reel.title)}</h3>
            <button type="button" onClick={onClose} aria-label={t(tx("Close player", "إغلاق المشغل"))}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 hover:bg-white/15">
              <X size={18} />
            </button>
          </div>
          <iframe src={`https://drive.google.com/file/d/${reel.id}/preview`} title={t(reel.title)}
            allow="autoplay; encrypted-media; fullscreen" allowFullScreen
            className="mx-auto block aspect-[9/16] max-h-[72dvh] w-full rounded-2xl border-0 bg-black" />
          <a href={view(reel.id)} target="_blank" rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/15 p-3 text-sm text-white/80 hover:text-white">
            {t(tx("Open video in Google Drive", "افتح الفيديو على Google Drive"))}<ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </dialog>
  );
}

export function VideoShowcase() {
  const { t } = useLang();
  const [active, setActive] = useState<Reel | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [archive, setArchive] = useState(false);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="label-tag mb-4">{t(tx("Our Work", "أعمالنا"))}</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-700 text-white">
            {t(tx("Content that", "محتوى"))}{" "}
            <span className="text-gradient-brand">{t(tx("performs.", "يصنع الفرق."))}</span>
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 glass p-3 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-tag mb-2">{t(tx("Brand portfolio", "أعمال البراند"))}</p>
              <h3 className="font-display text-3xl text-white sm:text-4xl">Buns Up</h3>
              <p className="mt-2 text-sm text-white/60">{t(tx("Explore 14 short-form videos.", "شاهد 14 فيديو ريلز."))}</p>
            </div>
            <a href={folder} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/80 hover:border-pink/60 hover:text-white">
              {t(tx("Open full collection", "افتح المجموعة الكاملة"))}<ArrowUpRight size={15} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {bunsUp.slice(0, expanded ? bunsUp.length : 8).map((reel, i) => (
              <ReelCard key={reel.id} reel={reel} index={i} onPlay={setActive} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-white hover:brightness-110">
              {expanded ? t(tx("Show fewer", "عرض أقل")) : t(tx("View all 14 reels", "عرض كل الـ14 ريل"))}
              <ChevronDown size={16} className={expanded ? "rotate-180" : ""} />
            </button>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <button type="button" aria-expanded={archive} onClick={() => setArchive(!archive)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 px-5 py-5 text-start hover:border-pink/40">
            <span className="font-display text-xl font-semibold text-white">{t(tx("More of our work", "المزيد من أعمالنا"))}</span>
            <span className="flex items-center gap-3 text-sm text-white/60">
              {t(tx("9 videos", "9 فيديوهات"))}<ChevronDown size={18} className={archive ? "rotate-180" : ""} />
            </span>
          </button>
          {archive && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {originalReels.map((reel, i) => <ReelCard key={reel.id} reel={reel} index={i} onPlay={setActive} />)}
            </div>
          )}
        </div>
      </div>
      <VideoModal reel={active} onClose={() => setActive(null)} />
    </section>
  );
}
