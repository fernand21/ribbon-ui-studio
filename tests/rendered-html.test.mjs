import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the Ribbon UI Studio website", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /Ribbon UI Studio/);
  assert.match(html, /The IDE for building Office add-ins/);
  assert.match(html, /Download for Windows/);
  assert.match(html, /Build your first add-in/);
  assert.match(html, /aria-label="IDE screenshots"/);
  assert.match(html, /aria-pressed="true"[^>]*>Overview/);
  assert.match(html, /href="https:\/\/github\.com\/fernand21\/ribbon-ui-studio\/releases\/latest"/);
  assert.match(html, /Documentation/);
  assert.match(html, /id="screenshots"/);
  assert.match(html, /Look inside the IDE/);
  assert.match(html, /v5-overview-promo\.png/);
  for (const file of ["v5-gallery-workspace", "v5-gallery-ribbon", "v5-gallery-classic-userforms", "v5-gallery-modern-forms"]) {
    assert.ok(html.includes(file + ".png"), `Missing gallery asset: ${file}`);
  }
  assert.match(html, /IDE feature overview/);
  assert.match(html.replace(/<!--.*?-->/g, ""), /class="v5-release-total"><strong>[\d,]+<\/strong> total downloads/);
  assert.doesNotMatch(html, /v4-ribbon-visual-designer\.png/);
  assert.match(html, /"softwareVersion":"5\.0\.0"/);
  assert.match(html, /Version history/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});


test("renders the v5 tutorial and its real screenshots", async () => {
  const response = await render("/docs/v5");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="tutorial"/);
  assert.match(html, /screenshots\/v5\/workspace\.png/);
  assert.match(html, /screenshots\/v5\/ribbon-designer\.png/);
  assert.match(html, /screenshots\/v5\/v5-classic-userforms\.png/);
  assert.match(html, /screenshots\/v5\/v5-project-settings\.png/);
});


test("Modern Forms guide shows generated VBA examples and the ComboBox workflow", async () => {
  const response = await render("/docs/modern-forms-guide");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="combobox"/);
  assert.match(html, /frm\.cmbDepartment\.SelectedIndex = 1/);
  assert.match(html, /Private Sub btnSave_Click\(\)/);
  assert.match(html, /BeginLiveForm/);
});
