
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

    const { auth } = usePage<{ auth: Auth }>().props;

    return (
        <>
            <Head title="Explore | Fragments of Time" />

            <main className="min-h-screen bg-[#F7F3EA] text-[#292522]">

                {/* Navigation */}
                <header className="border-b border-[#C39A5B]/30 bg-[#FFFCF6]">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
                        <Link href="/" className="font-serif text-2xl font-bold tracking-wide text-[#542C35]">
                            Fragments of Time
                        </Link>

                        <ul className="flex items-center gap-8 text-sm">
                            <li>
                                <Link href="/" className="hover:text-[#A65F4B]">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/explore" className="border-b-2 border-[#A65F4B] pb-1 text-[#542C35]">
                                    Explore
                                </Link>
                            </li>

                            {auth.user ? (
                                <>
                                    <li>
                                        <Link href="/my-collection" className="hover:text-[#A65F4B]">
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

                {/* Chapter Heading */}
                <section className="mx-auto max-w-7xl px-8 py-16">
                    <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#A65F4B]">
                        Chapter 01
                    </p>

                    <h1 className="font-serif text-5xl text-[#542C35] md:text-6xl">
                        The Renaissance
                    </h1>

                    <p className="mt-4 text-lg text-[#655343]">
                        1400 – 1600
                    </p>

                    <p className="mt-6 max-w-3xl leading-8 text-[#655343]">
                        A period of renewed interest in classical art, knowledge,
                        and human expression. Renaissance artists explored
                        perspective, proportion, and the beauty of the human form,
                        creating works that continue to inspire generations.
                    </p>
                </section>

                {/* Chapter Navigation */}
                <nav className="mx-auto max-w-7xl px-8">
                    <ul className="flex flex-wrap gap-4 border-b border-[#C39A5B]/40 pb-5 font-serif text-lg">
                        <li>
                            <a href="#renaissance" className="border-b-2 border-[#542C35] pb-5 text-[#542C35]">
                                Renaissance
                            </a>
                        </li>
                        <li>
                            <a href="#baroque" className="text-[#897B69] hover:text-[#542C35]">
                                Baroque & Romanticism
                            </a>
                        </li>
                        <li>
                            <a href="#modern" className="text-[#897B69] hover:text-[#542C35]">
                                Modern & Contemporary
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Artwork Collection */}
                <section id="renaissance" className="mx-auto max-w-7xl px-8 py-12">
                    <header className="mb-8 flex items-center justify-between">
                        <section>
                            <h2 className="font-serif text-3xl text-[#542C35]">
                                Featured Artworks
                            </h2>
                            <p className="mt-2 text-sm text-[#897B69]">
                                Discover the masterpieces of the Renaissance.
                            </p>
                        </section>

                        <p className="text-sm text-[#897B69]">
                            Chapter 01
                        </p>
                    </header>

                    <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Artwork 1 */}
                        <article className="overflow-hidden border border-[#C39A5B]/30 bg-[#FFFCF6]">
                            <img
                                src="https://images.metmuseum.org/CRDImages/ep/original/DT1567.jpg"
                                alt="Renaissance artwork"
                                className="h-72 w-full object-cover"
                            />

                            <section className="p-5">
                                <p className="text-xs uppercase tracking-widest text-[#A65F4B]">
                                    Leonardo da Vinci
                                </p>
                                <h3 className="mt-2 font-serif text-xl text-[#542C35]">
                                    Mona Lisa
                                </h3>
                                <p className="mt-2 text-sm text-[#897B69]">
                                    c. 1503–1519
                                </p>
                                <a href="#" className="mt-5 inline-block text-sm text-[#A65F4B] hover:underline">
                                    View Artwork →
                                </a>
                            </section>
                        </article>

                        {/* Artwork 2 */}
                        <article className="overflow-hidden border border-[#C39A5B]/30 bg-[#FFFCF6]">
                            <img
                                src="https://images.metmuseum.org/CRDImages/ep/original/DP-14901-001.jpg"
                                alt="The Birth of Venus"
                                className="h-72 w-full object-cover"
                            />

                            <section className="p-5">
                                <p className="text-xs uppercase tracking-widest text-[#A65F4B]">
                                    Sandro Botticelli
                                </p>
                                <h3 className="mt-2 font-serif text-xl text-[#542C35]">
                                    The Birth of Venus
                                </h3>
                                <p className="mt-2 text-sm text-[#897B69]">
                                    c. 1484–1486
                                </p>
                                <a href="#" className="mt-5 inline-block text-sm text-[#A65F4B] hover:underline">
                                    View Artwork →
                                </a>
                            </section>
                        </article>

                        {/* Artwork 3 */}
                        <article className="overflow-hidden border border-[#C39A5B]/30 bg-[#FFFCF6]">
                            <img
                                src="https://images.metmuseum.org/CRDImages/ep/original/DP-14901-001.jpg"
                                alt="Renaissance painting"
                                className="h-72 w-full object-cover"
                            />

                            <section className="p-5">
                                <p className="text-xs uppercase tracking-widest text-[#A65F4B]">
                                    Renaissance Artist
                                </p>
                                <h3 className="mt-2 font-serif text-xl text-[#542C35]">
                                    Renaissance Masterpiece
                                </h3>
                                <p className="mt-2 text-sm text-[#897B69]">
                                    15th Century
                                </p>
                                <a href="#" className="mt-5 inline-block text-sm text-[#A65F4B] hover:underline">
                                    View Artwork →
                                </a>
                            </section>
                        </article>

                    </section>
                </section>

                {/* Other Chapters */}
                <section id="baroque" className="mx-auto max-w-7xl px-8 py-10">
                    <h2 className="font-serif text-2xl text-[#542C35]">
                        Chapter 02 — Baroque and Romanticism
                    </h2>
                    <p className="mt-3 text-[#655343]">
                        1600 – 1850
                    </p>
                </section>

                <section id="modern" className="mx-auto max-w-7xl px-8 py-10">
                    <h2 className="font-serif text-2xl text-[#542C35]">
                        Chapter 03 — Modern and Contemporary Art
                    </h2>
                    <p className="mt-3 text-[#655343]">
                        1860 – Present
                    </p>
                </section>


                {/* Complete Artwork Collection */}
                <section className="mx-auto max-w-7xl px-8 py-16">
                    <header className="mb-10">
                        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#A65F4B]">
                            The Collection
                        </p>
                        <h2 className="font-serif text-4xl text-[#542C35]">
                            Explore All Artworks
                        </h2>
                        <p className="mt-3 text-[#655343]">
                            Discover paintings from the Metropolitan Museum of Art collection.
                        </p>
                    </header>

                    <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {artworks.map((artwork) => (
                            <article
                                key={artwork.objectID}
                                className="overflow-hidden border border-[#C39A5B]/30 bg-[#FFFCF6]"
                            >
                                <img
                                    src={artwork.primaryImageSmall}
                                    alt={artwork.title}
                                    loading="lazy"
                                    className="h-72 w-full object-cover"
                                />

                                <section className="p-5">
                                    <h3 className="font-serif text-xl text-[#542C35]">
                                        {artwork.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-[#A65F4B]">
                                        {artwork.artistDisplayName || 'Unknown Artist'}
                                    </p>
                                    <p className="mt-2 text-sm text-[#897B69]">
                                        {artwork.objectDate}
                                    </p>
                                    <p className="mt-2 text-sm text-[#897B69]">
                                        {artwork.medium}
                                    </p>
                                    <a
                                        href={artwork.objectURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 inline-block text-sm text-[#A65F4B] hover:underline"
                                    >
                                        View at The Met →
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => router.post('/my-collection', {
                                            object_id: artwork.objectID,
                                        }, {
                                            preserveScroll: true,
                                        })}
                                        className="mt-4 block bg-[#542C35] px-5 py-2 text-sm text-[#FFFCF6] hover:bg-[#A65F4B]"
                                    >
                                        + Save to My Collection
                                    </button>
                                </section>
                            </article>
                        ))}
                    </section>

                    <nav aria-label="Artwork pages" className="mt-12 flex items-center justify-center gap-6">
                        <button
                            onClick={() => router.get('/explore', { page: pagination.current_page - 1 }, {
                                preserveState: true,
                                preserveScroll: true,
                            })}
                            disabled={pagination.current_page <= 1}
                            className="border border-[#C39A5B] px-5 py-2 text-[#542C35] disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="text-sm text-[#655343]">
                            Page {pagination.current_page}
                        </span>

                        <button
                            onClick={() => router.get('/explore', { page: pagination.current_page + 1 }, {
                                preserveState: true,
                                preserveScroll: true,
                            })}
                            disabled={!pagination.has_more}
                            className="border border-[#C39A5B] px-5 py-2 text-[#542C35] disabled:opacity-40"
                        >
                            Next
                        </button>
                    </nav>
                </section>


                {/* Footer */}
                <footer className="mt-16 bg-[#292522] px-8 py-8 text-center text-[#F7F3EA]">
                    <p className="font-serif text-xl">Fragments of Time</p>
                    <p className="mt-2 text-sm text-[#C39A5B]">
                        Exploring the stories behind art through the ages.
                    </p>
                </footer>

            </main>
        </>
    );
}
