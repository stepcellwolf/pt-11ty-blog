// Builds the `cyberpath` data object used by the Cybersecurity Path pages.
//
// You edit content in cyberpathContent.json. build() in _includes/cyberpath/build-data.mjs:
//   1. validates it and stops the build with a clear list of problems if anything is wrong;
//   2. calculates every derived value (counts, framework tags, the Coalition column),
//      so no number on the page is ever typed by hand.
import { readFileSync } from "node:fs";
import { build } from "../_includes/cyberpath/build-data.mjs";

const content = JSON.parse(
  readFileSync(new URL("./cyberpathContent.json", import.meta.url), "utf8")
);

export default build(content);
