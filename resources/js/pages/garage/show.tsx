import React, { useState, useEffect, useCallback, FormEvent, ChangeEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { router } from '@inertiajs/react'
import { route } from 'ziggy-js';

import GalleryLightbox, { type GallerySlide } from "@/components/gallery-lightbox";


interface Vehicle {
    id: number;
    year: string | null;
    make: string;
    model: string;
    trim: string | null;
    nickname: string | null;
    status: string;
    mileage: number | null;
    purchase_date: string | null; // yyyy-mm-dd
    primary_photo_url: string | null;
    hero_photo_url: string | null;
    notes: string | null;
}

interface Photo {
    id: number;
    image_url: string;
    caption: string | null;
    sort_order: number;
}

interface PageProps {
    vehicle: Vehicle;
    photos: Photo[];
    flash?: {
        message?: string;
    };
}

export default function Show() {
    const { props } = usePage<PageProps>();
    const { vehicle, photos, flash } = props;

    const { delete: destroy, processing } = useForm();

    const uploadForm = useForm<{
        photos: File[] | null;
    }>({
        photos: null,
    });

    function handlePhotoInputChange(e: ChangeEvent<HTMLInputElement>) {
        const files = e.target.files ? Array.from(e.target.files) : null;
        uploadForm.setData('photos', files);
    }

    function handlePhotoUpload(e: FormEvent) {
        e.preventDefault();
        if (!uploadForm.data.photos || uploadForm.data.photos.length === 0) return;

        uploadForm.post(route('garage.photos.store', vehicle.id), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                uploadForm.reset('photos');
            },
        });
    }

    const handleSetPrimary = (photoId: number) => {
        router.post(
            route('garage.photos.primary', {
                vehicle: vehicle.id,
                photo: photoId,
            }),
            {},
            {
                preserveScroll: true,
            },
        );
    };

    const handleDeletePhoto = (photoId: number) => {
        if (!confirm('Remove this photo?')) return;

        router.delete(
            route('garage.photos.destroy', {
                vehicle: vehicle.id,
                photo: photoId,
            }),
            { preserveScroll: true },
        );
    };

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const slides: GallerySlide[] = photos.map((p) => ({
        src: p.image_url,
        alt: p.caption ?? `${vehicle.make} ${vehicle.model}`,
        description: p.caption ?? undefined,
    }));

    const statusLabel = vehicle.status.replace('_', ' ');

    const handleDelete = () => {
        if (!confirm('Remove this vehicle from your garage?')) return;
        destroy(route('garage.destroy', vehicle.id));
    };

    return (
        <div className="min-h-screen bg-stone-900 text-orange-50">
            <Head title={`${vehicle.year ?? ''} ${vehicle.make} ${vehicle.model} | My Garage`} />

            <div className="max-w-6xl mx-auto px-4 pb-10">
                {/* Top nav / breadcrumbs */}
                <div className="flex items-center justify-between py-6">
                    <div className="flex items-center gap-3">
                        <Link
                            href={route('garage.index')}
                            className="text-xs uppercase tracking-wide text-stone-400 hover:text-orange-200"
                        >
                            ← My Garage
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href={route('garage.edit', vehicle.id)}
                            className="text-xs font-semibold rounded-full px-4 py-2 bg-stone-800 border border-stone-700 hover:border-orange-300 hover:text-orange-100 transition"
                        >
                            Edit
                        </Link>
                        <button
                            type="button"
                            disabled={processing}
                            onClick={handleDelete}
                            className="text-xs font-semibold rounded-full px-4 py-2 bg-stone-900 border border-red-500/60 text-red-300 hover:bg-red-500/10 transition disabled:opacity-50"
                        >
                            Remove
                        </button>
                    </div>
                </div>

                {/* Hero + spec layout */}
                <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-start">
                    {/* Hero image */}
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

                    {/* Spec card */}
                    <div className="space-y-4">
                        <div className="rounded-3xl border border-stone-800 bg-stone-950/80 p-6 space-y-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-400">
                                    <span>Garage Entry</span>
                                    <span className="w-1 h-1 rounded-full bg-stone-500" />
                                    <span>{statusLabel}</span>
                                </div>

                                <div className="flex items-baseline justify-between gap-3">
                                    <div>
                                        <h1 className="text-2xl font-black tracking-tight">
                                            {vehicle.year && <span>{vehicle.year} </span>}
                                            {vehicle.make} {vehicle.model}
                                        </h1>
                                        {vehicle.trim && (
                                            <p className="text-xs text-stone-300 mt-1">{vehicle.trim}</p>
                                        )}
                                    </div>
                                    {vehicle.nickname && (
                                        <p className="text-xs italic text-stone-400">“{vehicle.nickname}”</p>
                                    )}
                                </div>
                            </div>

                            <dl className="grid grid-cols-2 gap-4 text-xs">
                                <div className="space-y-1">
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                                        Status
                                    </dt>
                                    <dd className="text-orange-50">{statusLabel}</dd>
                                </div>

                                <div className="space-y-1">
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                                        Mileage
                                    </dt>
                                    <dd className="text-orange-50">
                                        {vehicle.mileage !== null ? `${vehicle.mileage.toLocaleString()} mi` : '—'}
                                    </dd>
                                </div>

                                <div className="space-y-1">
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                                        Purchase Date
                                    </dt>
                                    <dd className="text-orange-50">
                                        {vehicle.purchase_date ?? '—'}
                                    </dd>
                                </div>

                                <div className="space-y-1">
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
                                        Primary Photo
                                    </dt>
                                    <dd className="text-orange-50">
                                        {vehicle.primary_photo_url ? 'Set' : 'Not set'}
                                    </dd>
                                </div>
                            </dl>

                            {vehicle.notes && (
                                <div className="pt-3 border-t border-stone-800/80">
                                    <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500 mb-1">
                                        Notes
                                    </p>
                                    <p className="text-xs text-stone-100 whitespace-pre-line">
                                        {vehicle.notes}
                                    </p>
                                </div>
                            )}
                        </div>

                        {flash?.message && (
                            <div className="text-xs rounded-2xl border border-emerald-500/40 bg-emerald-900/20 px-4 py-3 text-emerald-100">
                                {flash.message}
                            </div>
                        )}
                    </div>
                </div>

                {/* Photo gallery + valuations */}
                <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-start">
                    {/* Gallery */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-semibold tracking-wide text-stone-100">
                                Photo Gallery
                            </h2>
                            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-500">
      {photos.length} photo{photos.length === 1 ? '' : 's'}
    </span>
                        </div>

                        {/* Upload form */}
                        <form
                            onSubmit={handlePhotoUpload}
                            className="rounded-2xl border border-stone-800 bg-stone-950/80 px-4 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
                        >
                            <div className="space-y-1">
                                <p className="text-xs text-stone-200">Upload photos</p>
                                <p className="text-[11px] text-stone-500">
                                    Choose one or multiple images to add to this vehicle&apos;s gallery.
                                </p>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handlePhotoInputChange}
                                    className="mt-2 text-xs text-stone-200"
                                />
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

                        {/* Thumbnails */}
                        {photos.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-stone-700 px-4 py-6 text-center text-xs text-stone-400">
                                No gallery images yet. Once you upload photos, they’ll show up here in a
                                swipeable gallery.
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {photos.map((photo, index) => (
                                    <div
                                        key={photo.id}
                                        className="group rounded-xl overflow-hidden border border-stone-800/80 bg-stone-900/60 flex flex-col"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setLightboxIndex(index);
                                                setLightboxOpen(true);
                                            }}
                                            className="block w-full"
                                        >
                                            <div className="aspect-[4/3]">
                                                <img
                                                    src={photo.image_url}
                                                    alt={photo.caption ?? `${vehicle.make} ${vehicle.model}`}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                                />
                                            </div>
                                        </button>

                                        <div className="px-2 py-2 flex items-center justify-between gap-2">
                                            <div className="min-w-0">
                                                {photo.caption && (
                                                    <p className="text-[10px] text-stone-300 truncate">
                                                        {photo.caption}
                                                    </p>
                                                )}
                                                {photo.is_primary && (
                                                    <p className="text-[10px] text-emerald-400 mt-0.5">
                                                        Primary photo
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-1">
                                                {!photo.is_primary && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSetPrimary(photo.id)}
                                                        className="text-[10px] px-2 py-1 rounded-full border border-stone-700 text-stone-200 hover:border-orange-400 hover:text-orange-200"
                                                    >
                                                        Set primary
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
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>


                    {/* Valuations placeholder */}
                    <section className="space-y-4">
                        <div className="rounded-3xl border border-stone-800 bg-stone-950/80 p-6 space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-sm font-semibold tracking-wide text-stone-100">
                                        Valuations
                                    </h2>
                                    <p className="text-xs text-stone-400 mt-1">
                                        Attach a professional valuation to this car for insurance, selling, or
                                        documentation.
                                    </p>
                                </div>
                            </div>

                            {/* Placeholder – later: render list of valuations */}
                            <div className="rounded-2xl border border-dashed border-stone-700 px-4 py-5 space-y-3">
                                <p className="text-xs text-stone-300">
                                    No valuations attached yet.
                                </p>
                                <p className="text-[11px] text-stone-400">
                                    Once valuations are live, you’ll be able to request one from your garage
                                    and keep the history tied to this car.
                                </p>

                                <button
                                    type="button"
                                    className="mt-2 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold bg-stone-800 border border-stone-600 text-stone-100 cursor-not-allowed opacity-60"
                                >
                                    Attach valuation (coming soon)
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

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
