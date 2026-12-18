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

            <main className="min-h-screen bg-[#F7F3EA] text-[#292522]">

                <header className="border-b border-[#C39A5B] px-8 py-5">
                    <nav aria-label="Main navigation" className="flex items-center justify-between">
                        <Link href="/" className="text-2xl font-serif font-bold text-[#542C35]">
                            Fragments of Time
                        </Link>

                        <ul className="flex items-center gap-8">
                            <li>
                                <Link href="/" className="hover:text-[#A65F4B]">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link href="/explore" className="hover:text-[#A65F4B]">
                                    Explore
                                </Link>
                            </li>

                            {auth.user ? (
                                <>
                                    <li>
                                        <Link href="/my-collection" className="text-[#A65F4B]">
                                            My Collection
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={logout()}
                                            as="button"
                                            className="hover:text-[#A65F4B]"
                                        >
                                            Sign Out
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link href="/login" className="hover:text-[#A65F4B]">
                                            Sign In
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/register" className="hover:text-[#A65F4B]">
                                            Sign Up
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </nav>
                </header>

                <section className="mx-auto max-w-6xl px-8 py-16">
                    <p className="text-sm uppercase tracking-[0.3em] text-[#A65F4B]">
                        Your Personal Gallery
                    </p>

                    <h1 className="mt-3 text-5xl font-serif text-[#542C35]">
                        My Collection
                    </h1>

                    <p className="mt-5 max-w-2xl leading-8 text-[#655B50]">
                        A personal space for the artworks that inspire you.
                        Keep your favorite pieces and the thoughts you associate with them.
                    </p>

                    <section aria-label="Saved artworks" className="mt-12">
                        {artworks.length > 0 ? (
                            <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                                {artworks.map((artwork) => (
                                    <li key={artwork.id} className="overflow-hidden border border-[#C39A5B] bg-[#FFFCF6]">
                                        <figure>
                                            <img
                                                src={artwork.primaryImageSmall}
                                                alt={artwork.title}
                                                className="h-64 w-full object-cover"
                                            />
                                            <figcaption className="p-6">
                                                <p className="text-sm text-[#A65F4B]">{artwork.objectDate}</p>

                                                <h2 className="mt-2 text-2xl font-serif text-[#542C35]">
                                                    {artwork.title}
                                                </h2>

                                                <p className="mt-1 text-[#655B50]">{artwork.artistDisplayName}</p>

                                                <section className="mt-5 border-t border-[#D9C8A9] pt-4">
                                                    <h3 className="font-serif text-lg">My Notes</h3>
                                                    {editingId === artwork.id ? (
                                                        <textarea
                                                            value={noteDraft}
                                                            onChange={(e) => setNoteDraft(e.target.value)}
                                                            placeholder="Write your thoughts about this artwork..."
                                                            className="mt-2 w-full border border-[#C39A5B] bg-[#F7F3EA] p-3 text-sm"
                                                            rows={4}
                                                        />
                                                    ) : (
                                                        <p className="mt-2 text-sm leading-6 text-[#655B50]">
                                                            {artwork.note || 'No notes yet.'}
                                                        </p>
                                                    )}
                                                </section>

                                                <nav aria-label={`Actions for ${artwork.title}`} className="mt-6 flex gap-4">
                                                    <Link
                                                        href="/artwork-details"
                                                        className="text-sm text-[#542C35] underline"
                                                    >
                                                        View Artwork
                                                    </Link>

                                                    {editingId === artwork.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    router.put(`/my-collection/${artwork.id}`, {
                                                                        note: noteDraft,
                                                                    }, {
                                                                        preserveScroll: true,
                                                                        onSuccess: () => setEditingId(null),
                                                                    });
                                                                }}
                                                                className="text-sm text-[#542C35] underline"
                                                            >
                                                                Save Note
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => setEditingId(null)}
                                                                className="text-sm text-[#A65F4B] underline"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setEditingId(artwork.id);
                                                                setNoteDraft(artwork.note ?? '');
                                                            }}
                                                            className="text-sm text-[#A65F4B] underline"
                                                        >
                                                            Edit Note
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
                                                        className="text-sm text-[#A65F4B] underline"
                                                    >
                                                        Remove
                                                    </button>
                                                </nav>
                                            </figcaption>
                                        </figure>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <article className="border border-[#C39A5B] bg-[#FFFCF6] px-8 py-16 text-center">
                                <h2 className="text-2xl font-serif text-[#542C35]">
                                    Your collection is empty
                                </h2>

                                <p className="mt-3 text-[#655B50]">
                                    Explore the gallery and save artworks that catch your interest.
                                </p>

                                <Link
                                    href="/explore"
                                    className="mt-6 inline-block bg-[#542C35] px-6 py-3 text-[#FFFCF6]"
                                >
                                    Explore Artworks
                                </Link>
                            </article>
                        )}
                    </section>
                </section>

                <footer className="border-t border-[#C39A5B] px-8 py-8 text-center">
                    <p className="font-serif text-[#542C35]">Fragments of Time</p>
                    <p className="mt-2 text-sm text-[#655B50]">
                        Art is not just what we see, but how we see the world.
                    </p>
                </footer>

            </main>
        </>
    );
}
