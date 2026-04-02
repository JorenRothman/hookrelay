"use client";

import { Clipboard } from "lucide-react";
import { toast } from "sonner";

interface Props {
    value: string;
    slug: string;
}

export default function APIUrl({ slug, value }: Props) {
    function copyToClipboard() {
        navigator.clipboard.writeText(value);
        toast.success("URL copied to clipboard");
    }

    return (
        <div className="">
            <button
                type="button"
                className="cursor-pointer flex items-end gap-2"
                onClick={copyToClipboard}
            >
                <span>{slug}</span>

                <Clipboard className="w-4 h-4 mb-0.75" />
            </button>
        </div>
    );
}
