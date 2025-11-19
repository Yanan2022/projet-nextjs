import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
// import { VIDEOS } from "../data";

// async permet de creer un server component
//le serveur component permet de recuperer des donnees des donnees depuis le serveur
//ou une base de donnees
//dans ce cas on recupere le parametre videoId depuis l'url
//et on peut l'utiliser pour recuperer les donnees correspondantes
//dans une base de donnees ou un fichier local

export default async function notFound() {

    
    return (
        <Card>
            <CardHeader>
                <CardTitle>404</CardTitle>
                <CardDescription>
                    Lesson  not found in video 
                </CardDescription>
            </CardHeader>

            <CardFooter>
                <Link href="/formations">Back to formation</Link>
                <Skeleton className="h-8 w-16" ></Skeleton>
            </CardFooter>
            
        </Card>
    );
}