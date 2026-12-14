import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { hostname } from "node:os";

// Vite answers 403 to a request whose Host header it does not recognise, which is
// what stops the dev server being reachable by this machine's name. The name is read
// at run time so no machine name is written into the repository, and DEV_ALLOWED_HOSTS
// adds further names (comma separated, e.g. the MagicDNS FQDN) without a config edit.
const localName = hostname();
const allowedHosts = [
  ...new Set([
    localName,
    localName.split(".")[0],
    ...(process.env.DEV_ALLOWED_HOSTS ?? "").split(","),
  ]),
]
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  server: { allowedHosts },
  preview: { allowedHosts },
});
