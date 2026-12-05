# Contributing to WebPath

Thank you for your interest in contributing to WebPath!
This project is built by the community, for the community, and any contribution counts.

Never contributed to open source before? You're exactly who this is for. Most tasks are writing and improving learning topics, so you don't need to be an expert.

## Find a Task

**👉 Start here: [Kanban board](https://github.com/orgs/SJA-Pathway/projects/1)**

1. Browse issues labelled [`good first issue`](https://github.com/SJA-Pathway/WebPath/labels/good%20first%20issue), or check the [project board](https://github.com/orgs/SJA-Pathway/projects/1/views/1) and [TASKS.md](./TASKS.md).
2. Comment on the issue to claim it so nobody else picks it up.
3. Stuck or not sure where to start? Ask in our [Discord](https://discord.gg/N2hvaYvQDS). Follow the [WhatsApp channel](https://whatsapp.com/channel/0029Vb6wksoL7UVaeAyIRA1N) for new tasks.

## Ways to Contribute

- Add curated resources to existing topics
- Fix typos or improve explanations
- Improve UI/UX
- Translate content
- Add code examples

<div align="center">

**Author your own topics:** [Topic Authoring Guide](/CONTENT_AUTHORING.md)

</div>

## Guidelines

- Keep explanations clear and beginner-friendly
- Include working code examples
- Link to official documentation as primary resources
- Use correct `level`: beginner, intermediate, or advanced
- When coding keep components reuseable
- Avoid breaking changes
- Test locally before submitting a PR
- Use proper branch naming and commit message conventions:
  - Use `example/description...` for branch naming (e.g. `feature/landing-page-redesign`)
  - Use `example: description` for commit messages (e.g. `docs: add authoring guide`)

## Getting Started

1. **Fork** this repository.
2. **Clone** your fork:

```bash
git clone https://github.com/YOUR_USERNAME/WebPath.git
cd WebPath
```

3. Install dependencies (Node.js 22+):

```bash
npm install
```

4. Run locally:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

1. Create a new branch:

```bash
git checkout -b feature/your-feature
```

2. Make your changes

3. Commit with a clear message:

```bash
git commit -m "feat: add feature"
```

4. Push your branch:
```bash
git push origin feature/your-feature
```

5. Before you open the PR, check it builds:

```bash
npm run lint
npm run build
```

6. Open a Pull Request **against the `dev` branch** (not `main`) and fill in the PR template.

## Reporting Issues

If you find a bug or problem:

- Check if it exists in issues
- Provide clear description of the issue
- Include reproduction steps
- Add relevant screenshots

## Deployment

- The site runs on **Cloudflare Workers**. `dev` deploys to [dev.webpath.sjapathway.com](https://dev.webpath.sjapathway.com) and `main` deploys to [webpath.sjapathway.com](https://webpath.sjapathway.com).
- Maintainers merge `dev` into `main` for releases. Contributors only need to target `dev`.

---

Thanks for contributing!
Every little thing helps make WebPath better for everyone!
