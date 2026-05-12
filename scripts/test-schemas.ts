import { reviewFrontmatterSchema, blogPostFrontmatterSchema } from "../src/lib/schemas";
import { ZodError } from "zod";

// Test 1: bad review — empty slug, title too long, description too short, rating out of range, bad date, no faqs
try {
  reviewFrontmatterSchema.parse({
    type: "review",
    tool_slug: "",
    profession_slug: "therapists",
    title: "This title is way too long and will exceed sixty characters",
    description: "too short",
    slug: "test",
    rating: 6,
    verdict_short: "ok",
    published_at: "not-a-date",
    last_data_updated_at: "2026-05-12",
    reviewed_by: "Test",
    faqs: [],
  });
  console.error("TEST 1 FAILED — should have thrown");
  process.exit(1);
} catch (e) {
  if (e instanceof ZodError) {
    console.log("TEST 1 PASSED — bad review threw ZodError with errors:");
    e.issues.forEach((err) => console.log(`  [${err.path.join(".")}] ${err.message}`));
  } else {
    throw e;
  }
}

// Test 2: bad blog post — empty title, missing required fields
try {
  blogPostFrontmatterSchema.parse({ type: "blog", title: "" });
  console.error("TEST 2 FAILED — should have thrown");
  process.exit(1);
} catch (e) {
  if (e instanceof ZodError) {
    console.log("\nTEST 2 PASSED — bad blog threw ZodError with errors:");
    e.issues.forEach((err) => console.log(`  [${err.path.join(".")}] ${err.message}`));
  } else {
    throw e;
  }
}

// Test 3: valid review parses without throwing
const valid = reviewFrontmatterSchema.parse({
  type: "review",
  tool_slug: "heidi-health",
  profession_slug: "therapists",
  title: "Heidi Health Review 2026",
  description:
    "We tested Heidi Health for 30 days with real therapy sessions. Here is the honest verdict on accuracy, pricing, HIPAA compliance, and alternatives.",
  slug: "heidi-health-review",
  rating: 4.2,
  verdict_short: "Best for solo therapists.",
  published_at: "2026-05-12",
  last_data_updated_at: "2026-05-12",
  reviewed_by: "Test Author",
  faqs: [
    { question: "Q1", answer: "A1" },
    { question: "Q2", answer: "A2" },
    { question: "Q3", answer: "A3" },
    { question: "Q4", answer: "A4" },
    { question: "Q5", answer: "A5" },
  ],
});
console.log(`\nTEST 3 PASSED — valid review parsed OK, slug: "${valid.slug}", rating: ${valid.rating}`);
