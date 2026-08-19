

# Employee Management System

A modern employee management system built with Next.js 14, featuring role-based access control, attendance tracking, leave management, and payroll processing.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- MongoDB
- Tailwind CSS
- Shadcn UI

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local instance or MongoDB Atlas account)

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/ChyYasir/EmployeeMS.git
cd EmployeeMS
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:

```bash
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_SECRET=your_nextauth_secret
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

The project follows a feature-based folder structure for better organization and scalability:

```
src/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Dashboard routes
│   └── api/               # API routes
├── components/            # Shared components
│   ├── ui/               # UI components
│   └── dashboard/        # Dashboard-specific components
├── features/             # Feature modules
│   ├── auth/            # Authentication feature
│   │   ├── components/  # Feature-specific components
│   │   ├── server/     # Server-side code
│   │   └── services/   # Feature services
│   └── [feature-name]/  # Other features follow same structure
├── lib/                 # Shared utilities
├── types/              # TypeScript types
└── middleware/         # Middleware functions
```

## Feature Development Guide

1. Creating a New Feature:
   - Create a new directory under `src/features/`
   - Follow this structure:

```
features/[feature-name]/
├── components/          # React components
├── server/             # Server-side code
│   ├── actions/        # Server actions
│   └── db/            # Database models
└── types/            # Feature-specific types
```

2. Component Development:
   - Place shared UI components in `src/components/ui/`
   - Feature-specific components go in `features/[feature-name]/components/`
   - Use the shadcn/ui CLI to generate new components:

```bash
npx shadcn@latest add [component-name]
```

3. API Development:

   - Create route handlers in `src/app/api/`
   - Use server actions in `features/[feature-name]/server/actions/`
   - Follow the API response format using `ApiResponse` class

4. Database Models:

   - Place models in `features/[feature-name]/server/db/models/`
   - Use mongoose schemas with TypeScript interfaces

5. Authentication:

   - Protected routes are handled by middleware
   - Use JWT for authentication
   - Store tokens in both cookies and localStorage for security

6. Styling:
   - Use Tailwind CSS for styling
   - Follow the design system defined in `tailwind.config.ts`
   - Use CSS variables for theming

## Best Practices

1. Type Safety:

   - Use TypeScript interfaces and types
   - Define types in feature-specific `types` directory
   - Use shared types from `src/types/`

2. Code Organization:

   - Keep features isolated and self-contained
   - Share common utilities through `src/lib/`
   - Use barrel exports (index.ts) for cleaner imports

3. Error Handling:

   - Use the `ApiError` class for consistent error responses
   - Implement proper error boundaries
   - Use the toast system for user notifications

4. State Management:
   - Use React hooks for local state
   - Implement context where needed
   - Keep state close to where it's used

## Contributing

1. Create a new branch for your feature
2. Follow the feature development guide
3. Submit a pull request with a clear description

## License

This project is licensed under the MIT License - see the LICENSE file for details

## Git Collaboration Guide

### Initial Setup

1. Clone the repository:

```bash
git clone https://github.com/ChyYasir/EmployeeMS.git
cd EmployeeMS
```

2. Switch to the dev branch:

```bash
git checkout dev
```

### Branch Structure

```
main (production)
└── dev (development)
    ├── feature/auth
    ├── feature/dashboard
    ├── feature/employees
    └── bugfix/issue-123
```

### Development Workflow

1. **Create a New Feature Branch**

   ```bash
   # Update dev branch
   git checkout dev
   git pull origin dev

   # Create and switch to new feature branch
   git checkout -b feature/your-feature-name
   ```

2. **Work on Your Feature**

   ```bash
   # Make changes to files

   # Stage changes
   git add .

   # Commit changes with meaningful message
   git commit -m "feat: add employee registration form"
   ```

3. **Keep Your Branch Updated**

   ```bash
   # Switch to dev
   git checkout dev
   git pull origin dev

   # Switch back to your feature branch
   git checkout feature/your-feature-name
   git merge dev
   ```

4. **Push Your Changes**

   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**
   - Go to GitHub repository
   - Click "New Pull Request"
   - Base: `dev` ← Compare: `feature/your-feature-name`
   - Add description and request review

### Branch Naming Convention

- Features: `feature/feature-name`
- Bugs: `bugfix/issue-description`
- Hotfix: `hotfix/critical-issue`

### Commit Message Format

```
type: subject

[optional body]

[optional footer]
```

Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:

```bash
git commit -m "feat: add employee registration form"
git commit -m "fix: resolve login validation issue"
git commit -m "docs: update README with API documentation"
```
