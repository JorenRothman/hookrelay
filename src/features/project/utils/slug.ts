import { adjectives, animals, Config, colors, uniqueNamesGenerator } from "unique-names-generator";

const slugConfig: Config = {
    dictionaries: [adjectives, colors, animals],
    separator: "-",
    length: 3,
    style: "lowerCase",
};

export function generateSlug() {
    return uniqueNamesGenerator(slugConfig);
}
