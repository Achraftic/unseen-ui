
import Link from 'next/link'
import Logo from '../logo'
import { Icons } from '../icons'
import { Button } from '../ui/button'
import { ArrowBigRightDash, ArrowUpRight } from 'lucide-react'

const links = [
    {
        title: 'Features',
        href: '#',
    },
    {
        title: 'Solution',
        href: '#',
    },
    {
        title: 'Customers',
        href: '#',
    },
    {
        title: 'Pricing',
        href: '#',
    },
    {
        title: 'Help',
        href: '#',
    },
    {
        title: 'About',
        href: '#',
    },
]

export default function Footer() {
    return (
        <footer className="py-16 relative overflow-hidden border ">
            <div className=" flex gap-4 justify-between max-w-7xl mx-auto  md:flex-row flex-col ">
                <div className='space-y-4'>
                    <div className='flex items-center gap-3 mb-6'>
                        <Logo className='size-8' />
                        <h1 className='text-3xl font-medium'>ShadowUi</h1>
                    </div>

                    <div className="flex flex-wrap  gap-4 text-sm">
                        {links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="text-muted-foreground hover:text-primary block duration-150">
                                <span>{link.title}</span>
                            </Link>
                        ))}
                    </div>


                </div>
                <div className='space-y-3'>


                    <div className="flex flex-wrap   gap-2 text-sm">


                        <Button size="icon">
                            <Icons.github />

                        </Button>
                        <Button size="icon">
                            <Icons.twitter />

                        </Button>

                    </div>
                    <span className="text-muted-foreground block  text-sm"> © {new Date().getFullYear()} Tailark, All rights reserved</span>
                </div>
            </div>

            <h1 className='md:text-[180px] text-[120px] font-bold opacity-5 absolute left-1/2 md:-bottom-30 -bottom-14 transform -translate-x-1/2 '>ShadowUi</h1>
        </footer>
    )
}