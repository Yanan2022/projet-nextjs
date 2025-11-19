"use client";

import { cn } from "@/lib/utils";
import { Check, Edit } from "lucide-react";
import { useOptimistic, useRef, useState, useTransition } from "react";


export const UpdateTitleForm = (props: { children: string, setTitle: (newTitle: string) => void, className?: string },) => {

    const [isEditing, setIsEditing] = useState(false);

    const ref = useRef<HTMLInputElement>(null);

    const [isPending, starTransition] = useTransition();

    const [title, setTitle] = useOptimistic(props.children, (_, newTitle: string) => {
        return newTitle;
    });

    if (isEditing) {
        return (
            <div className="group flex items-center gap-2">
                <input
                    ref={ref}
                    className={cn(props.className)}
                    defaultValue={props.children}
                    style={{
                        fieldSizing: "content"
                    }}
                >
                </input>
                <button
                    className="group-hover:opacity-100 opacity-0 p-1 bg-accent"
                    onClick={() => {
                        setIsEditing(false);
                        const newTitle = ref.current?.value || "";
                        props.setTitle(newTitle);
                        starTransition(() => {
                            setTitle(newTitle);
                        });

                    }}
                >
                    <Check size={16} />
                </button>
            </div>
        );
    }

    return (
        <div className="group flex items-center gap-2">
            <p className={cn(props.className,
                "animate-pulse", isPending
            )}>
                {title}
            </p>
            <button
                className="group-hover:opacity-100 opacity-0 p-1 bg-accent"
                onClick={() => {
                    setIsEditing(true);
                    setTimeout(() => {
                        ref.current?.focus();
                    }, 1);
                }}
            >
                <Edit size={16} />
            </button>
        </div>
    );
}