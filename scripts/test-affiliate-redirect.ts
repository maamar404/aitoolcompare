/**
 * Acceptance test for /go/[slug] route handler.
 * Requires the dev server to be running on http://localhost:3000.
 */

const BASE = "http://localhost:3000";

async function main() {
  // Test 1: unknown slug → 404
  const r404 = await fetch(`${BASE}/go/nonexistent-slug-xyz`, { redirect: "manual" });
  if (r404.status === 404) {
    console.log("PASS  GET /go/nonexistent-slug-xyz → 404");
  } else {
    console.error(`FAIL  expected 404, got ${r404.status}`);
  }

  // Test 2: known slug → 302 with UTM params
  const r302 = await fetch(`${BASE}/go/test-tool`, { redirect: "manual" });
  if (r302.status === 302) {
    const location = r302.headers.get("location") ?? "";
    const hasUtmSource   = location.includes("utm_source=aitoolcompare");
    const hasUtmMedium   = location.includes("utm_medium=affiliate");
    const hasUtmCampaign = location.includes("utm_campaign=test-tool");
    const pointsToTarget = location.includes("example.com");

    console.log(`PASS  GET /go/test-tool → 302`);
    console.log(`${hasUtmSource   ? "PASS" : "FAIL"}  utm_source=aitoolcompare present`);
    console.log(`${hasUtmMedium   ? "PASS" : "FAIL"}  utm_medium=affiliate present`);
    console.log(`${hasUtmCampaign ? "PASS" : "FAIL"}  utm_campaign=test-tool present`);
    console.log(`${pointsToTarget ? "PASS" : "FAIL"}  destination points to example.com`);
    console.log(`      Location: ${location}`);
  } else {
    console.error(`FAIL  expected 302, got ${r302.status}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
