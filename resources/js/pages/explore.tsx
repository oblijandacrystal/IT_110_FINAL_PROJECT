
import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import type { Auth } from '@/types';
import { logout } from '@/routes';

interface Artwork {
    objectID: number;
    title: string;
    artistDisplayName: string;
    objectDate: string;
    medium: string;
    primaryImageSmall: string;
    objectURL: string;
}

interface Pagination {
    current_page: number;
    per_page: number;
    total_objects: number;
    has_more: boolean;
}

interface Props {
    artworks: Artwork[];
    pagination: Pagination;
}

export default function Explore({ artworks, pagination }: Props) {
    const { auth, flash } = usePage<{
        auth: Auth;
        flash: {
            success?: string | null;
        };
    }>().props;

    const [savedArtworks, setSavedArtworks] = useState<number[]>([]);

    return (
        <>
            <Head title="Explore | Fragments of Time" />

            <main className="min-h-screen bg-[#E9DDC8] text-[#302219]">

                {/* Navigation*/}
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
                                <Link href="/explore" className="border-b border-[#D6B779] pb-2 text-[#D6B779]">
                                    EXPLORE
                                </Link>
                            </li>

                            {auth.user ? (
                                <>
                                    <li>
                                        <Link href="/my-collection" className="transition-colors hover:text-[#D6B779]">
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

                {/* Exhibition Intro*/}
                <section className="relative overflow-hidden bg-[#211811] px-8 py-24 text-center text-[#F2E8D5] md:py-32">
                    <p className="text-xs tracking-[0.5em] text-[#D6B779]">
                        THE MUSEUM COLLECTION
                    </p>

                    <h1 className="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
                        An Exhibition
                        <br />
                        <span className="italic text-[#D6B779]">
                            Through Time
                        </span>
                    </h1>

                    <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#D8C9B2] md:text-base">
                        Step into a world of artistic expression.
                        Discover remarkable paintings, the artists behind them,
                        and the stories preserved throughout history.
                    </p>

                    <p className="mt-12 text-xs tracking-[0.3em] text-[#A98A5B]">
                        DISCOVER · ADMIRE · PRESERVE
                    </p>

                    <span className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                    <span className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                </section>

                {/* Gllery*/}
                <section className="mx-auto max-w-7xl px-8 py-20 md:px-12">

                    <header className="mb-12 border-b border-[#A98A5B]/40 pb-8">
                        <p className="text-xs tracking-[0.35em] text-[#89643E]">
                            THE ART COLLECTION
                        </p>

                        <h2 className="mt-4 font-serif text-4xl text-[#302219] md:text-5xl">
                            Discover the Masterpieces
                        </h2>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#655343]">
                            A selection of paintings from the Metropolitan Museum
                            of Art. Each piece offers a glimpse into a different
                            moment in artistic history.
                        </p>
                    </header>

                    {/*message if success*/}
                    {flash.success && (
                        <p
                            role="status"
                            aria-live="polite"
                            className="mb-8 border border-[#7D8964] bg-[#E2E7D7] px-5 py-4 text-sm text-[#43513A]"
                        >
                            ✓ {flash.success}
                        </p>
                    )}

                    {/*Artwork Cards */}
                    <section aria-label="Artwork gallery" className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {artworks.map((artwork) => (
                            <article
                                key={artwork.objectID}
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
                                        MUSEUM COLLECTION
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

                                    <p className="mt-2 text-xs leading-6 text-[#BDA98B]">
                                        {artwork.medium || 'Medium unavailable'}
                                    </p>

                                    <a
                                        href={artwork.objectURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-block text-sm text-[#D6B779] transition-colors hover:text-[#F2E8D5] hover:underline"
                                    >
                                        Discover Artwork ↗
                                    </a>

                                    <button
                                        type="button"
                                        disabled={savedArtworks.includes(artwork.objectID)}
                                        onClick={() => {
                                            router.post(
                                                '/my-collection',
                                                {
                                                    object_id: artwork.objectID,
                                                },
                                                {
                                                    preserveScroll: true,
                                                    onSuccess: () => {
                                                        setSavedArtworks((previous) =>
                                                            previous.includes(artwork.objectID)
                                                                ? previous
                                                                : [...previous, artwork.objectID]
                                                        );
                                                    },
                                                }
                                            );
                                        }}
                                        className={`mt-auto mt-6 w-full border px-5 py-4 text-xs tracking-widest transition-all duration-300 ${
                                            savedArtworks.includes(artwork.objectID)
                                                ? 'cursor-not-allowed border-[#A98A5B] bg-[#E9DDC8] text-[#302219]'
                                                : 'border-[#D6B779] bg-[#D6B779] text-[#211811] hover:-translate-y-1 hover:bg-[#F2E8D5] hover:shadow-lg active:scale-95'
                                        }`}
                                    >
                                        {savedArtworks.includes(artwork.objectID)
                                            ? '✓ SAVED TO YOUR COLLECTION'
                                            : '+ SAVE TO MY COLLECTION'}
                                    </button>
                                </section>
                            </article>
                        ))}

                        {artworks.length === 0 && (
                            <article className="col-span-full border border-[#A98A5B]/40 bg-[#302219] px-8 py-16 text-center">
                                <h3 className="font-serif text-3xl text-[#D6B779]">
                                    The Gallery Awaits
                                </h3>

                                <p className="mt-4 text-sm text-[#D8C9B2]">
                                    No artworks are available at the moment. Please try again later.
                                </p>
                            </article>
                        )}
                    </section>

                    {/* Pagination*/}
                    <nav
                        aria-label="Artwork pages"
                        className="mt-16 flex items-center justify-center gap-6"
                    >
                        <button
                            type="button"
                            onClick={() =>
                                router.get(
                                    '/explore',
                                    { page: pagination.current_page - 1 },
                                    {
                                        preserveState: true,
                                        preserveScroll: true,
                                    }
                                )
                            }
                            disabled={pagination.current_page <= 1}
                            className="border border-[#89643E] px-6 py-3 text-xs tracking-widest text-[#302219] transition-all duration-300 hover:bg-[#211811] hover:text-[#D6B779] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            ← PREVIOUS
                        </button>

                        <span className="text-sm tracking-widest text-[#655343]">
                            PAGE {pagination.current_page}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                router.get(
                                    '/explore',
                                    { page: pagination.current_page + 1 },
                                    {
                                        preserveState: true,
                                        preserveScroll: true,
                                    }
                                )
                            }
                            disabled={!pagination.has_more}
                            className="border border-[#89643E] px-6 py-3 text-xs tracking-widest text-[#302219] transition-all duration-300 hover:bg-[#211811] hover:text-[#D6B779] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            NEXT →
                        </button>
                    </nav>
                </section>

                {/* Footer ngani */}
                <footer className="border-t border-[#A98A5B]/30 bg-[#17110D] px-8 py-10 text-center text-[#BDA98B]">
                    <p className="font-serif text-xl tracking-widest text-[#D6B779]">
                        FRAGMENTS OF TIME
                    </p>

                    <p className="mt-3 text-sm">
                        Discover the stories behind every masterpiece.
                    </p>

                    <p className="mt-5 text-xs tracking-widest text-[#89643E]">
                        AN ARTISTIC JOURNEY THROUGH THE AGES
                    </p>
                </footer>

            </main>
        </>
    );
}
