export interface Video {
    id: string;
    title: string;
    lessons: Lesson[];
}

export interface Lesson {
    id: string;
    title: string;
}

export const VIDEOS: Video[] = [
    {
        id: "video-1",
        title: "Fundamentals",
        lessons: [
            {
                id: "lesson-1-1",
                title: "Introduction to React & Next.js"
            },
            {
                id: "lesson-1-2",
                title: "App Folder Structure"
            },
            {
                id: "lesson-1-3",
                title: "JSX, Components, Props"
            }
        ]
    },
    {
        id: "video-2",
        title: "Server components + prisma",
        lessons: [
            {
                id: "lesson-2-1",
                title: "What are Server Components?"
            },
            {
                id: "lesson-2-2",
                title: "Fetching Data with Prisma"
            },
            {
                id: "lesson-2-3",
                title: "Server-side Data Rendering"
            }
        ]
    },
    {
        id: "video-3",
        title: "Server function + mutation",
        lessons: [
            {
                id: "lesson-3-1",
                title: "Creating Server Functions"
            },
            {
                id: "lesson-3-2",
                title: "API Routes for Mutations"
            },
            {
                id: "lesson-3-3",
                title: "Data Mutation Patterns"
            }
        ]
    }
];
