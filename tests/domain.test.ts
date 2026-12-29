import { expect, test } from "vitest";
import { normalizeDomain } from "../src/domains";

const testCases: Array<[string, string | null]> = [
    ["https://www.example.com", "example.com"],
    ["http://example.com", "example.com"],
    ["example.com", "example.com"],
    ["www.example.com", "example.com"],
    ["invalid_domain", null],
    ["https://invalid_domain", null],
    ["http://invalid_domain", null],
    ["https://www.example.com/abc?x=1", "example.com"],
    ["  Example.com ", "example.com"],
    ["", null],
    ["asdf/file.html", null],
    ["http://localhost/index.html", null],
    ["http://example.com/path/to/page", "example.com"],
    ["www.example.com/path/to/page", "example.com"],
    ["example.com/path/to/page", "example.com"],
    ["https://subdomain.example.com", "subdomain.example.com"],
    ["http://subdomain.example.com", "subdomain.example.com"],
    ["subdomain.example.com", "subdomain.example.com"],
    ["httpbin.org", "httpbin.org"]
];

test.each(testCases)("Properly normalizes domain %j to %j", (input, expected) => {
    expect(normalizeDomain(input)).toBe(expected);
});