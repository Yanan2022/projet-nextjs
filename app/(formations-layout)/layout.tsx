

import { PageLayout } from '@/components/Layout';
import Link from 'next/link';
import React, { PropsWithChildren } from 'react'

export default async function Layout(props: PropsWithChildren) {
    
    // await new Promise(resolve => setTimeout(resolve, 1000));

    return (
        <PageLayout>
            <header className='border-b -mx-4 px-4 pb-2'>
                <Link href="/formations" className='font-bold'>
                    /Formation
                </Link>
            </header>
            {props.children}
        </PageLayout>
    )
}
