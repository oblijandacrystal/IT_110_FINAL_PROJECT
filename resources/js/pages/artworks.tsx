
import { Head, router } from '@inertiajs/react';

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

export default function Artworks({ artworks, pagination }: Props) {

    const changePage = (page: number) => {
        router.get(
            '/artworks',
            { page },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <>
            <Head title="Artworks" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">
                        Fragments of Time
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Discover stories and history through art.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {artworks.map((artwork) => (
                        <div
                            key={artwork.objectID}
                            className="overflow-hidden rounded-xl border"
                        >
                            <img
                                src={artwork.primaryImageSmall}
                                alt={artwork.title}
                                loading="lazy"
                                decoding="async"
                                className="h-64 w-full object-cover"
                            />

                            <div className="flex flex-col gap-2 p-4">
                                <h2 className="text-lg font-semibold">
                                    {artwork.title}
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    {artwork.artistDisplayName || 'Unknown Artist'}
                                </p>

                                <p className="text-sm">
                                    {artwork.objectDate}
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    {artwork.medium}
                                </p>

                                <a
                                    href={artwork.objectURL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 text-sm font-medium underline"
                                >
                                    View at The Met
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => changePage(pagination.current_page - 1)}
                        disabled={pagination.current_page <= 1}
                        className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm font-medium">
                        Page {pagination.current_page}
                    </span>

                    <button
                        onClick={() => changePage(pagination.current_page + 1)}
                        disabled={!pagination.has_more}
                        className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
}
