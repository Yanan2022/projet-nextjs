
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Counter } from "./counter";
import { userAgent } from "next/server";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { Star } from "lucide-react";
import { SelectStar } from "./select-star";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { UpdateTitleForm } from "./edit-title";


export default async function Page() {
    const userAgentQ =  userAgent({
        headers: await headers()
    });
    console.log("User Agent:", userAgentQ);

    //Request a ma base de donnees avec prisma
    //directement dans un server component
    const reviews = await prisma.review.findMany();

    //server function to update star rating
    const setReviewStar = async (reviewId: string, star: number) => {
        "use server";

        await new Promise((resolve) => setTimeout(resolve, 1000)); //simulate delay

        await prisma.review.update({
            where: { id: reviewId },
            data: { stars: star },
        });

        revalidatePath("/courses");
    }

     const setReviewName = async (reviewId: string, name: string) => {
        "use server";

        await new Promise((resolve) => setTimeout(resolve, 1000)); //simulate delay

        if (name === "error") {
            revalidatePath("/courses"); return;
        }

        await prisma.review.update({
            where: { id: reviewId },
            data: { name: name },
        });

        revalidatePath("/courses");
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Courses
                </CardTitle>
                <CardDescription>
                    {userAgentQ.browser.name} - {userAgentQ.os.name}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">

                    {reviews.map(review => (
                        <Card key={review.id}>
                            <CardHeader>
                                <SelectStar setNewStar={setReviewStar.bind(null, review.id)} star={review.stars} /> 
                                <UpdateTitleForm
                                    className="text-lg font-bold"
                                    setTitle={setReviewName.bind(null, review.id)}
                                >{review.name}</UpdateTitleForm>
                            </CardHeader>
                            <CardContent>
                                <p>{review.review}</p>
                            </CardContent>
                        </Card>
                    ))}
            </CardContent>

        </Card>
    );
}






