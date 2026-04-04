"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAction } from "next-safe-action/hooks";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createProject } from "../project-actions";

export default function CreateProject() {
    const [error, setError] = useState("");
    const router = useRouter();

    const { execute, isExecuting } = useAction(createProject, {
        onSuccess: ({ data }) => {
            router.push(`/${data}`);
        },
        onError: () => {
            setError("Something went wrong!");
        },
    });

    function onClick() {
        execute();
    }

    return (
        <div>
            {error && <p>{error}</p>}
            <Button onClick={onClick}>
                {isExecuting ? <LoaderCircleIcon /> : "Create Project"}
            </Button>
        </div>
    );
}
