import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import {
    checkCompiles,
    test,
    assert,
    summary,
    normalize,
    parseFileContent,
    findQuerySelector,
} from "./lib/utils.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function read(relPath) {
    try {
        return readFileSync(join(root, relPath), "utf8");
    } catch {
        return null;
    }
}

/** True when EnrichedItem is Item & AuditFields (order-independent). */
function isItemAuditIntersection(ast) {
    const alias = findQuerySelector(
        ast,
        'TSTypeAliasDeclaration[id.name="EnrichedItem"]',
    )[0];
    const type = alias?.typeAnnotation;
    if (type?.type !== "TSIntersectionType" || type.types?.length !== 2) {
        return false;
    }

    const names = new Set(
        type.types
            .filter((t) => t.type === "TSTypeReference")
            .map((t) => t.typeName?.name),
    );
    return names.has("Item") && names.has("AuditFields");
}

console.log("\nLesson 03: Intersection Types\n");

const l3Path = join(root, "src/lesson-03-intersection-types.ts");
const l3 = normalize(read("src/lesson-03-intersection-types.ts"));
const ast = parseFileContent(l3Path);

test("lesson-03-intersection-types.ts exists", () => {
    assert(l3 !== null, "lesson-03-intersection-types.ts not found");
});

test("lesson-03-intersection-types.ts compiles", () => {
    const result = checkCompiles(l3Path);
    assert(
        result.ok,
        result.output || "lesson-03-intersection-types.ts does not compile",
    );
});

test("EnrichedItem is declared", () => {
    const alias = findQuerySelector(
        ast,
        'TSTypeAliasDeclaration[id.name="EnrichedItem"]',
    )[0];
    assert(alias !== undefined, "EnrichedItem type was not found");
});

test("EnrichedItem uses an intersection of Item and AuditFields", () => {
    assert(
        isItemAuditIntersection(ast),
        "EnrichedItem must be Item & AuditFields (not a union)",
    );
});

summary("YjNYdjh0S20=");
