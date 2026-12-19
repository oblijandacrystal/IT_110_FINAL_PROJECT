
import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import type { Auth } from '@/types';
import { logout } from '@/routes';

interface Artwork {
    id: number;
    objectID: number;
    title: string;
    artistDisplayName: string;
    objectDate: string;
    primaryImageSmall: string;
    objectURL: string;
    note: string | null;
}

interface Props {
    artworks: Artwork[];
}

export default function MyCollection({ artworks }: Props) {
    const { auth } = usePage<{ auth: Auth }>().props;

    const [editingId, setEditingId] = useState<number | null>(null);
    const [noteDraft, setNoteDraft] = useState('');

    return (
        <>
            <Head title="My Collection | Fragments of Time" />

            <main className="min-h-screen bg-[#E9DDC8] text-[#302219]">

                <header className="sticky top-0 z-20 border-b border-[#D6B779]/30 bg-[#211811]/95 shadow-lg backdrop-blur-sm">
                    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
                        <Link
                            href="/"
                            className="font-serif text-xl tracking-widest text-[#D6B779] transition-colors hover:text-[#F2E8D5]"
                        >
                            FRAGMENTS OF TIME
                        </Link>

                        <ul className="flex items-center gap-6 text-xs tracking-wider text-[#F2E8D5]">
                            <li>
                                <Link href="/" className="transition-colors hover:text-[#D6B779]">
                                    HOME
                                </Link>
                            </li>

                            <li>
                                <Link href="/explore" className="transition-colors hover:text-[#D6B779]">
                                    EXPLORE
                                </Link>
                            </li>

                            {auth.user ? (
                                <>
                                    <li>
                                        <Link href="/my-collection" className="border-b border-[#D6B779] pb-2 text-[#D6B779]">
                                            MY COLLECTION
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            href={logout()}
                                            method="post"
                                            as="button"
                                            className="border border-[#D6B779] px-4 py-2 transition-all duration-300 hover:bg-[#D6B779] hover:text-[#211811]"
                                        >
                                            SIGN OUT
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link href="/login" className="transition-colors hover:text-[#D6B779]">
                                            SIGN IN
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            href="/register"
                                            className="border border-[#D6B779] px-4 py-2 transition-all duration-300 hover:bg-[#D6B779] hover:text-[#211811]"
                                        >
                                            JOIN US
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </nav>
                </header>

                <section className="relative overflow-hidden bg-[#211811] px-8 py-24 text-center text-[#F2E8D5] md:py-28">
                    <p className="text-xs tracking-[0.5em] text-[#D6B779]">
                        YOUR PERSONAL ARCHIVE
                    </p>

                    <h1 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
                        A Place to
                        <br />
                        <span className="italic text-[#D6B779]">
                            Remember Art
                        </span>
                    </h1>

                    <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#D8C9B2] md:text-base">
                        A personal space for the artworks that inspire you.
                        Preserve your favorite masterpieces, write down your
                        thoughts, and create a collection of your own.
                    </p>

                    <p className="mt-12 text-xs tracking-[0.3em] text-[#A98A5B]">
                        COLLECT · REFLECT · REMEMBER
                    </p>

                    <span className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                    <span className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                </section>

                {/*Asa gi save/ personal collection*/}
                <section className="mx-auto max-w-7xl px-8 py-20 md:px-12">

                    <header className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#A98A5B]/40 pb-8">
                        <section>
                            <p className="text-xs tracking-[0.35em] text-[#89643E]">
                                YOUR PRESERVED MASTERPIECES
                            </p>

                            <h2 className="mt-4 font-serif text-4xl text-[#302219] md:text-5xl">
                                My Collection
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-[#655343]">
                                Every artwork tells a story. Keep the pieces
                                that inspire you and the memories you associate
                                with each one.
                            </p>
                        </section>

                        <section className="border border-[#A98A5B]/50 bg-[#F2E8D5] px-7 py-5 text-center shadow-sm">
                            <p className="font-serif text-3xl text-[#302219]">
                                {artworks.length}
                            </p>

                            <p className="mt-1 text-xs tracking-widest text-[#89643E]">
                                {artworks.length === 1 ? 'ARTWORK SAVED' : 'ARTWORKS SAVED'}
                            </p>
                        </section>
                    </header>

                    {/* Artworks*/}
                    <section aria-label="Saved artworks">
                        {artworks.length > 0 ? (
                            <ul className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
                                {artworks.map((artwork) => (
                                    <li
                                        key={artwork.id}
                                        className="group flex h-full flex-col overflow-hidden border border-[#A98A5B]/50 bg-[#302219] shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D6B779] hover:shadow-2xl"
                                    >
                                        <figure className="relative overflow-hidden bg-[#211811]">
                                            <img
                                                src={artwork.primaryImageSmall}
                                                alt={artwork.title}
                                                loading="lazy"
                                                className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />

                                            <figcaption className="absolute bottom-0 left-0 bg-[#211811]/85 px-4 py-2 text-xs tracking-widest text-[#D6B779]">
                                                FROM YOUR ARCHIVE
                                            </figcaption>
                                        </figure>

                                        <section className="flex flex-1 flex-col p-6">

                                            <p className="text-xs tracking-widest text-[#A98A5B]">
                                                {artwork.objectDate || 'DATE UNAVAILABLE'}
                                            </p>

                                            <h3 className="mt-3 font-serif text-2xl leading-snug text-[#D6B779]">
                                                {artwork.title}
                                            </h3>

                                            <p className="mt-3 text-sm text-[#E6D9C4]">
                                                {artwork.artistDisplayName || 'Unknown Artist'}
                                            </p>

                                            {/* Personal Notes */}
                                            <section className="mt-7 border-t border-[#A98A5B]/40 pt-5">
                                                <p className="text-xs tracking-[0.25em] text-[#D6B779]">
                                                    YOUR JOURNAL
                                                </p>

                                                <h4 className="mt-3 font-serif text-xl text-[#F2E8D5]">
                                                    My Notes
                                                </h4>

                                                {editingId === artwork.id ? (
                                                    <>
                                                        <textarea
                                                            value={noteDraft}
                                                            onChange={(e) => setNoteDraft(e.target.value)}
                                                            placeholder="Write your thoughts about this artwork..."
                                                            maxLength={1000}
                                                            className="mt-4 w-full resize-y border border-[#A98A5B] bg-[#E9DDC8] p-4 text-sm leading-7 text-[#302219] outline-none transition focus:border-[#D6B779] focus:ring-1 focus:ring-[#D6B779]"
                                                            rows={4}
                                                        />

                                                        <p className="mt-2 text-right text-xs text-[#BDA98B]">
                                                            {noteDraft.length}/1000 characters
                                                        </p>
                                                    </>
                                                ) : (
                                                    <p className="mt-3 min-h-20 whitespace-pre-wrap border-l-2 border-[#A98A5B] bg-[#211811]/50 px-4 py-3 text-sm leading-7 text-[#D8C9B2]">
                                                        {artwork.note || 'No notes yet. Preserve your thoughts about this artwork here.'}
                                                    </p>
                                                )}
                                            </section>

                                            {/* Artwork Actions */}
                                            <section className="mt-auto pt-6">
                                                <a
                                                    href={artwork.objectURL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mb-5 inline-block text-sm text-[#D6B779] transition-colors hover:text-[#F2E8D5] hover:underline"
                                                >
                                                    View Original Artwork ↗
                                                </a>

                                                <section className="flex flex-wrap gap-2 border-t border-[#A98A5B]/40 pt-5">
                                                    {editingId === artwork.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    router.put(
                                                                        `/my-collection/${artwork.id}`,
                                                                        { note: noteDraft },
                                                                        {
                                                                            preserveScroll: true,
                                                                            onSuccess: () => setEditingId(null),
                                                                        }
                                                                    );
                                                                }}
                                                                className="flex-1 bg-[#D6B779] px-4 py-3 text-xs tracking-widest text-[#211811] transition-all duration-300 hover:bg-[#F2E8D5] active:scale-95"
                                                            >
                                                                SAVE NOTE
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setEditingId(null);
                                                                    setNoteDraft('');
                                                                }}
                                                                className="flex-1 border border-[#A98A5B] px-4 py-3 text-xs tracking-widest text-[#E9DDC8] transition-all duration-300 hover:bg-[#A98A5B]/20 active:scale-95"
                                                            >
                                                                CANCEL
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setEditingId(artwork.id);
                                                                setNoteDraft(artwork.note ?? '');
                                                            }}
                                                            className="flex-1 border border-[#D6B779] px-4 py-3 text-xs tracking-widest text-[#D6B779] transition-all duration-300 hover:bg-[#D6B779] hover:text-[#211811] active:scale-95"
                                                        >
                                                            EDIT NOTE
                                                        </button>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (window.confirm('Are you sure you want to remove this artwork?')) {
                                                                router.delete(`/my-collection/${artwork.id}`, {
                                                                    preserveScroll: true,
                                                                });
                                                            }
                                                        }}
                                                        className="border border-[#A65F4B] px-4 py-3 text-xs tracking-widest text-[#D8A18F] transition-all duration-300 hover:bg-[#A65F4B] hover:text-white active:scale-95"
                                                    >
                                                        REMOVE
                                                    </button>
                                                </section>
                                            </section>
                                        </section>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <article className="border border-[#A98A5B]/50 bg-[#302219] px-8 py-20 text-center shadow-md">
                                <p className="text-xs tracking-[0.35em] text-[#D6B779]">
                                    A NEW CHAPTER BEGINS
                                </p>

                                <h3 className="mt-5 font-serif text-3xl text-[#F2E8D5]">
                                    Your Archive is Empty
                                </h3>

                                <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#D8C9B2]">
                                    Every personal collection begins with a single
                                    masterpiece. Visit our exhibition hall and
                                    discover the artworks you would like to preserve.
                                </p>

                                <Link
                                    href="/explore"
                                    className="mt-8 inline-block border border-[#D6B779] bg-[#D6B779] px-8 py-4 text-xs tracking-widest text-[#211811] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2E8D5] hover:shadow-lg"
                                >
                                    EXPLORE THE GALLERY →
                                </Link>
                            </article>
                        )}
                    </section>
                </section>

                <footer className="border-t border-[#A98A5B]/30 bg-[#17110D] px-8 py-10 text-center text-[#BDA98B]">
                    <p className="font-serif text-xl tracking-widest text-[#D6B779]">
                        FRAGMENTS OF TIME
                    </p>

                    <p className="mt-3 text-sm">
                        Art is not just what we see, but how we see the world.
                    </p>

                    <p className="mt-5 text-xs tracking-widest text-[#89643E]">
                        YOUR PERSONAL ARTISTIC ARCHIVE
                    </p>
                </footer>

            </main>
        </>
    );
}
