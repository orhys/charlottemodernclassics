import React, { JSX } from 'react'
import { Head, Link, usePage } from '@inertiajs/react'

export default function Thanks(): JSX.Element {
    const { flash } = usePage().props as any
    const emailParam = new URLSearchParams(window.location.search).get('email')

    return (
        <div className="flex h-dvh items-center justify-center bg-linear-to-b from-stone-700 to-stone-900 px-8">
            <Head title="Thank You | Charlotte Modern Classics" />

            <div className="flex flex-col items-center text-center gap-y-8 w-full md:w-1/2 xl:w-1/4">
                <img
                    src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"
                    alt="Charlotte Modern Classics Logo"
                    className="w-auto"
                        />

                <div className="text-orange-50 space-y-4">
                    <h1 className="text-xl font-black">Thanks for joining!</h1>

                    {/*<p className="text-md font-normal">*/}
                    {/*    {emailParam*/}
                    {/*        ? `We've added ${emailParam} to our mailing list.`*/}
                    {/*        : 'You’re officially on the list!'}*/}
                    {/*    <br />*/}
                    {/*    Keep an eye on your inbox for upcoming meet-ups, garage nights, and feature builds.*/}
                    {/*</p>*/}
                </div>

    {/*            <div className="flex flex-col items-center gap-3">*/}
    {/*                <a*/}
    {/*                    href="/"*/}
    {/*                    className="rounded-md bg-stone-700 px-4 py-2.5 text-sm font-semibold text-orange-50 hover:bg-stone-600"*/}
    {/*                        >*/}
    {/*                        Back to Home*/}
    {/*</a>*/}

    {/*                <div className="text-sm text-stone-300 mt-4">*/}
    {/*    Follow us for updates →*/}
    {/*<div className="flex justify-center gap-3 mt-2">*/}
    {/*                        <a href="https://instagram.com/charlottemodernclassics" target="_blank" className="hover:text-orange-100">Instagram</a>*/}
    {/*                        <span>•</span>*/}
    {/*                        <a href="https://discord.gg/YOURCODE" target="_blank" className="hover:text-orange-100">Discord</a>*/}
    {/*                        <span>•</span>*/}
    {/*                        <a href="https://facebook.com/charlottemodernclassics" target="_blank" className="hover:text-orange-100">Facebook</a>*/}
    {/*                    </div>*/}
    {/*                </div>*/}
    {/*            </div>*/}

                {/*{flash?.success && (*/}
                {/*    <div className="mt-4 text-green-400 text-sm">{flash.success}</div>*/}
                {/*)}*/}
            </div>
        </div>
    )
}
