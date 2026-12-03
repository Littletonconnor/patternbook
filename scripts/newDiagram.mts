import { existsSync } from "node:fs";

import { diagramCount, diagramSketches, lessonNumber } from "./catalogSource.mts";
import {
  addImport,
  createFile,
  editFile,
  expect,
  finish,
  fromTemplate,
  insertBefore,
  pascalName,
  readArgs,
  run,
} from "./scaffold.mts";

const usage = 'npm run new:diagram -- lesson-slug Name sketch "Title"';
const index = "src/content/diagrams.ts";
const components = "src/mdx-components.tsx";

run(() => {
  const [slug = "", name = "", sketch = "", title = ""] = readArgs(usage, 4);
  const lesson = lessonNumber(slug);
  const mdx = `src/content/lessons/${slug}/index.mdx`;
  expect(existsSync(mdx), `Create the lesson first: npm run new:lesson -- ${slug}`);
  expect(pascalName.test(name), `${name} must be PascalCase, such as OffsetRace.`);
  const sketches = diagramSketches();
  expect(sketches.includes(sketch), `sketch must be one of: ${sketches.join(", ")}.`);
  const number = `${lesson ?? 0}.${diagramCount(slug) + 1}`;
  const file = `src/content/lessons/${slug}/${name}.tsx`;
  createFile(
    file,
    fromTemplate("lesson/Diagram.tsx", [
      ["Diagram title", title],
      ["0.0", number],
      ["NewDiagram", name],
    ]),
  );
  const entry = { number, sketch, title, lesson: slug };
  editFile(index, (text) => insertBefore(text, "\n];", `\n  ${JSON.stringify(entry)},`));
  editFile(components, (text) => {
    const imported = addImport(
      text,
      `import { ${name} } from "@/content/lessons/${slug}/${name}";`,
    );
    return insertBefore(imported, "\n} satisfies MDXComponents", `\n  ${name}: diagram(${name}),`);
  });
  editFile(mdx, (text) => `${text}\n<${name} />\n`);
  finish([file], [index, components, mdx]);
});
