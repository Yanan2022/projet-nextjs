import { PageLayout } from "@/components/Layout";
import { ModeToggle } from "@/components/theme-toggle";
import { prisma } from "@/lib/prisma";
import Link from "next/link";


export default async function Home() {

  const reviews = await prisma.review.findMany();

  return (
    <PageLayout>
      <h1>Learn next js</h1>
      <Link
        href="/formations"
        className="text-indigo-500 underline"
      >
        Plan de formation
      </Link>
      <ModeToggle />
    </PageLayout>
  );
}
