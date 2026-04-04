import { Loader2 } from "lucide-react";

interface Props {
    text?: string;
}

export default function Loading({ text = "Loading" }: Props) {
    return (
        <div className="flex items-center gap-2 text-muted-foreground absolute inset-0 justify-center">
            <Loader2 className="animate-spin" size={16} />
            <span>{text}</span>
        </div>
    );
}
