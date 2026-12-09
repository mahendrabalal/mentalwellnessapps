import React from 'react'
import { CmsAuthor } from '@mental-wellness/shared'
import { urlFor } from '@/lib/cms/image'

interface AuthorSectionProps {
    author: CmsAuthor
}

export const AuthorSection: React.FC<AuthorSectionProps> = ({ author }) => {
    if (!author) return null

    const headshotUrl = author.headshot
        ? urlFor(author.headshot).width(200).height(200).fit('crop').auto('format').url()
        : null

    return (
        <section className="mt-16 border-t border-gray-100 pt-16">
            <h3 className="text-xl font-bold text-gray-900 mb-8">About the author</h3>
            <div className="flex flex-col items-center gap-8 p-6 md:flex-row md:items-start">
                {headshotUrl && (
                    <div className="w-24 h-24 relative flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={headshotUrl}
                            alt={author.name}
                            className="w-full h-full rounded-full border-2 border-wellness-100 object-cover"
                        />
                    </div>
                )}
                <div className="flex-1 text-center md:text-left">
                    <h4 className="mb-1 text-lg font-bold text-gray-900">
                        {author.name}
                        {author.credentials && (
                            <span className="text-sm font-normal text-gray-500 ml-2">
                                {author.credentials}
                            </span>
                        )}
                    </h4>
                    {author.role && (
                        <p className="text-sm font-semibold text-wellness-600 mb-4 tracking-wide uppercase">
                            {author.role}
                        </p>
                    )}
                </div>
            </div>
        </section>
    )
}
