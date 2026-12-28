import { pathToFileURL } from "node:url";
const { default: extension } = await import(pathToFileURL(process.argv[2]));
let command;
extension({
  on() {},
  registerTool() {},
  registerCommand(name, spec) {
    if (name === "kujo") command = spec;
  },
  getActiveTools() {
    return [];
  },
  setActiveTools() {},
});
await command.handler("demo", {
  cwd: process.cwd(),
  isProjectTrusted: () => true,
  ui: {
    notify(msg) {
      console.log(msg);
    },
  },
});
