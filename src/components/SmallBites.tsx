import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { compiler } from "markdown-to-jsx";

const directory = path.join(process.cwd(), "content", "small-bites");
const dateFormat = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "medium",
  timeZone: "UTC",
});

async function readBite(filename: string) {
  const id = filename.slice(0, -3);
  const date = id.slice(0, 10);
  const day = new Date(date);
  if (Number.isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== date) {
    throw new Error(`Invalid date in ${filename}`);
  }

  const text = (await readFile(path.join(directory, filename), "utf8")).trim();
  if (!text) return null;

  return (
    <article className="bite" id={id} key={id}>
      <a className="bite-date" href={`#${id}`} rel="bookmark">
        <time dateTime={date}>{dateFormat.format(day)}</time>
      </a>
      <div className="bite-text">
        {compiler(text, {
          disableParsingRawHTML: true,
          forceBlock: true,
          wrapper: null,
          overrides: { h1: { component: "h3" }, h2: { component: "h4" } },
          // The filename is the permalink, even if two notes share a title.
          slugify: () => "",
        })}
      </div>
    </article>
  );
}

export default async function SmallBites() {
  const files = (await readdir(directory))
    .filter((file) => /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(file))
    .sort()
    .reverse();
  const bites = (await Promise.all(files.map(readBite))).filter(Boolean);
  if (!bites.length) return null;

  return (
    <section className="small-bites" aria-labelledby="small-bites">
      <h2 id="small-bites">Small bites</h2>
      <div>
        {bites.slice(0, 3)}
        {bites.length > 3 && (
          <details>
            <summary>Older bites ({bites.length - 3})</summary>
            {bites.slice(3)}
          </details>
        )}
      </div>
    </section>
  );
}
