// Grava o HTML pronto em dist/index.html: buscadores e prévias de link leem o conteúdo sem JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Marcador <!--app--> não encontrado em dist/index.html");
await writeFile(file, html.replace("<!--app-->", () => render()));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true });
