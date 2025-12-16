import React, { useEffect, useMemo, useState, ChangeEvent, FormEvent } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";
import GalleryLightbox, { type GallerySlide } from "@/components/gallery-lightbox";
import { preloadImage } from "@/lib/preload-image";

type Vehicle = {
    id: number;
    year: string | null;
    make: string;
    model: string;
    trim: string | null;
    nickname: string | null;
    status: string;
    mileage: number | null;
    purchase_date: string | null;
    primary_photo_url: string | null;
    hero_photo_url: string | null;
    notes: string | null;
    user_id: number;
};

type Photo = {
    id: number;
    image_url: string;
    thumb_url: string;
    caption: string | null;
    sort_order: number;
    is_primary: boolean;
};

type PageProps = {
    vehicle: Vehicle;
    photos: Photo[];
    can: {
        update: boolean;
    };
    flash?: {
        message?: string;
    };
};

export default function Show() {
    const { vehicle, photos, can, flash } = usePage<PageProps>().props;

    // Lightbox
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const slides: GallerySlide[] = useMemo(
        () =>
            photos.map((p) => ({
                src: p.image_url,
                alt: p.caption ?? `${vehicle.make} ${vehicle.model}`,
                description: p.caption ?? undefined,
            })),
        [photos, vehicle.make, vehicle.model]
    );

    // Upload form (multipart)
    const uploadForm = useForm<{ photos: File[] | null }>({
        photos: null,
    });

    function handlePhotoInputChange(e: ChangeEvent<HTMLInputElement>) {
        const files = e.target.files ? Array.from(e.target.files) : null;
        uploadForm.setData("photos", files);
    }

    function handlePhotoUpload(e: FormEvent) {
        e.preventDefault();
        if (!uploadForm.data.photos || uploadForm.data.photos.length === 0) return;

        uploadForm.post(route("garage.photos.store", vehicle.id), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => uploadForm.reset("photos"),
        });
    }

    function handleSetPrimary(photoId: number) {
        router.post(
            route("garage.photos.primary", { vehicle: vehicle.id, photo: photoId }),
            {},
            { preserveScroll: true }
        );
    }

    function handleDeletePhoto(photoId: number) {
        if (!confirm("Remove this photo?")) return;

        router.delete(
            route("garage.photos.destroy", { vehicle: vehicle.id, photo: photoId }),
            { preserveScroll: true }
        );
    }

    useEffect(() => {
        if (vehicle.hero_photo_url) preloadImage(vehicle.hero_photo_url);

        photos.slice(0, 3).forEach((p) => preloadImage(p.image_url));
    }, [vehicle.hero_photo_url, photos]);

    return (
        <div className="min-h-screen bg-stone-900 text-orange-50">
            <Head title={`${vehicle.year ?? ""} ${vehicle.make} ${vehicle.model} | Garage`} />

            <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
                {/* Top bar */}
                <div className="flex items-center justify-between">
                    <Link
                        href={route("garage.index")}
                        className="text-xs uppercase tracking-wide text-stone-400 hover:text-orange-200"
                    >
                        ← My Garage
                    </Link>

                    {/* ✅ Owner-only actions */}
                    {can.update && (
                        <div className="flex items-center gap-3">
                            <Link
                                href={route("garage.edit", vehicle.id)}
                                className="text-xs font-semibold rounded-full px-4 py-2 bg-stone-800 border border-stone-700 hover:border-orange-300 hover:text-orange-100 transition"
                            >
                                Edit
                            </Link>
                        </div>
                    )}
                </div>

                {/* Flash */}
                {flash?.message && (
                    <div className="text-xs rounded-2xl border border-emerald-500/40 bg-emerald-900/20 px-4 py-3 text-emerald-100">
                        {flash.message}
                    </div>
                )}

                {/* Hero + Info */}
                <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-start">
                    <div className="rounded-3xl overflow-hidden border border-stone-800 bg-stone-950/60">
                        <div className="aspect-[16/9] bg-stone-900">
                            {vehicle.hero_photo_url ? (
                                <img
                                    src={vehicle.hero_photo_url}
                                    alt={`${vehicle.make} ${vehicle.model}`}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-stone-600 text-xs uppercase tracking-[0.25em]">
                                    No hero image yet
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-stone-800 bg-stone-950/80 p-6 space-y-3">
                        <div>
                            <div className="text-[11px] uppercase tracking-[0.2em] text-stone-400">
                                {vehicle.status.replace("_", " ")}
                            </div>
                            <h1 className="text-2xl font-black tracking-tight">
                                {vehicle.year && <span>{vehicle.year} </span>}
                                {vehicle.make} {vehicle.model}
                            </h1>
                            {vehicle.trim && <p className="text-xs text-stone-300 mt-1">{vehicle.trim}</p>}
                            {vehicle.nickname && (
                                <p className="text-xs italic text-stone-400 mt-2">“{vehicle.nickname}”</p>
                            )}
                        </div>

                        {vehicle.notes && (
                            <div className="pt-3 border-t border-stone-800/80">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500 mb-1">
                                    Notes
                                </p>
                                <p className="text-xs text-stone-100 whitespace-pre-line">{vehicle.notes}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Gallery */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold tracking-wide text-stone-100">
                            Photo Gallery
                        </h2>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
              {photos.length} photo{photos.length === 1 ? "" : "s"}
            </span>
                    </div>

                    {/* ✅ Upload UI (owner-only) */}
                    {can.update && (
                        <form
                            onSubmit={handlePhotoUpload}
                            className="rounded-2xl border border-stone-800 bg-stone-950/80 px-4 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
                        >
                            <div className="space-y-1">
                                <p className="text-xs text-stone-200">Upload photos</p>
                                <p className="text-[11px] text-stone-500">
                                    Add images to this vehicle’s gallery.
                                </p>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handlePhotoInputChange}
                                    className="mt-2 text-xs text-stone-200"
                                />
                                {uploadForm.errors.photos && (
                                    <p className="text-xs text-red-400 mt-2">{uploadForm.errors.photos}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-3 self-end sm:self-center">
                                {uploadForm.progress && (
                                    <span className="text-[11px] text-stone-300">
                    {uploadForm.progress.percentage}%
                  </span>
                                )}
                                <button
                                    type="submit"
                                    disabled={uploadForm.processing}
                                    className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold bg-orange-500 hover:bg-orange-400 disabled:opacity-50"
                                >
                                    Upload
                                </button>
                            </div>
                        </form>
                    )}

                    {photos.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-stone-700 px-4 py-6 text-center text-xs text-stone-400">
                            No gallery images yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {photos.map((photo, i) => (
                                <div
                                    key={photo.id}
                                    className="group rounded-xl overflow-hidden border border-stone-800/80 bg-stone-900/60"
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLightboxIndex(i);
                                            setLightboxOpen(true);
                                        }}
                                        className="block w-full"
                                    >
                                        <div className="aspect-[4/3]">
                                            <img
                                                src={photo.image_url}
                                                alt={photo.caption ?? ""}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                            />
                                        </div>
                                    </button>

                                    <div className="px-2 py-2 flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            {photo.is_primary && (
                                                <p className="text-[10px] text-emerald-400">Primary</p>
                                            )}
                                            {photo.caption && (
                                                <p className="text-[10px] text-stone-300 truncate">{photo.caption}</p>
                                            )}
                                        </div>

                                        {/* ✅ Owner-only photo controls */}
                                        {can.update && (
                                            <div className="flex items-center gap-1">
                                                {!photo.is_primary && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSetPrimary(photo.id)}
                                                        className="text-[10px] px-2 py-1 rounded-full border border-stone-700 text-stone-200 hover:border-orange-400 hover:text-orange-200"
                                                    >
                                                        Set
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeletePhoto(photo.id)}
                                                    className="text-[10px] px-2 py-1 rounded-full border border-red-500/70 text-red-300 hover:bg-red-500/10"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* Lightbox */}
            <GalleryLightbox
                open={lightboxOpen}
                index={lightboxIndex}
                slides={slides}
                onClose={() => setLightboxOpen(false)}
                onIndexChange={setLightboxIndex}
            />
        </div>
    );
}
