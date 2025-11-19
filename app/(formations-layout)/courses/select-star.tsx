"use client"
import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';
import React, { useState } from 'react'

export const SelectStar = (props: { star: number, setNewStar: (reviewId: number)=>void }) => {

    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    return (
        <div
        className='flex items-center gap-1'
        onMouseLeave={() => setHoverIndex(null)}
        >
            {Array.from({ length: 5 }).map((_,i) => {
                const isFilled = i < props.star;
                const isNewFilled = hoverIndex !== null ? i < hoverIndex : false;
                return(
                    <button
                    onMouseEnter={()=>{setHoverIndex(i)}}
                    key={i}
                    onClick={() => {
                        props.setNewStar(i + 1);
                    }}
                    >
                        <Star
                            className={cn("text-yellow-400 transition cursor-pointer", {
                                "fill-yellow-600" : isFilled,
                                "-translate-y-0.5 fill-orange-400 text-orange-400" : isNewFilled,
                        })} 
                        style={{
                            transitionDelay: `${i * 0.1}ms`,
                        }}
                        />
                    </button>
                )
            })}
        </div>
    )
}
