import assert from "node:assert";
import { test } from "node:test";

const BASE_URL = "http://localhost:3000";

test("responds with 200", async () => {
	const res = await fetch(BASE_URL);

	assert.strictEqual(res.status, 200);
});

test("response snapshot", async (t) => {
	const text = await fetch(BASE_URL).then((r) => r.text());
	t.assert.snapshot(text);
});

test("looks up city and ASN data for a forwarded IPv4 address", async () => {
	const res = await fetch(BASE_URL, {
		headers: { "cf-connecting-ip": "89.160.20.112" },
	});
	assert.strictEqual(res.status, 200);
	assert.strictEqual(
		res.headers.get("content-type"),
		"text/plain; charset=utf-8",
	);
	assert.strictEqual(
		await res.text(),
		[
			"ip: 89.160.20.112",
			"ip_version: ipv4",
			"",
			"# This product includes GeoLite2 Data created by MaxMind,",
			"# available from https://www.maxmind.com.",
			"city: Linköping",
			"country: Sweden",
			"location: 58.4167, 15.6167",
			"asn: 29518",
			"asn_org: Bredband2 AB",
			"",
		].join("\n"),
	);
});

test("looks up an IPv6 country with no city or ASN record", async () => {
	const res = await fetch(BASE_URL, {
		headers: { "cf-connecting-ip": "2001:218::" },
	});
	assert.strictEqual(
		await res.text(),
		[
			"ip: 2001:218::",
			"ip_version: ipv6",
			"",
			"# This product includes GeoLite2 Data created by MaxMind,",
			"# available from https://www.maxmind.com.",
			"country: Japan",
			"location: 35.68536, 139.75309",
			"",
		].join("\n"),
	);
});

test("returns 405 for POST requests", async () => {
	const res = await fetch(BASE_URL, {
		method: "POST",
	});

	assert.strictEqual(res.status, 405);
	const body = await res.text();
	assert.strictEqual(body, "method not allowed");
});

test("returns 405 for PUT requests", async () => {
	const res = await fetch(BASE_URL, {
		method: "PUT",
	});

	assert.strictEqual(res.status, 405);
	const body = await res.text();
	assert.strictEqual(body, "method not allowed");
});

test("returns 405 for DELETE requests", async () => {
	const res = await fetch(BASE_URL, {
		method: "DELETE",
	});

	assert.strictEqual(res.status, 405);
	const body = await res.text();
	assert.strictEqual(body, "method not allowed");
});
