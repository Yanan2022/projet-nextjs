import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { VIDEOS } from "./data";

export const metadata : Metadata = {
  title: "Plan de Formations",
  description: "Liste des formations disponibles",
};

export default async function Page() {
  
  return (
      <Card>
        <CardHeader>
          <CardTitle>
            Plan de Formation
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {VIDEOS.map((video) => (
            <Link
              key={video.id}
              href={`/formations/videos/${video.id}`}
              className="text-indigo-500 underline"
            >
              {video.title}
            </Link>
          ))}

          <Link
              href={`/formations/404`}
              className="text-indigo-500 underline"
            >
              404
            </Link>
        </CardContent>
      </Card>
  );
}