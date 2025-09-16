# NextJS GraphQL Boilerplate

A modern, type-safe React boilerplate built with Next.js, TypeScript, GraphQL, and ShadCN/UI components. This project provides a robust foundation for building scalable web applications with a modular architecture and GraphQL integration.

## 🚀 Features

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **ShadCN/UI** - Beautiful, accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **GraphQL** - Type-safe API queries with code generation
- **Modular Architecture** - Configurable modules for rapid development
- **Development Tools** - ESLint, Prettier, Husky for code quality
- **Form Handling** - React Hook Form with Zod validation

## 📦 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN/UI
- **State Management**: React Context/Hooks
- **Forms**: React Hook Form + Zod
- **GraphQL**: GraphQL Code Generator
- **Development**: ESLint, Prettier, Husky, lint-staged

## 🛠 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd nextjs-graphql-boilerplate
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
├── components/             # Reusable UI components
│   ├── ui/                # ShadCN/UI components
│   ├── forms/             # Form components
│   └── data-table/        # Data table components
├── configs/               # Module configurations
│   ├── modules/           # Individual module configs
│   └── index.ts           # Config registration
├── lib/                   # Utility libraries
│   ├── config-manager.ts  # Module configuration manager
│   ├── utils.ts           # General utilities
│   └── validations.ts     # Zod schemas
├── types/                 # TypeScript type definitions
└── hooks/                 # Custom React hooks
```

## 🏗 Architecture

### Module System

The boilerplate uses a modular architecture where each feature is defined as a module with its own configuration:

```typescript
// Example module configuration
export const usersConfig: ModuleConfig<User> = {
  name: 'Users',
  apiEndpoints: {
    list: '/api/users',
    create: '/api/users',
    update: '/api/users/:id',
    delete: '/api/users/:id'
  },
  dataTable: {
    columns: [...],
    actions: [...]
  },
  form: {
    fields: [...],
    validation: userSchema
  }
}
```

### Data Table System

Built-in data table with:

- Sorting and filtering
- Pagination
- Custom column rendering
- Row actions
- Type-safe configuration

### Form System

Integrated form handling with:

- React Hook Form
- Zod validation
- Dynamic field generation
- Error handling

## 🧩 Available Modules

- **Users** - User management with CRUD operations
- **Posts** - Content management example

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking
- `npm run codegen` - Generate GraphQL types

## 🔧 Development Tools

### Code Quality

- **ESLint** - Code linting with TypeScript support
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **lint-staged** - Run linters on staged files

### Pre-commit Hooks

The project automatically runs the following on commit:

- ESLint with auto-fix
- Prettier formatting
- Type checking

## 🎨 Styling

### Tailwind CSS

The project uses Tailwind CSS for styling with a custom configuration that integrates with ShadCN/UI components.

### ShadCN/UI Components

Pre-built, accessible components including:

- Button, Input, Select
- Dialog, Sheet, Popover
- Table, Form, Card
- And many more...

## 📊 GraphQL Integration

The project includes GraphQL setup with:

- Code generation for type safety
- Automatic schema updates
- Query/mutation hooks

Run `npm run codegen` to generate types from your GraphQL schema.

## 🚀 Deployment

### Build

```bash
npm run build
```

### Environment Variables

Create a `.env.local` file with your environment-specific variables:

```env
NEXT_PUBLIC_API_URL=your_api_url
DATABASE_URL=your_database_url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Run tests and linting: `npm run lint && npm run type-check`
5. Commit your changes: `git commit -m 'Add new feature'`
6. Push to the branch: `git push origin feature/new-feature`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [ShadCN/UI](https://ui.shadcn.com/) - UI component library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
