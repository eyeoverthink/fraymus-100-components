import assert from "node:assert/strict";
import {
  COMPONENT_CATALOG,
  DIGITAL_COMPANIES,
  FraymusComponentSimulator,
} from "./FRAYMUS_SIMULATOR_ENGINE.mjs";

console.log("🧪 Running FRAYMUS 100 Entity-Component Validation Test Suite...\n");

// Test 1: Verify exactly 100 components exist
assert.equal(
  COMPONENT_CATALOG.length,
  100,
  `Expected 100 components, got ${COMPONENT_CATALOG.length}`
);
console.log("✓ Test 1: Exactly 100 components registered");

// Test 2: Verify all IDs C001 to C100 are unique and sequential
const ids = new Set();
for (let i = 1; i <= 100; i++) {
  const expectedId = `C${String(i).padStart(3, "0")}`;
  const comp = COMPONENT_CATALOG.find((c) => c.id === expectedId);
  assert.ok(comp, `Missing component ID ${expectedId}`);
  assert.ok(!ids.has(comp.id), `Duplicate component ID ${comp.id}`);
  ids.add(comp.id);
  assert.ok(comp.name && typeof comp.name === "string", `${comp.id} missing name`);
  assert.ok(comp.domain && typeof comp.domain === "string", `${comp.id} missing domain`);
  assert.ok(Array.isArray(comp.traits) && comp.traits.length > 0, `${comp.id} missing traits`);
  assert.ok(typeof comp.cost === "number" && comp.cost > 0, `${comp.id} invalid cost`);
  assert.ok(typeof comp.latencyMs === "number" && comp.latencyMs >= 0, `${comp.id} invalid latency`);
}
console.log("✓ Test 2: All IDs C001..C100 are sequential, valid, and unique");

// Test 3: Verify all 10 domains are populated
const domainCounts = {};
for (const comp of COMPONENT_CATALOG) {
  domainCounts[comp.domain] = (domainCounts[comp.domain] || 0) + 1;
}
assert.equal(Object.keys(domainCounts).length, 10, "Expected 10 discrete domains");
for (const [domain, count] of Object.entries(domainCounts)) {
  assert.equal(count, 10, `Domain ${domain} expected 10 components, got ${count}`);
}
console.log("✓ Test 3: All 10 architectural domains contain exactly 10 components each");

// Test 4: Verify 5 Digital Companies definitions
assert.equal(DIGITAL_COMPANIES.length, 5, "Expected 5 digital enterprises");
for (const company of DIGITAL_COMPANIES) {
  assert.ok(company.companyId, "Missing companyId");
  assert.ok(company.name, "Missing name");
  assert.ok(company.purpose, "Missing purpose");
  assert.ok(Array.isArray(company.components) && company.components.length >= 8, "Expected >= 8 components per firm");
  assert.ok(Array.isArray(company.departments) && company.departments.length === 3, "Expected 3 departments per firm");
}
console.log("✓ Test 4: All 5 digital enterprises configured with full department rosters");

// Test 5: Verify Simulator execution and cryptographic receipts
const sim = new FraymusComponentSimulator();
const testEntity = sim.assembleEntity("TestSovereignNode", ["C001", "C002", "C003", "C011"]);
assert.equal(testEntity.componentCount, 4);
assert.ok(testEntity.traits.includes("truth"));
assert.ok(testEntity.traits.includes("safety"));

const simResult = sim.runSimulation(testEntity, {
  text: "Client application with SSN 000-12-3456 and secret text",
});
assert.equal(simResult.status, "SUCCESS");
assert.equal(simResult.piiCleaned, true);
assert.ok(simResult.receipt, "Expected minted SVA-ER/1 receipt");
assert.equal(simResult.receipt.spec, "SVA-ER/1");
assert.equal(simResult.opegCommit.state, "S4_COMMIT");
console.log("✓ Test 5: Simulator successfully executes entity, seals PII, and mints SVA-ER/1 receipt");

// Test 6: Verify Combinator Reducer optimization
const reduction = sim.reduceToMinimalSet(["mobile", "safety", "privacy", "truth"]);
assert.equal(reduction.isFullySatisfied, true);
assert.ok(reduction.chosenCount <= 4, `Expected <= 4 components for cluster, got ${reduction.chosenCount}`);
console.log(`✓ Test 6: Combinator Reducer optimized cluster to ${reduction.chosenCount} components`);

console.log("\n🎉 ALL TESTS PASSED! (6/6 SUITES GREEN)");
