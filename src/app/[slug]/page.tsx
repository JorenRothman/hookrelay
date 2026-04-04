import { notFound } from "next/navigation";
import { env } from "@/config/env";
import APIUrl from "@/features/project/components/api-url";
import { getProjectBySlug } from "@/features/project/project-queries";

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const apiEndpoint = `${env.NEXT_PUBLIC_URL}/api/${project.slug}`;
    const apiEndpointDisplay = `/api/${project.slug}`;

    return (
        <div>
            <div className="border-b-2 flex">
                <div className="text-2xl font-mono font-medium p-4 flex gap-2 items-end leading-none border-r-2">
                    <span className="uppercase text-xs">Project</span>
                    <span>{project.slug}</span>
                </div>

                <div className="text-2xl font-mono font-medium p-4 flex gap-2 items-end leading-none border-r-2">
                    <span className="uppercase text-xs">Endpoint</span>
                    <APIUrl value={apiEndpoint} slug={apiEndpointDisplay} />
                </div>
            </div>
        </div>
    );
}
