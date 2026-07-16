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

function getFunction(ast, name) {
    return findQuerySelector(ast, `FunctionDeclaration[id.name="${name}"]`)[0] ?? null;
}

function extendsKeyofT(typeParam) {
    const constraint = typeParam?.constraint;
    return (
        constraint?.type === "TSTypeOperator" &&
        constraint.operator === "keyof" &&
        constraint.typeAnnotation?.type === "TSTypeReference" &&
        constraint.typeAnnotation.typeName?.name === "T"
    );
}

function isIndexedAccessTK(returnType, objectName, indexName) {
    const t = returnType?.typeAnnotation;
    return (
        t?.type === "TSIndexedAccessType" &&
        t.objectType?.type === "TSTypeReference" &&
        t.objectType.typeName?.name === objectName &&
        t.indexType?.type === "TSTypeReference" &&
        t.indexType.typeName?.name === indexName
    );
}

/** True when ProjectColumnVisibility maps keyof ProjectSummary to boolean. */
function isProjectColumnVisibilityMapped(ast) {
    const alias = findQuerySelector(
        ast,
        'TSTypeAliasDeclaration[id.name="ProjectColumnVisibility"]',
    )[0];
    const mapped = alias?.typeAnnotation;
    if (mapped?.type !== "TSMappedType") return false;

    const constraint = mapped.constraint ?? mapped.typeParameter?.constraint;
    const valueType = mapped.typeAnnotation;
    return (
        constraint?.type === "TSTypeOperator" &&
        constraint.operator === "keyof" &&
        constraint.typeAnnotation?.type === "TSTypeReference" &&
        constraint.typeAnnotation.typeName?.name === "ProjectSummary" &&
        valueType?.type === "TSBooleanKeyword"
    );
}

console.log("\nLesson 05: Keyof and Mapped Types\n");

const l5Path = join(root, "src/lesson-05-keyof-mapped-types.ts");
const l5 = normalize(read("src/lesson-05-keyof-mapped-types.ts"));
const ast = parseFileContent(l5Path);
const getField = getFunction(ast, "getField");
const columnConfig = findQuerySelector(
    ast,
    'VariableDeclarator[id.name="columnConfig"]',
)[0];

test("lesson-05-keyof-mapped-types.ts exists", () => {
    assert(l5 !== null, "lesson-05-keyof-mapped-types.ts not found");
});

test("lesson-05-keyof-mapped-types.ts compiles", () => {
    const result = checkCompiles(l5Path);
    assert(
        result.ok,
        result.output || "lesson-05-keyof-mapped-types.ts does not compile",
    );
});

test("getField is declared", () => {
    assert(getField !== null, "export function getField(...) was not found");
});

test("getField declares K extends keyof T", () => {
    const params = getField?.typeParameters?.params ?? [];
    const kParam = params.find((p) => p.name?.name === "K") ?? params[1];
    assert(kParam, "getField must declare a second generic parameter (K)");
    assert(extendsKeyofT(kParam), "K must be constrained with extends keyof T");
});

test("getField key parameter uses the key generic", () => {
    const params = getField?.typeParameters?.params ?? [];
    const kName =
        params.find((p) => extendsKeyofT(p))?.name?.name ?? params[1]?.name?.name;
    const key = getField?.params?.find(
        (p) => p.type === "Identifier" && p.name === "key",
    );
    assert(kName, "getField is missing a keyof-constrained type parameter");
    assert(key, "getField must have a key parameter");
    assert(
        key.typeAnnotation?.typeAnnotation?.type === "TSTypeReference" &&
            key.typeAnnotation.typeAnnotation.typeName?.name === kName,
        `key must be typed as ${kName}, not string`,
    );
});

test("getField returns T[K]", () => {
    const params = getField?.typeParameters?.params ?? [];
    const tName = params[0]?.name?.name ?? "T";
    const kName =
        params.find((p) => extendsKeyofT(p))?.name?.name ?? params[1]?.name?.name;
    assert(kName, "getField is missing a keyof-constrained type parameter");
    assert(
        isIndexedAccessTK(getField?.returnType, tName, kName),
        `return type must be ${tName}[${kName}]`,
    );
});

test("ProjectColumnVisibility is a mapped type over ProjectSummary", () => {
    assert(
        isProjectColumnVisibilityMapped(ast),
        "ProjectColumnVisibility must be { [K in keyof ProjectSummary]: boolean }",
    );
});

test("columnConfig includes taskCount and isArchived", () => {
    const keys = findQuerySelector(columnConfig, "ObjectProperty, Property")
        .map((p) => p.key?.name ?? p.key?.value)
        .filter(Boolean);
    assert(keys.includes("taskCount"), "columnConfig must include taskCount");
    assert(keys.includes("isArchived"), "columnConfig must include isArchived");
});

summary("SDJuUTZwWXI=");
