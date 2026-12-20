
import ReleasesSection from "../projects/ReleaseSection";

export default function ArcadeCodePage() {
    return (
        <main className="w-full max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-2">ArcadeCode (OneShot)</h1>
            <p className="text-sm text-base-content/75 mb-6">
                Browser-Ports und Python/Pygame-Releases von Sudoku und Maze Hunters.
            </p>

            <ReleasesSection repoName="Simple-Sudoku-Pygame" />
        </main>
    );
}