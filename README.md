# beyondbacklog.de

Newsletter and blog of Alexej Antropov. Static [Astro 7](https://docs.astro.build) + Tailwind 4 site, served on Replit by `server.mjs` (Express for the built pages, the Node adapter for redirects, the 404 and the newsletter API); newsletter via Resend.

```sh
npm install
npm run dev        # http://localhost:4321
npm run ci         # check, lint, test, build, check:dist
npm start          # serve the build like Replit does
```

See `CLAUDE.md` for the commands, rules and structure.
