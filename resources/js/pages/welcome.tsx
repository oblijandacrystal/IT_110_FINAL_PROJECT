
import { Head, Link, usePage } from '@inertiajs/react';
import { login, register, logout } from '@/routes';
import type { Auth } from '@/types';

export default function Welcome() {
    const { auth } = usePage<{ auth: Auth }>().props;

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
                                <a href="#home" className="hover:text-[#D6B779]">HOME</a>
                            </li>
                            <li>
                                <a href="/explore" className="hover:text-[#D6B779]">EXPLORE</a>
                            </li>

                            {auth.user ? (
                                <>
                                    <li>
                                        <Link href="/my-collection" className="hover:text-[#D6B779]">
                                            MY COLLECTION
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={logout()}
                                            method="post"
                                            as="button"
                                            className="border border-[#D6B779] px-5 py-2 hover:bg-[#D6B779] hover:text-[#211811]"
                                        >
                                            SIGN OUT
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link href={login()} className="hover:text-[#D6B779]">
                                            SIGN IN
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={register()} className="border border-[#D6B779] px-5 py-2 hover:bg-[#D6B779] hover:text-[#211811]">
                                            JOIN US
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </nav>
                </header>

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

                        <a
                            href="/explore"
                            className="mt-10 inline-block border border-[#D6B779] bg-[#8A633B]/70 px-8 py-4 text-sm tracking-[0.2em] transition hover:bg-[#D6B779] hover:text-[#211811]"
                        >
                            EXPLORE THE COLLECTION
                        </a>
                    </article>

                    <p className="absolute bottom-8 text-xs tracking-[0.3em] text-[#D6B779]">
                        SCROLL TO DISCOVER
                    </p>
                </section>

                <section id="explore" aria-labelledby="intro-title" className="bg-[#E9DDC8] px-8 py-24 text-center text-[#302219]">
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

                <section aria-labelledby="periods-title" className="bg-[#211811] px-8 py-20 md:px-16">
                    <header className="mb-12 text-center">
                        <p className="text-sm tracking-[0.3em] text-[#D6B779]">
                            EXPLORE HISTORY
                        </p>

                        <h2 id="periods-title" className="mt-4 font-serif text-4xl">
                            Through the Ages
                        </h2>
                    </header>

                    <ul className="grid gap-8 md:grid-cols-3">
                        <li>
                            <article className="border border-[#A98A5B]/40 bg-[#302219] p-5">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Mona_Lisa.jpg/600px-Mona_Lisa.jpg"
                                    alt="Mona Lisa painting"
                                    className="h-64 w-full object-cover"
                                />
                                <h3 className="mt-6 font-serif text-2xl text-[#D6B779]">
                                    Renaissance
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#D8C9B2]">
                                    A rebirth of art, knowledge, and human creativity.
                                </p>
                            </article>
                        </li>

                        <li>
                            <article className="border border-[#A98A5B]/40 bg-[#302219] p-5">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Great_Wave_off_Kanagawa.jpg/600px-The_Great_Wave_off_Kanagawa.jpg"
                                    alt="The Great Wave off Kanagawa"
                                    className="h-64 w-full object-cover"
                                />
                                <h3 className="mt-6 font-serif text-2xl text-[#D6B779]">
                                    Ukiyo-e
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#D8C9B2]">
                                    Discover the beauty of traditional Japanese woodblock prints.
                                </p>
                            </article>
                        </li>

                        <li>
                            <article className="border border-[#A98A5B]/40 bg-[#302219] p-5">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/600px-Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
                                    alt="The Starry Night"
                                    className="h-64 w-full object-cover"
                                />
                                <h3 className="mt-6 font-serif text-2xl text-[#D6B779]">
                                    Post-Impressionism
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#D8C9B2]">
                                    Experience expressive colors and imaginative compositions.
                                </p>
                            </article>
                        </li>
                    </ul>
                </section>

                <footer className="border-t border-[#A98A5B]/30 bg-[#17110D] px-8 py-8 text-center text-sm text-[#BDA98B]">
                    <p>Fragments of Time · Discover the stories behind every masterpiece.</p>
                </footer>

            </main>
        </>
    );
}
