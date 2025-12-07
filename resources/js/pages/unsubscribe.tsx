import React, { JSX } from 'react';
import { Head, usePage } from '@inertiajs/react'

type Props = {
    status: 'success' | 'invalid'
    email: string | null
}

export default function Unsubscribe(): JSX.Element {
    const { props } = usePage<{ status: Props['status']; email: Props['email'] }>()
    const { status, email } = props

    const isSuccess = status === 'success'

    return (
        <div className="flex h-dvh items-center justify-center bg-linear-to-b from-stone-700 to-stone-900 px-8">
            <Head title={isSuccess ? 'Unsubscribed | Charlotte Modern Classics' : 'Link Invalid | Charlotte Modern Classics'} />

            <div className="max-w-md w-full bg-stone-900/80 border border-stone-700 rounded-3xl p-8 shadow-2xl text-center text-orange-50">
                <img
                    src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"
                    alt="Charlotte Modern Classics"
                    className="mx-auto mb-6 w-40"
                />

                {isSuccess ? (
                    <>
                        <h1 className="text-xl font-black mb-3">You’re unsubscribed.</h1>
                        <p className="text-sm text-stone-200 mb-4">
                            {email ? (
                                <>
                                    <span className="font-mono">{email}</span> has been removed from the CMC newsletter.
                                </>
                            ) : (
                                'You have been removed from the CMC newsletter.'
                            )}
                        </p>
                        <p className="text-xs text-stone-400">
                            If this was a mistake, you can always sign up again on our site.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="text-xl font-black mb-3">This unsubscribe link is no longer valid.</h1>
                        <p className="text-sm text-stone-200 mb-4">
                            The link may be expired or already used. If you’re still receiving emails you don’t want,
                            you can unsubscribe again from a more recent email.
                        </p>
                    </>
                )}
            </div>
        </div>
    )
}
