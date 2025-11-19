import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { VIDEOS } from "@app/(formations-layout)/formations/data";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
// import { VIDEOS } from "../data";

// async permet de creer un server component
//le serveur component permet de recuperer des donnees des donnees depuis le serveur
//ou une base de donnees
//dans ce cas on recupere le parametre videoId depuis l'url
//et on peut l'utiliser pour recuperer les donnees correspondantes
//dans une base de donnees ou un fichier local

export async function generateStaticParams() {
    const videos = VIDEOS;

    const result = videos.flatMap((video) => {
        const params = video.lessons.map((lesson) => ({ 
            videoId: video.id, 
            lessonId: lesson.id 
        }));
        return params;
    });

    console.log("generateStaticParams videos:", result);
    return result;
}

export const dynamic = 'force-static';

type PageProps =  { params: Promise<{ videoId: string; lessonId: string }> };


export const generateMetadata = async (props: PageProps): Promise<Metadata> => {
    const params = await props.params;

    const video = VIDEOS.find(v => v.id === params.videoId);


    if (!video) {
        notFound();
    }

    const lesson = video.lessons.find(l => l.id === params.lessonId);

    if (!lesson) {
        notFound();
    }

    return {
        title: `Lesson ${lesson.title}`,
        description: lesson ? `Détails de la leçon ${lesson.title}` : "La leçon demandée est introuvable",
    };
}

export default async function Page(props: PageProps) {

    const params = await props.params;

    const video = VIDEOS.find(v => v.id === params.videoId);

    // await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!video) {
        notFound();
    }

    const lesson = video.lessons.find(l => l.id === params.lessonId);

    if (!lesson) {
        notFound();
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {lesson.title}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <p className="text-sm text-muted-foreground">
                    Formation: {video.title}
                </p>

                <div>
                    <h3 className="font-semibold mb-2">Lesson Content</h3>
                    <p>Contenu de la leçon `{lesson.title}`</p>
                </div>
            </CardContent>

            <CardFooter className="flex justify-between">
                <Link href={`/formations/videos/${video.id}`} className="text-indigo-500 underline">
                    Back to {video.title}
                </Link>
                <Link href="/formations" className="text-indigo-500 underline">
                    All Formations
                </Link>
            </CardFooter>
        </Card>
    );
}