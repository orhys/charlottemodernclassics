import React, { JSX } from 'react'
import { Head, Link, usePage } from '@inertiajs/react'

export default function Thanks(): JSX.Element {
    const { flash } = usePage().props as any
    const emailParam = new URLSearchParams(window.location.search).get('email')

    return (
        <div className="flex h-dvh items-center justify-center bg-linear-to-b from-stone-700 to-stone-900 px-8">
            <Head title="Thank You | Charlotte Modern Classics" />

            <div className="flex w-full flex-col items-center gap-y-8 text-center md:w-1/2 xl:w-1/4">
                <img
                    src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"
                    alt="Charlotte Modern Classics Logo"
                    className="w-auto"
                />

                <div className="space-y-4 text-orange-50">
                    <h1 className="text-xl font-black">
                        {' '}
                        {flash?.success && (
                            <div>
                                {flash.success}
                            </div>
                        )}
                    </h1>
                </div>

                {/* --- Social Follow Section --- */}
                <div className="mt-4 flex flex-col items-center gap-3 text-orange-50">
                    <p className="text-sm text-stone-300">
                        Also follow us for upcoming events & updates.
                    </p>

                    <div className="mt-2 flex justify-center gap-4 text-sm font-medium">
                        <a
                            href="https://instagram.com/charlottemodernclassics"
                            target="_blank"
                            rel="noopener"
                            className="hover:text-orange-100"
                        >
                            Instagram
                        </a>

                        <span className="text-stone-400">•</span>

                        <a
                            href="https://facebook.com/charlottemodernclassics"
                            target="_blank"
                            rel="noopener"
                            className="hover:text-orange-100"
                        >
                            Facebook
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
