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

/** Babel represents `as const` as TSAsExpression with a const type annotation. */
function isAsConst(node) {
    if (!node || node.type !== "TSAsExpression") return false;
    const ann = node.typeAnnotation;
    return (
        (ann?.type === "TSTypeReference" && ann.typeName?.name === "const") ||
        ann?.type === "TSConstKeyword"
    );
}

/** True when Priority is `(typeof PRIORITY_OPTIONS)[number]`. */
function isPriorityDerivedFromOptions(ast) {
    const alias = findQuerySelector(
        ast,
        'TSTypeAliasDeclaration[id.name="Priority"]',
    )[0];
    const indexed = alias?.typeAnnotation;
    if (indexed?.type !== "TSIndexedAccessType") return false;

    const objectType = indexed.objectType;
    const indexType = indexed.indexType;
    const isNumberIndex =
        indexType?.type === "TSNumberKeyword" ||
        (indexType?.type === "TSTypeReference" && indexType.typeName?.name === "number");

    // typeof PRIORITY_OPTIONS
    const isTypeofOptions =
        objectType?.type === "TSTypeQuery" &&
        objectType.exprName?.name === "PRIORITY_OPTIONS";

    return Boolean(isTypeofOptions && isNumberIndex);
}

/** True when PRIORITY_METADATA uses satisfies Record<Priority, PriorityMetadata>. */
function usesSatisfiesRecord(ast) {
    const decl = findQuerySelector(
        ast,
        'VariableDeclarator[id.name="PRIORITY_METADATA"]',
    )[0];
    if (decl?.id?.typeAnnotation) return false; // still has explicit `: Record<...>`
    const init = decl?.init;
    if (init?.type !== "TSSatisfiesExpression") return false;

    const t = init.typeAnnotation;
    if (t?.type !== "TSTypeReference" || t.typeName?.name !== "Record") return false;
    const params = t.typeArguments?.params ?? t.typeParameters?.params ?? [];
    return (
        params[0]?.type === "TSTypeReference" &&
        params[0].typeName?.name === "Priority" &&
        params[1]?.type === "TSTypeReference" &&
        params[1].typeName?.name === "PriorityMetadata"
    );
}

console.log("\nLesson 07: Satisfies and as const\n");

const l7Path = join(root, "src/lesson-07-satisfies-and-as-const.ts");
const l7 = normalize(read("src/lesson-07-satisfies-and-as-const.ts"));
const ast = parseFileContent(l7Path);
const priorityOptions = findQuerySelector(
    ast,
    'VariableDeclarator[id.name="PRIORITY_OPTIONS"]',
)[0];

test("lesson-07-satisfies-and-as-const.ts exists", () => {
    assert(l7 !== null, "lesson-07-satisfies-and-as-const.ts not found");
});

test("lesson-07-satisfies-and-as-const.ts compiles", () => {
    const result = checkCompiles(l7Path);
    assert(
        result.ok,
        result.output || "lesson-07-satisfies-and-as-const.ts does not compile",
    );
});

test("PRIORITY_OPTIONS uses as const", () => {
    assert(priorityOptions !== null, "PRIORITY_OPTIONS was not found");
    assert(
        isAsConst(priorityOptions.init),
        "PRIORITY_OPTIONS must end with `as const`",
    );
});

test("Priority is derived from (typeof PRIORITY_OPTIONS)[number]", () => {
    assert(
        isPriorityDerivedFromOptions(ast),
        "Priority must be (typeof PRIORITY_OPTIONS)[number]",
    );
});

test("PRIORITY_METADATA uses satisfies instead of a type annotation", () => {
    assert(
        usesSatisfiesRecord(ast),
        "PRIORITY_METADATA must use `satisfies Record<Priority, PriorityMetadata>`",
    );
});

summary("UDhjVDR2S3o=");
