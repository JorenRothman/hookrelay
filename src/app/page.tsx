import CreateProject from "@/features/project/components/create-project";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">
            <h1>Home</h1>

            <CreateProject />
        </div>
    );
}
