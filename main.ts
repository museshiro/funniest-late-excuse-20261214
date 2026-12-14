// The Funniest One-Line Late Excuse
// Writes the entry line to /output/entry.txt.

const line =
  "Sorry I'm late — my neighbour's cat sat on my car, and moving her felt like evicting a tenant who'd already paid in purrs.";

try {
  try {
    Deno.mkdirSync("/output", { recursive: true });
  } catch {
    // The output directory may already exist; continue to the write.
  }
  Deno.writeTextFileSync("/output/entry.txt", line + "\n");
} catch {
  try {
    Deno.writeTextFileSync("entry.txt", line + "\n");
  } catch {
    console.log(line);
  }
}
