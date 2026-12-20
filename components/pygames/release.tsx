import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

export interface ReleaseEntry {
    version: string;
    date: string;
    title: string;
    project: string;
    url: string;
    highlights: string[];
    games: string[];
}

const releaseData: ReleaseEntry = {
    version: "v1.0.1",
    date: "2026-12-20",
    title: "ArcadeCode & Portfolio Release",
    project: "ArcadeCode (OneShot)",
    url: "https://arcadecode.arcadecode.workers.dev",
    highlights: [
        "Neue Maps für Maze Hunter",
        "Sudoku-Solver und eigene Unterseiten für Browser-Spiele",
        "2 neue Spiele in Vorbereitung",
    ],
    games: ["Sudoku", "Maze Hunter"],
};

function buildMarkdown(entry: ReleaseEntry): string {
    const highlightsList = entry.highlights.map((item) => `- ${item}`).join("\n");
    const gamesList = entry.games.map((game) => `- ${game}`).join("\n");

    return [
        `# ${entry.project} – ${entry.version}`,
        ``,
        `- **Datum:** ${entry.date}`,
        `- **Link:** [${entry.project}](${entry.url})`,
        ``,
        `## Highlights`,
        highlightsList,
        ``,
        `## Aktive Spiele`,
        gamesList,
        ``,
    ].join("\n");
}

function main(): void {
    const outDir = resolve(process.cwd(), "generated");
    mkdirSync(outDir, { recursive: true });

    writeFileSync(
        resolve(outDir, "release.json"),
        JSON.stringify(releaseData, null, 2) + "\n",
        "utf8"
    );

    writeFileSync(
        resolve(outDir, "RELEASE.md"),
        buildMarkdown(releaseData),
        "utf8"
    );

    console.log(`Release-Dateien erstellt (${releaseData.version}) in ${outDir}`);
}

main();