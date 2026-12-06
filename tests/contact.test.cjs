const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

// Exercise real TypeScript validation and route code without sending email.
function load(file, mocks = {}) {
  const filename = path.resolve(__dirname, "..", file);
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  const localRequire = (name) => {
    if (Object.hasOwn(mocks, name)) return mocks[name];
    if (name === "server-only") return {};
    if (name.startsWith("@/")) return load("src/" + name.slice(2) + ".ts", mocks);
    if (name.startsWith("."))
      return load(
        path.relative(path.resolve(__dirname, ".."), path.resolve(path.dirname(filename), name + ".ts")),
        mocks,
      );
    return require(name);
  };
  vm.runInThisContext("(function(require,module,exports){" + source + "\n})", { filename })(
    localRequire,
    mod,
    mod.exports,
  );
  return mod.exports;
}
const { contactSchema, serviceOptions } = load("src/lib/contact-schema.ts");
const valid = () => ({
  name: "Test Person",
  email: "test@example.com",
  company: "Example Insurer",
  phone: "+27 (11) 123-4567",
  service: serviceOptions[0],
  budget: "",
  message: "We would like to discuss document follow-up delays.",
  consent: true,
  website: "",
  startedAt: Date.now() - 10000,
});
function fixture({ configured = true, failure = false, limited = false } = {}) {
  const sent = [];
  const mail = load("src/lib/mail.ts");
  const route = load("src/app/api/contact/route.ts", {
    "@/lib/mail": {
      ...mail,
      sendMail: async (message) => {
        if (!configured) throw new mail.MailNotConfiguredError("Test configuration absent");
        if (failure) throw new Error("Test delivery failure");
        sent.push(message);
      },
    },
    "@/lib/rate-limit": { rateLimit: () => ({ ok: !limited, retryAfter: 60 }) },
  });
  return {
    sent,
    post: (body, origin = "https://blackroid.com") =>
      route.POST(
        new Request("https://blackroid.com/api/contact", {
          method: "POST",
          headers: { host: "blackroid.com", origin },
          body: JSON.stringify(body),
        }),
      ),
  };
}
test("discovery enquiry accepts a real phone and needs no budget", () => {
  assert.equal(contactSchema.safeParse(valid()).success, true);
  assert.equal(contactSchema.safeParse({ ...valid(), phone: "" }).success, true);
  assert.equal(contactSchema.safeParse({ ...valid(), phone: "letters" }).success, false);
});
test("consent and a recognised proposed workload are required", () => {
  assert.equal(contactSchema.safeParse({ ...valid(), consent: false }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid(), service: "Software development" }).success, false);
});
test("valid enquiry delivers discovery copy and escapes user HTML", async () => {
  const f = fixture();
  const response = await f.post({ ...valid(), company: "<script>test</script>" });
  assert.equal(response.status, 200);
  assert.equal(f.sent.length, 1);
  assert.match(f.sent[0].subject, /Discovery enquiry/);
  assert.match(f.sent[0].html, /&lt;script&gt;/);
  assert.doesNotMatch(f.sent[0].html, /<script>/);
});
test("invalid input returns field errors without email", async () => {
  const f = fixture();
  const response = await f.post({ ...valid(), email: "invalid" });
  assert.equal(response.status, 422);
  assert.ok((await response.json()).fieldErrors.email);
  assert.equal(f.sent.length, 0);
});
test("cross-origin and rate-limited requests do not deliver", async () => {
  const f = fixture();
  assert.equal((await f.post(valid(), "https://other.example")).status, 403);
  assert.equal(f.sent.length, 0);
  const limited = fixture({ limited: true });
  const response = await limited.post(valid());
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "60");
  assert.equal(limited.sent.length, 0);
});
test("honeypot and implausibly fast submissions are discarded", async () => {
  const f = fixture();
  assert.equal((await f.post({ ...valid(), website: "spam" })).status, 200);
  assert.equal((await f.post({ ...valid(), startedAt: Date.now() })).status, 200);
  assert.equal(f.sent.length, 0);
});
test("missing mail configuration and provider failure never report successful delivery", async () => {
  const missing = fixture({ configured: false });
  assert.equal((await missing.post(valid())).status, 503);
  const failed = fixture({ failure: true });
  assert.equal((await failed.post(valid())).status, 502);
});
