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

/** Returns the exported `findById` function declaration, or null. */
function getFindById(ast) {
    return findQuerySelector(ast, 'FunctionDeclaration[id.name="findById"]')[0] ?? null;
}

/** True when the type annotation is `Name[]` or `Array<Name>`. */
function isArrayOfTypeParam(typeAnnotation, typeParamName) {
    const t = typeAnnotation?.typeAnnotation;
    if (!t) return false;

    if (
        t.type === "TSArrayType" &&
        t.elementType?.type === "TSTypeReference" &&
        t.elementType.typeName?.name === typeParamName
    ) {
        return true;
    }

    if (
        t.type === "TSTypeReference" &&
        t.typeName?.name === "Array" &&
        t.typeParameters?.params?.[0]?.type === "TSTypeReference" &&
        t.typeParameters.params[0].typeName?.name === typeParamName
    ) {
        return true;
    }

    return false;
}

/** True when the return type is `Name | undefined` (order-independent). */
function isTypeParamOrUndefined(returnType, typeParamName) {
    const t = returnType?.typeAnnotation;
    if (t?.type !== "TSUnionType" || t.types?.length !== 2) return false;

    let hasParam = false;
    let hasUndefined = false;
    for (const part of t.types) {
        if (part.type === "TSUndefinedKeyword") hasUndefined = true;
        if (part.type === "TSTypeReference" && part.typeName?.name === typeParamName) {
            hasParam = true;
        }
    }
    return hasParam && hasUndefined;
}

console.log("\nLesson 01: Generics\n");

const l1Path = join(root, "src/lesson-01-generics.ts");
const l1 = normalize(read("src/lesson-01-generics.ts"));
const ast = parseFileContent(l1Path);
const findById = getFindById(ast);

test("lesson-01-generics.ts exists", () => {
    assert(l1 !== null, "lesson-01-generics.ts not found");
});

test("lesson-01-generics.ts compiles", () => {
    const result = checkCompiles(l1Path);
    assert(result.ok, result.output || "lesson-01-generics.ts does not compile");
});

test("findById is declared", () => {
    assert(findById !== null, "export function findById(...) was not found");
});

test("findById has a generic type parameter", () => {
    const params = findById?.typeParameters?.params;
    assert(
        Array.isArray(params) && params.length >= 1,
        "findById must declare a generic type parameter, e.g. <T>",
    );
});

test("generic type parameter extends Identifiable", () => {
    const typeParam = findById?.typeParameters?.params?.[0];
    const constraint = typeParam?.constraint;
    assert(
        constraint?.type === "TSTypeReference" &&
        constraint.typeName?.name === "Identifiable",
        "the generic type parameter must be constrained with extends Identifiable",
    );
});

test("items parameter accepts an array of the generic type", () => {
    const typeParamName = findById?.typeParameters?.params?.[0]?.name?.name;
    const items = findById?.params?.find((p) => p.type === "Identifier" && p.name === "items");
    assert(typeParamName, "findById is missing a generic type parameter");
    assert(items, "findById must have an items parameter");
    assert(
        isArrayOfTypeParam(items.typeAnnotation, typeParamName),
        `items must be typed as ${typeParamName}[] (or Array<${typeParamName}>)`,
    );
});

test("return type is the generic type or undefined", () => {
    const typeParamName = findById?.typeParameters?.params?.[0]?.name?.name;
    assert(typeParamName, "findById is missing a generic type parameter");
    assert(
        isTypeParamOrUndefined(findById?.returnType, typeParamName),
        `return type must be ${typeParamName} | undefined`,
    );
});

summary("azdtUTJ4TnA=");
