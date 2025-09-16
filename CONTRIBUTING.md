# Contributing to NextJS GraphQL Boilerplate

Thank you for your interest in contributing to NextJS GraphQL Boilerplate! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Development Setup

1. Fork the repository
2. Clone your fork:

```bash
git clone https://github.com/your-username/nextjs-graphql-boilerplate.git
cd nextjs-graphql-boilerplate
```

3. Install dependencies:

```bash
npm install
```

4. Create a branch for your feature:

```bash
git checkout -b feature/your-feature-name
```

## 📝 Development Guidelines

### Code Style

We use ESLint and Prettier to maintain consistent code style:

- Run `npm run lint` to check for linting issues
- Run `npm run lint:fix` to automatically fix linting issues
- Run `npm run format` to format code with Prettier
- Run `npm run type-check` to check TypeScript types

### Commit Messages

We follow conventional commit format:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example:

```
feat: add user authentication module
fix: resolve data table sorting issue
docs: update README with new features
```

### Pre-commit Hooks

The project uses Husky and lint-staged to run checks before commits:

- ESLint with auto-fix
- Prettier formatting
- TypeScript type checking

These will run automatically when you commit.

## 🏗 Architecture Guidelines

### Module System

When adding new modules:

1. Create a new file in `src/configs/modules/`
2. Define the module configuration following the `ModuleConfig` interface
3. Register the module in `src/configs/index.ts`

Example module structure:

```typescript
export const newModuleConfig: ModuleConfig<NewEntity> = {
  name: 'New Module',
  apiEndpoints: {
    list: '/api/new-module',
    create: '/api/new-module',
    update: '/api/new-module/:id',
    delete: '/api/new-module/:id'
  },
  dataTable: {
    columns: [...],
    actions: [...]
  },
  form: {
    fields: [...],
    validation: newModuleSchema
  }
}
```

### Component Guidelines

- Use TypeScript for all components
- Follow the existing component structure in `src/components/`
- Use ShadCN/UI components when possible
- Ensure components are accessible (ARIA labels, keyboard navigation)
- Add proper TypeScript interfaces for props

### Styling Guidelines

- Use Tailwind CSS classes
- Follow the existing design system
- Ensure responsive design (mobile-first approach)
- Use CSS variables for theme colors when needed

## 🧪 Testing

Currently, the project doesn't have tests set up, but we welcome contributions to add:

- Unit tests for utilities and hooks
- Component tests for UI components
- Integration tests for module configurations

## 📚 Documentation

When contributing:

- Update README.md if adding new features
- Add JSDoc comments for new functions and components
- Update type definitions when needed
- Include examples in documentation

## 🐛 Bug Reports

When reporting bugs:

1. Check if the issue already exists
2. Provide a clear description
3. Include steps to reproduce
4. Add screenshots if applicable
5. Specify your environment (OS, Node version, etc.)

## 💡 Feature Requests

When requesting features:

1. Check if the feature already exists or is planned
2. Provide a clear use case
3. Explain the expected behavior
4. Consider the impact on existing functionality

## 🔄 Pull Request Process

1. Ensure your code follows the style guidelines
2. Update documentation as needed
3. Add or update tests if applicable
4. Ensure all checks pass (linting, type checking)
5. Provide a clear description of changes
6. Link to any related issues

### Pull Request Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Tests pass
- [ ] Manual testing completed

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

## 📞 Getting Help

If you need help:

- Check existing issues and discussions
- Create a new issue with the "question" label
- Join our community discussions

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to NextJS GraphQL Boilerplate! 🎉
