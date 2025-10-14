import React from 'react';
import { Card } from '../ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Eye } from 'lucide-react';

type ShowcaseProps = {
    className?: string
}
const Showcase = ({ className }: ShowcaseProps) => {
    return (
        <div className=' max-md:w-full rounded-2xl  '>
            <Card className='w-full p-5 bg-card/40 backdrop-blur-2xl'>
                <div className='flex gap-2'>
                    <Button variant="glass" size="lg">
                        Button
                    </Button>
                    <Button variant="link" size="lg">
                        Button
                    </Button>
                </div>
                <div className='relative h-max '>
                    <Input className='border-primary/40 py-5' placeholder='password' type='password' name='password' />
                    <Eye className='absolute right-2 top-3 text-muted-foreground cursor-pointer ' size={15} />
                </div>

                <div className='relative bg-accent p-2 rounded-3xl flex '>
                    <div className='relative  p-3 rounded-3xl space-y-3  '>

                        <Image
                            alt='image'
                            src={"https://res.cloudinary.com/dyzxnud9z/image/upload/w_300,ar_1:1,c_fill,g_auto/v1758271369/smoothui/manup.webp"}
                            width={100}
                            height={100}
                            className='object-cover rounded-xl'

                        />
                        <h1 className='text-lg font-medium'>Gallery Art</h1>
                    </div>
                    <div className='relative  p-3 rounded-3xl space-y-3  '>

                        <Image
                            alt='image'
                            src={"https://res.cloudinary.com/dyzxnud9z/image/upload/w_600,ar_1:1,c_fill,g_auto/v1758266959/smoothui/youngman.webp"}
                            width={100}
                            height={100}
                            className='object-cover rounded-xl'

                        />
                        <h1 className='text-lg font-medium'>Gallery Art</h1>
                    </div>
                    <div className='relative  p-3 rounded-3xl space-y-3  '>

                        <Image
                            alt='image'
                            src={"https://res.cloudinary.com/dyzxnud9z/image/upload/w_600,ar_1:1,c_fill,g_auto/v1758266441/smoothui/personchair.webp"}
                            width={100}
                            height={100}
                            className='object-cover rounded-xl'

                        />
                        <h1 className='text-lg font-medium'>Gallery Art</h1>
                    </div>
                </div>
            </Card>
        </div>
    );
}

export default Showcase;
