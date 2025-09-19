# Publishing to NPM

## Prerequisites

1. Create an account on [npmjs.com](https://www.npmjs.com)
2. Login to npm from your terminal: `npm login`

## Before Publishing

1. **Update package name**: Change the name in `package.json` to something unique (e.g., `@yourusername/custom-date-picker`)

2. **Update version**: Use semantic versioning (e.g., `1.0.0`)

3. **Update author information**: Replace "Your Name" with your actual name and email

4. **Update repository URLs**: Replace the GitHub URLs with your actual repository

5. **Test locally**: 
   ```bash
   npm pack
   ```
   This creates a `.tgz` file you can test in another project

## Publishing Steps

1. **Build the package**:
   ```bash
   npm run build
   ```

2. **Publish to npm**:
   ```bash
   npm publish
   ```

   For scoped packages (if you used `@yourusername/`):
   ```bash
   npm publish --access public
   ```

## Using in Your Projects

After publishing, you can install it in any React/Next.js project:

```bash
npm install your-package-name
```

Then use it as shown in the README.md file.

## Updating the Package

1. Make your changes
2. Update the version in `package.json` (use `npm version patch/minor/major`)
3. Run `npm run build`
4. Run `npm publish`

## Troubleshooting

- If you get permission errors, make sure you're logged in with `npm login`
- If the package name is taken, try a different name or use a scoped package
- Make sure all peer dependencies are properly listed
