import { allPages } from "@/.contentlayer/generated";
import Mdx from '@/mdx-components';
import { GithubIcon, MailCheckIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const socialLinks = [
    {
        icon: XIcon,
        text: 'X (Twitter)',
        social: 'https://twitter.com/RYANDRACHENBERG'
    },
    
    {
        icon: GithubIcon,
        text: 'GitHub',
        social: 'https://github.com/rdrachenberg'
    },
    {
        icon: MailCheckIcon,
        text: 'Email',
        social: 'mailto:ryandrachenberg@gmail.com'
    },

]

export default function AboutPage() {
    const page = allPages.find(page => page.slugAsParams === 'about')
    
    if(!page) {
        notFound();
    }

    return (
        <div className='sm:mt-8'>
            <div className='grid grid-col-1 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12'>
                <div className='lg:pl-20'>
                    <div className='  lg:max-w-none flex justify-center align-middle items-center sm:justify-start mx-auto'>
                        <Image src={page.image} alt='Ryan Drachenberg' width={300} height={300} priority className='w-[200px] md:w-[250px] aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-800'/>
                    </div>
                </div>
                <div className='lg:order-first lg:row-span-2'>
                    <h1 className='text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl'>
                        {page.title}
                    </h1>
                    <div className='mt-6 lg:mb-6 space-y-7 text-base text-zinc-700 dark:text-zinc-300'>
                        <Mdx code={page.body.code}/>
                    </div>
                </div>
                {/* Social links here*/}
                <div className='lg:pl-20 lg:pb-20'>
                    <ul className='space-y-4'>
                        {socialLinks.map(link => (
                            <li key={link.text} className='flex'>
                                <Link href={link.social} target="__blank" className='group flex text-base font-medium text-zinc-800 transition hover:text-blue-500 dark:text-zinc-200 dark:hover:text-blue-500 '>
                                    <link.icon className='h-6 w-6 flex-none transition group-hover:text-blue-500'/>
                                    <span className='ml-4'>{`${link.text === 'Email' ? 'Send an': 'Follow on' } ${link.text}`}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link href='https://www.credly.com/badges/d5eab1a6-c9df-4a34-8ab3-fa2c1aba5309' target="__blank" className='group mt-8 flex items-center gap-4 text-zinc-800 transition hover:text-blue-500 dark:text-zinc-200 dark:hover:text-blue-500'>
                        <Image src='/claude-certified-associate-foundations.png' alt='Claude Certified Associate – Foundations badge' width={80} height={80} className='h-16 w-16 flex-none sm:h-20 sm:w-20'/>
                        <span className='text-sm leading-snug'>
                            <span className='block font-medium'>Claude Certified Associate</span>
                            <span className='block text-zinc-500 dark:text-zinc-400'>Foundations · CCAO-F</span>
                            <span className='block text-zinc-500 group-hover:text-blue-500 dark:text-zinc-400'>Verify on Credly →</span>
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    )
}