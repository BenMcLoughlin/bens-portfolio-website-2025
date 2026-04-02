# Coding Style Guide

## Theme Usage

Our project uses a shared theme defined in `src/styles/theme.ts`. This theme provides a consistent color palette and styling across the entire application. Here are the guidelines for using the theme:

### 1. Importing the Theme

Always import the theme from the shared location:

```typescript
import { theme } from '@/styles/theme';
```

### 2. Using Theme Colors

When applying colors in your components, always use the theme colors instead of hardcoding color values. This ensures consistency and makes it easier to update the color scheme globally.

```typescript
// Correct
color: ${theme.colors.primary};

// Incorrect
color: #007bff;
```

### 3. Accessing Theme Properties

The theme object provides various properties that can be used in your styled components:

- `theme.colors`: Color palette
- `theme.fonts`: Font families
- `theme.fontSizes`: Font size scale
- `theme.space`: Spacing scale
- `theme.breakpoints`: Responsive breakpoints

Example usage:

```typescript
const StyledComponent = styled.div`
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.md};
  margin: ${({ theme }) => theme.space[3]};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes.lg};
  }
`;
```

### 4. Custom Properties

If you need to add custom properties to the theme, extend the theme type and add the properties to the theme object in `src/styles/theme.ts`.

### 5. Responsive Design

Use the theme's breakpoints for consistent responsive behavior across the application:

```typescript
const ResponsiveComponent = styled.div`
  width: 100%;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: 50%;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    width: 33.33%;
  }
`;
```

By following these guidelines, we ensure a consistent look and feel throughout the application while making it easier to maintain and update the design system.
