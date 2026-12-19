
import { Head, Link, usePage } from '@inertiajs/react';
import { login, register, logout } from '@/routes';
import type { Auth } from '@/types';

interface Artwork {
    objectID: number;
    title: string;
    artistDisplayName: string;
    objectDate: string;
    primaryImageSmall: string;
    objectURL: string;
}

export default function Welcome() {
    const { auth, featuredArtworks } = usePage<{
        auth: Auth;
        featuredArtworks: Artwork[];
    }>().props;

    return (
        <>
            <Head title="Fragments of Time" />

            <main className="min-h-screen bg-[#211811] text-[#F2E8D5]">
                <header className="absolute top-0 z-20 w-full border-b border-[#D6B779]/30 px-8 py-6 md:px-16">
                    <nav className="flex items-center justify-between">
                        <h1 className="font-serif text-xl tracking-widest text-[#D6B779]">
                            FRAGMENTS OF TIME
                        </h1>

                        <ul className="flex items-center gap-6 text-sm tracking-wider">
                            <li>
                                <a href="#home" className="transition-colors hover:text-[#D6B779]">HOME</a>
                            </li>
                            <li>
                                <a href="/explore" className="transition-colors hover:text-[#D6B779]">EXPLORE</a>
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
                                            className="border border-[#D6B779] px-5 py-2 transition-all duration-300 hover:bg-[#D6B779] hover:text-[#211811]"
                                        >
                                            SIGN OUT
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link href={login()} className="transition-colors hover:text-[#D6B779]">
                                            SIGN IN
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={register()}
                                            className="border border-[#D6B779] px-5 py-2 transition-all duration-300 hover:bg-[#D6B779] hover:text-[#211811]"
                                        >
                                            JOIN US
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </nav>
                </header>

                {/*Hero part*/}
                <section
                    id="home"
                    aria-labelledby="hero-title"
                    className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-6 text-center"
                    style={{
                        backgroundImage: "linear-gradient(rgba(25, 17, 12, 0.65), rgba(25, 17, 12, 0.85)), url('https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg')"
                    }}
                >
                    <article className="max-w-4xl pt-20">
                        <p className="mb-6 text-sm tracking-[0.4em] text-[#D6B779]">
                            A JOURNEY THROUGH THE AGES
                        </p>

                        <h2 id="hero-title" className="font-serif text-5xl leading-tight md:text-7xl">
                            Discover the Beauty
                            <br />
                            <span className="italic text-[#D6B779]">
                                of Fragments of Time
                            </span>
                        </h2>

                        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#E6D9C4] md:text-lg">
                            Explore the stories, masterpieces, and artists
                            that shaped the history of art. Travel through
                            centuries of creativity in one place.
                        </p>

                    </article>

                    <p className="absolute bottom-8 text-xs tracking-[0.3em] text-[#D6B779]">
                        SCROLL TO DISCOVER
                    </p>
                </section>

                {/*Intro diri*/}
                <section
                    id="explore"
                    aria-labelledby="intro-title"
                    className="bg-[#E9DDC8] px-8 py-24 text-center text-[#302219]"
                >
                    <header>
                        <p className="text-sm tracking-[0.3em] text-[#89643E]">
                            THE WORLD OF ART
                        </p>

                        <h2 id="intro-title" className="mt-4 font-serif text-4xl md:text-5xl">
                            Every Masterpiece Has a Story
                        </h2>
                    </header>

                    <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#655343]">
                        From the earliest expressions of human creativity
                        to the masterpieces of the modern world, discover
                        the movements that transformed art history.
                    </p>
                </section>

                {/*kadtong mga featured*/}
                <section
                    aria-labelledby="periods-title"
                    className="bg-[#211811] px-8 py-20 md:px-16"
                >
                    <header className="mb-12 border-b border-[#A98A5B]/40 pb-8 text-center">
                        <p className="text-xs tracking-[0.35em] text-[#D6B779]">
                            CURATED FOR YOU
                        </p>

                        <h2 id="periods-title" className="mt-4 font-serif text-4xl text-[#F2E8D5] md:text-5xl">
                            Featured Masterpieces
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#D8C9B2]">
                            Discover remarkable paintings and the artists behind them.
                        </p>
                    </header>

                    <ul className="mx-auto grid max-w-7xl items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredArtworks.map((artwork) => (
                            <li key={artwork.objectID}>
                                <article className="group flex h-full flex-col overflow-hidden border border-[#A98A5B]/50 bg-[#302219] shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D6B779] hover:shadow-2xl">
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

                                        <a
                                            href={artwork.objectURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-auto pt-6 text-sm text-[#D6B779] transition-colors hover:text-[#F2E8D5] hover:underline"
                                        >
                                            Discover Artwork ↗
                                        </a>
                                    </section>
                                </article>
                            </li>
                        ))}

                        {featuredArtworks.length === 0 && (
                            <li className="col-span-full py-10 text-center text-[#D8C9B2]">
                                No featured artworks are available right now.
                            </li>
                        )}
                    </ul>
                </section>

                <section
                    aria-labelledby="explore-more-title"
                    className="relative overflow-hidden border-t border-[#A98A5B]/30 bg-[#17110D] px-8 py-24 text-center"
                >
                    <p className="text-xs tracking-[0.4em] text-[#D6B779]">
                        YOUR JOURNEY CONTINUES
                    </p>

                    <h2
                        id="explore-more-title"
                        className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#F2E8D5] md:text-5xl"
                    >
                        There Is More to
                        <span className="italic text-[#D6B779]"> Discover</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#D8C9B2] md:text-base">
                        Every artwork holds a story waiting to be uncovered.
                        Continue your journey through centuries of creativity
                        and explore the complete museum collection.
                    </p>

                    <a
                        href="/explore"
                        className="mt-10 inline-block border border-[#D6B779] px-8 py-4 text-xs tracking-[0.2em] text-[#D6B779] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D6B779] hover:text-[#211811] hover:shadow-xl active:translate-y-1 active:scale-95"
                    >
                        DISCOVER THE COLLECTION ↗
                    </a>

                    <span className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                    <span className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#D6B779]/10" />
                </section>

                <footer className="border-t border-[#A98A5B]/30 bg-[#17110D] px-8 py-8 text-center text-sm text-[#BDA98B]">
                    <p className="font-serif text-xl tracking-widest text-[#D6B779]">
                        FRAGMENTS OF TIME
                    </p>

                    <p className="mt-3">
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
