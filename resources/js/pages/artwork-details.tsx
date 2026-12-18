
import { Head, Link, usePage } from '@inertiajs/react';
import type { Auth } from '@/types';
import { logout } from '@/routes';

export default function ArtworkDetails() {

    const { auth } = usePage<{ auth: Auth }>().props;

    return (
        <>
            <Head title="Artwork Details | Fragments of Time" />

            <main className="min-h-screen bg-[#F7F3EA] text-[#292522]">

                {/* Navigation */}
                <header className="border-b border-[#C39A5B]/30 bg-[#FFFCF6]">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
                        <Link href="/" className="font-serif text-2xl font-bold text-[#542C35]">
                            Fragments of Time
                        </Link>

                        <ul className="flex gap-8 text-sm">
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
                                        <Link href="/my-collection" className="hover:text-[#A65F4B]">
                                            My Collection
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={logout()} as="button" className="hover:text-[#A65F4B]">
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

                {/* Back Navigation */}
                <nav className="mx-auto max-w-7xl px-8 pt-8">
                    <Link href="/explore" className="text-sm text-[#A65F4B] hover:underline">
                        ← Back to Gallery
                    </Link>
                </nav>

                {/* Artwork Information */}
                <section className="mx-auto grid max-w-7xl gap-12 px-8 py-12 md:grid-cols-2">

                    {/* Artwork Image */}
                    <figure>
                        <img
                            src="https://www.artic.edu/iiif/2/279f6c4b-6a8d-4b5e-5f0b-8d4b0c7e6a0a/full/843,/0/default.jpg"
                            alt="Sunflowers by Vincent van Gogh"
                            className="w-full border border-[#C39A5B]/40 object-cover shadow-lg"
                        />
                        <figcaption className="mt-3 text-sm text-[#897B69]">
                            A celebrated work of Post-Impressionism.
                        </figcaption>
                    </figure>

                    {/* Artwork Description */}
                    <section className="flex flex-col justify-center">

                        <p className="text-sm uppercase tracking-[0.3em] text-[#A65F4B]">
                            Featured Artwork
                        </p>

                        <h1 className="mt-4 font-serif text-5xl text-[#542C35]">
                            Sunflowers
                        </h1>

                        <p className="mt-4 font-serif text-2xl">
                            Vincent van Gogh
                        </p>

                        <p className="mt-2 text-[#897B69]">
                            1888 · Oil on canvas
                        </p>

                        <p className="mt-8 leading-8 text-[#655343]">
                            Sunflowers is one of Vincent van Gogh's most
                            recognized paintings. Through expressive brushwork
                            and vibrant golden tones, the artist captures the
                            beauty and character of these flowers.
                        </p>

                        {/* Artwork Details */}
                        <section className="mt-8 border-t border-[#C39A5B]/40 pt-6">
                            <h2 className="mb-5 font-serif text-2xl text-[#542C35]">
                                Artwork Details
                            </h2>

                            <dl className="space-y-4 text-sm">
                                <section className="flex justify-between border-b border-[#C39A5B]/20 pb-3">
                                    <dt className="text-[#897B69]">Artist</dt>
                                    <dd>Vincent van Gogh</dd>
                                </section>

                                <section className="flex justify-between border-b border-[#C39A5B]/20 pb-3">
                                    <dt className="text-[#897B69]">Year</dt>
                                    <dd>1888</dd>
                                </section>

                                <section className="flex justify-between border-b border-[#C39A5B]/20 pb-3">
                                    <dt className="text-[#897B69]">Medium</dt>
                                    <dd>Oil on canvas</dd>
                                </section>

                                <section className="flex justify-between border-b border-[#C39A5B]/20 pb-3">
                                    <dt className="text-[#897B69]">Dimensions</dt>
                                    <dd>92 × 73 cm</dd>
                                </section>

                                <section className="flex justify-between border-b border-[#C39A5B]/20 pb-3">
                                    <dt className="text-[#897B69]">Period</dt>
                                    <dd>Post-Impressionism</dd>
                                </section>
                            </dl>
                        </section>

                        {/* Collection Button */}
                        <button
                            type="button"
                            className="mt-8 w-fit bg-[#542C35] px-7 py-3 text-sm text-[#FFFCF6] hover:bg-[#A65F4B]"
                        >
                            ♡ Add to My Collection
                        </button>

                    </section>
                </section>

                {/* Footer */}
                <footer className="mt-12 bg-[#292522] px-8 py-8 text-center text-[#F7F3EA]">
                    <p className="font-serif text-xl">Fragments of Time</p>
                    <p className="mt-2 text-sm text-[#C39A5B]">
                        Art is not just what we see, but how we see the world.
                    </p>
                </footer>

            </main>
        </>
    );
}
