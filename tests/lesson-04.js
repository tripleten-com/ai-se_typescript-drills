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

function getTypeAlias(ast, name) {
    return findQuerySelector(ast, `TSTypeAliasDeclaration[id.name="${name}"]`)[0] ?? null;
}

/** True when the type is Omit<Product, "id"> or Pick with the non-id fields. */
function isCreatePayloadDerived(alias) {
    const t = alias?.typeAnnotation;
    if (t?.type !== "TSTypeReference") return false;

    const params = t.typeArguments?.params ?? t.typeParameters?.params ?? [];
    if (t.typeName?.name === "Omit") {
        return (
            params[0]?.type === "TSTypeReference" &&
            params[0].typeName?.name === "Product" &&
            params[1]?.type === "TSLiteralType" &&
            params[1].literal?.value === "id"
        );
    }

    if (t.typeName?.name === "Pick") {
        return (
            params[0]?.type === "TSTypeReference" &&
            params[0].typeName?.name === "Product"
        );
    }

    return false;
}

function isPartialOfCreatePayload(alias) {
    const t = alias?.typeAnnotation;
    if (t?.type !== "TSTypeReference" || t.typeName?.name !== "Partial") return false;
    const params = t.typeArguments?.params ?? t.typeParameters?.params ?? [];
    return (
        params[0]?.type === "TSTypeReference" &&
        params[0].typeName?.name === "CreateProductPayload"
    );
}

function getRecordTypeArgs(typeAnnotation) {
    const t = typeAnnotation?.typeAnnotation;
    if (t?.type !== "TSTypeReference" || t.typeName?.name !== "Record") return null;
    return t.typeArguments?.params ?? t.typeParameters?.params ?? null;
}

console.log("\nLesson 04: Utility Types\n");

const l4Path = join(root, "src/lesson-04-utility-types.ts");
const l4 = normalize(read("src/lesson-04-utility-types.ts"));
const ast = parseFileContent(l4Path);
const createPayload = getTypeAlias(ast, "CreateProductPayload");
const updatePayload = getTypeAlias(ast, "UpdateProductPayload");
const categoryConfig = findQuerySelector(
    ast,
    'VariableDeclarator[id.name="CATEGORY_CONFIG"]',
)[0];

test("lesson-04-utility-types.ts exists", () => {
    assert(l4 !== null, "lesson-04-utility-types.ts not found");
});

test("lesson-04-utility-types.ts compiles", () => {
    const result = checkCompiles(l4Path);
    assert(result.ok, result.output || "lesson-04-utility-types.ts does not compile");
});

test("CreateProductPayload is derived with Omit or Pick", () => {
    assert(createPayload !== null, "CreateProductPayload was not found");
    assert(
        isCreatePayloadDerived(createPayload),
        'CreateProductPayload must be Omit<Product, "id"> (or Pick from Product)',
    );
});

test("UpdateProductPayload uses Partial<CreateProductPayload>", () => {
    assert(updatePayload !== null, "UpdateProductPayload was not found");
    assert(
        isPartialOfCreatePayload(updatePayload),
        "UpdateProductPayload must be Partial<CreateProductPayload>",
    );
});

test("CATEGORY_CONFIG is Record<ProductCategory, CategoryMetadata>", () => {
    const params = getRecordTypeArgs(categoryConfig?.id?.typeAnnotation);
    assert(params !== null, "CATEGORY_CONFIG must be typed as Record<...>");
    assert(
        params[0]?.type === "TSTypeReference" &&
            params[0].typeName?.name === "ProductCategory" &&
            params[1]?.type === "TSTypeReference" &&
            params[1].typeName?.name === "CategoryMetadata",
        "CATEGORY_CONFIG must be Record<ProductCategory, CategoryMetadata>",
    );
});

test('CATEGORY_CONFIG includes the "grocery" category', () => {
    const keys = findQuerySelector(categoryConfig, "ObjectProperty, Property")
        .map((p) => p.key?.name ?? p.key?.value)
        .filter(Boolean);
    assert(
        keys.includes("grocery"),
        'CATEGORY_CONFIG must include a "grocery" entry',
    );
});

summary("dlE4bjJMcFI=");
