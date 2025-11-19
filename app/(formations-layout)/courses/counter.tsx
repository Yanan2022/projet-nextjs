"use client";
import { Button } from "@/components/ui/button";
import { PropsWithChildren, useState } from "react";



export const Counter = (props: PropsWithChildren)=> {
    const [count, setCount] = useState(0);

    console.log("Counter rendered with count:", count);
    return (
        <div className="border-2 rounded-md">
            <p>Count: {count}</p>
            <Button onClick={() => setCount(count + 1)}>Increment</Button>
            {props.children}
        </div>
    );
}