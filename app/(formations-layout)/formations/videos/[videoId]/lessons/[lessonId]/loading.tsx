import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
// import { VIDEOS } from "../data";

// async permet de creer un server component
//le serveur component permet de recuperer des donnees des donnees depuis le serveur
//ou une base de donnees
//dans ce cas on recupere le parametre videoId depuis l'url
//et on peut l'utiliser pour recuperer les donnees correspondantes
//dans une base de donnees ou un fichier local

export default async function Loading() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <Skeleton className="h-10 w-full" ></Skeleton>
                    <Skeleton className="h-8 w-full" ></Skeleton>
                </CardTitle>
            </CardHeader>

            <CardFooter>
                <Skeleton className="h-8 w-16" ></Skeleton>
            </CardFooter>
            
        </Card>
    );
}