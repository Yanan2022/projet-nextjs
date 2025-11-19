import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { VIDEOS } from "../../data";
import { Metadata } from "next";

// async permet de creer un server component
//le serveur component permet de recuperer des donnees des donnees depuis le serveur
//ou une base de donnees
//dans ce cas on recupere le parametre videoId depuis l'url
//et on peut l'utiliser pour recuperer les donnees correspondantes
//dans une base de donnees ou un fichier local

export async function generateStaticParams() {
    const videos = VIDEOS;

    const result = videos.map((video) => ({
        videoId: video.id,
    }));

    console.log("generateStaticParams videos:", result);
    return result;
}

type PageProps =  { params: Promise<{ videoId: string }> };


export const generateMetadata = async (props: PageProps): Promise<Metadata> => {
    const params = await props.params;

    const video = VIDEOS.find(v => v.id === params.videoId);

    return {
        title: `video ${video?.title}`,
        description: video ? `Détails de la formation ${video.title}` : "La formation demandée est introuvable",
    };
}


export default async function Page(props: PageProps) {

    const params = await props.params;

    const video = VIDEOS.find(v => v.id === params.videoId);

    // await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!video) {
        return <p>Invalid video</p>
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {video?.title}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">

                <ul className="list-disc list-inside">
                    {video?.lessons.map(lesson => (
                        <li key={lesson.title}>
                            <Link href={`/formations/videos/${video.id}/lessons/${lesson.id}`} className="text-indigo-500 underline">
                                {lesson.title}
                            </Link>
                        </li>
                    ))}
                </ul>

                <Link
                    href={`/formations/videos/${video.id}/lessons/404`}
                    className="text-indigo-500 underline"
                >
                    404
                </Link>
            </CardContent>

            <CardFooter>
                <Link href="/formations">Back</Link>
            </CardFooter>
        </Card>
    );
}