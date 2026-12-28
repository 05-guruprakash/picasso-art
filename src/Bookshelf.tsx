import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { habits, work } from './bookNotes';

const books = [
  { title: 'Atomic Habits', file: 'atomic-habits', by: 'James Clear', isbn: '9780735211292', color: '#c9a227', note: habits },
  { title: 'Deep Work', file: 'deep-work', by: 'Cal Newport', isbn: '9781455586691', color: '#1d3557', note: work },
];
const face = 'absolute inset-0 overflow-hidden rounded-r-md [backface-visibility:hidden]';

// Uses public/books/<file>.jpg first, then Open Library, then the title on a plain cover
function Cover({ book }: { book: (typeof books)[number] }) {
  const sources = [`/books/${book.file}.jpg`, `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`];
  const [n, setN] = useState(0);
  return n < sources.length
    ? <img src={sources[n]} alt={`${book.title} cover`} onError={() => setN(n + 1)} className="absolute inset-0 size-full object-cover" />
    : <span className="absolute inset-0 grid place-items-center p-3 text-center text-xl text-white">{book.title}</span>;
}

export default function Bookshelf() {
  const [pick, setPick] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const b = pick === null ? null : books[pick];
  const choose = (i: number | null) => { setPick(i); setOpened(false); setPage(0); };
  return (
    <div className="grid min-h-80 items-center gap-8 md:grid-cols-[auto_1fr]">
      <div className="w-fit self-end border-b-8 border-[#5a3b28] px-4">
        <div className="flex h-72 items-end gap-1">
          {books.map((k, i) => (
            <motion.button key={k.title} aria-label={`Open ${k.title}`} onClick={() => choose(i)} animate={{ opacity: pick === i ? 0 : 1 }} whileHover={{ y: -14 }}
              style={{ background: `linear-gradient(90deg,#0006,#fff4 25%,#0000 60%,#0007), ${k.color}`, height: i ? 256 : 272 }}
              className="relative w-14 shrink-0 cursor-pointer rounded-sm text-sm text-white shadow-lg">
              <span className="absolute inset-0 flex flex-col items-center justify-between py-5 whitespace-nowrap">
                <span className="font-semibold [writing-mode:vertical-rl]">{k.title}</span>
                <span className="text-xs opacity-80 [writing-mode:vertical-rl]">{k.by}</span>
              </span>
              <img src={`/books/${k.file}-spine.png`} alt="" className="absolute inset-0 size-full rounded-sm object-fill opacity-0" onLoad={e => {
                // fit the book to the picture's shape, then hide the drawn lettering
                const img = e.currentTarget, book = img.parentElement!;
                book.style.width = `${Math.min(90, Math.max(36, book.offsetHeight * img.naturalWidth / img.naturalHeight))}px`;
                book.style.background = 'none';
                (img.previousElementSibling as HTMLElement).style.display = 'none';
                img.style.opacity = '1';
              }} />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        {b ? (
          <motion.div key={b.title} initial={{ opacity: 0, x: -220, scale: 0.3, rotate: -10 }} animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }} exit={{ opacity: 0, x: -220, scale: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} onAnimationComplete={() => setOpened(true)} className="mx-auto max-[400px]:[zoom:0.85]">
            <motion.div animate={{ x: opened ? 0 : -80 }} transition={{ duration: 0.8 }} className="relative h-60 w-80 text-[#222] [perspective:1400px]">
              <button onClick={() => setPage((page + 1) % b.note.length)} className="absolute top-0 right-0 flex h-full w-40 cursor-pointer flex-col justify-between rounded-r-md bg-[#fffaf0] p-4 text-left shadow-2xl">
                <span className="my-auto text-sm">{b.note[page]}</span><span className="text-xs opacity-50">{page + 1} / {b.note.length}, tap to turn</span>
              </button>
              <motion.div initial={false} animate={{ rotateY: opened ? -180 : 0 }} transition={{ duration: 0.8, ease: 'easeInOut' }} className="pointer-events-none absolute top-0 right-0 h-full w-40 origin-left [transform-style:preserve-3d]">
                <div className={`${face} flex items-center justify-center p-3 text-center text-xl text-white shadow-xl`} style={{ background: b.color }}>
                  <Cover book={b} />
                </div>
                <div className={`${face} flex flex-col items-center justify-center bg-[#fffaf0] p-4 text-center [transform:rotateY(180deg)]`}>
                  <span className="text-2xl">{b.title}</span><span className="mt-2 text-sm opacity-60">{b.by}</span>
                </div>
              </motion.div>
            </motion.div>
            <div className="mt-4 flex justify-center gap-5 text-sm text-dim">
              <button onClick={() => setPage((page + b.note.length - 1) % b.note.length)} className="cursor-pointer underline hover:text-blue">Previous page</button>
              <button onClick={() => choose(null)} className="cursor-pointer underline hover:text-blue">Put it back</button>
            </div>
          </motion.div>
        ) : <p className="text-center text-dim">Pick a book from the shelf.</p>}
      </AnimatePresence>
    </div>
  );
}