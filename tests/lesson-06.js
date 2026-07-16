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

function isTypePredicate(fn, paramName, typeName) {
    const pred = fn?.returnType?.typeAnnotation;
    return (
        pred?.type === "TSTypePredicate" &&
        pred.parameterName?.name === paramName &&
        pred.typeAnnotation?.typeAnnotation?.type === "TSTypeReference" &&
        pred.typeAnnotation.typeAnnotation.typeName?.name === typeName
    );
}

function checksTitleIsString(fn) {
    const titleAccess = findQuerySelector(
        fn,
        'MemberExpression[object.name="value"][property.name="title"]',
    );
    if (titleAccess.length === 0) return false;

    return findQuerySelector(fn, 'BinaryExpression[operator="==="]').some((expr) => {
        const sides = [expr.left, expr.right];
        const hasStringLiteral = sides.some(
            (s) => s?.type === "StringLiteral" && s.value === "string",
        );
        const hasTypeof = sides.some(
            (s) => s?.type === "UnaryExpression" && s.operator === "typeof",
        );
        return hasStringLiteral && hasTypeof;
    });
}

function hasPriorityLiterals(node) {
    const literals = new Set(
        findQuerySelector(node, "StringLiteral")
            .map((n) => n.value)
            .filter((v) => v === "low" || v === "medium" || v === "high"),
    );
    return ["low", "medium", "high"].every((v) => literals.has(v));
}

function checksPriorityLiterals(fn, ast) {
    const hasPriorityAccess =
        findQuerySelector(fn, 'MemberExpression[property.name="priority"]').length > 0;
    if (!hasPriorityAccess) return false;

    // Accept literals checked inline in isSubmissionDraft…
    if (hasPriorityLiterals(fn)) return true;

    // …or via a helper called with value.priority (e.g. isPriorityLiteral).
    const helperNames = findQuerySelector(fn, "CallExpression")
        .filter((call) => {
            const arg = call.arguments?.[0];
            return (
                call.callee?.type === "Identifier" &&
                arg?.type === "MemberExpression" &&
                arg.object?.name === "value" &&
                arg.property?.name === "priority"
            );
        })
        .map((call) => call.callee.name);

    return helperNames.some((name) => {
        const helper = getFunction(ast, name);
        return helper !== null && hasPriorityLiterals(helper);
    });
}

console.log("\nLesson 06: Unknown and Type Guards\n");

const l6Path = join(root, "src/lesson-06-unknown-and-type-guards.ts");
const l6 = normalize(read("src/lesson-06-unknown-and-type-guards.ts"));
const ast = parseFileContent(l6Path);
const isSubmissionDraft = getFunction(ast, "isSubmissionDraft");
const normalizeSubmissionDraft = getFunction(ast, "normalizeSubmissionDraft");

test("lesson-06-unknown-and-type-guards.ts exists", () => {
    assert(l6 !== null, "lesson-06-unknown-and-type-guards.ts not found");
});

test("lesson-06-unknown-and-type-guards.ts compiles", () => {
    const result = checkCompiles(l6Path);
    assert(
        result.ok,
        result.output || "lesson-06-unknown-and-type-guards.ts does not compile",
    );
});

test("normalizeSubmissionDraft accepts unknown", () => {
    const value = normalizeSubmissionDraft?.params?.find(
        (p) => p.type === "Identifier" && p.name === "value",
    );
    assert(normalizeSubmissionDraft, "normalizeSubmissionDraft was not found");
    assert(
        value?.typeAnnotation?.typeAnnotation?.type === "TSUnknownKeyword",
        "normalizeSubmissionDraft must take value: unknown (not any)",
    );
});

test("isSubmissionDraft is a type predicate for SubmissionDraft", () => {
    assert(isSubmissionDraft !== null, "isSubmissionDraft was not found");
    assert(
        isTypePredicate(isSubmissionDraft, "value", "SubmissionDraft"),
        "isSubmissionDraft must return `value is SubmissionDraft`",
    );
});

test("isSubmissionDraft proves title is a string", () => {
    assert(
        checksTitleIsString(isSubmissionDraft),
        'isSubmissionDraft must check that title is a string (typeof ... === "string")',
    );
});

test("isSubmissionDraft proves priority is low, medium, or high", () => {
    assert(
        checksPriorityLiterals(isSubmissionDraft, ast),
        'isSubmissionDraft must validate priority against "low" | "medium" | "high"',
    );
});

summary("dzVKcTltWmQ=");
