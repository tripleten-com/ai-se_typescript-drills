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

/** True when OrderStatus is a string-literal union including the required values. */
function isOrderStatusLiteralUnion(ast, required) {
    const alias = findQuerySelector(
        ast,
        'TSTypeAliasDeclaration[id.name="OrderStatus"]',
    )[0];
    const union = alias?.typeAnnotation;
    if (union?.type !== "TSUnionType") return false;

    const literals = new Set(
        union.types
            .filter((t) => t.type === "TSLiteralType" && t.literal?.type === "StringLiteral")
            .map((t) => t.literal.value),
    );
    return required.every((value) => literals.has(value));
}

console.log("\nLesson 02: Literal Types\n");

const l2Path = join(root, "src/lesson-02-literal-types.ts");
const l2 = normalize(read("src/lesson-02-literal-types.ts"));
const ast = parseFileContent(l2Path);
const updateOrderStatus = findQuerySelector(
    ast,
    'FunctionDeclaration[id.name="updateOrderStatus"]',
)[0];

test("lesson-02-literal-types.ts exists", () => {
    assert(l2 !== null, "lesson-02-literal-types.ts not found");
});

test("lesson-02-literal-types.ts compiles", () => {
    const result = checkCompiles(l2Path);
    assert(result.ok, result.output || "lesson-02-literal-types.ts does not compile");
});

test('OrderStatus is "processing" | "shipped" | "delivered"', () => {
    assert(
        isOrderStatusLiteralUnion(ast, ["processing", "shipped", "delivered"]),
        'OrderStatus must be "processing" | "shipped" | "delivered"',
    );
});

test("updateOrderStatus status parameter uses OrderStatus", () => {
    const status = updateOrderStatus?.params?.find(
        (p) => p.type === "Identifier" && p.name === "status",
    );
    assert(updateOrderStatus, "updateOrderStatus was not found");
    assert(status, "status parameter was not found");
    assert(
        status.typeAnnotation?.typeAnnotation?.type === "TSTypeReference" &&
            status.typeAnnotation.typeAnnotation.typeName?.name === "OrderStatus",
        "status must be typed as OrderStatus instead of string",
    );
});

test('the "shiped" typo call is fixed or removed', () => {
    const shipedArgs = findQuerySelector(ast, "StringLiteral").filter(
        (n) => n.value === "shiped",
    );
    assert(
        shipedArgs.length === 0,
        'remove or fix the "shiped" typo — use a valid OrderStatus value',
    );
});

summary("UjlwTDR3TmE=");
