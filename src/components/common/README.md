# Common UI Components

This directory contains all reusable UI components for the blog website. All components are built with React, Tailwind CSS, and follow accessibility best practices.

## 📦 Components Overview

- **Button** - Flexible button with multiple variants and sizes
- **Card** - Container component with hover effects and shadows
- **Input** - Form input field with validation and icons
- **Textarea** - Multi-line text input with character count
- **Badge** - Small labels for tags, categories, and status
- **Avatar** - User avatar with fallback to initials
- **Loader** - Loading spinners with multiple variants
- **Modal** - Dialog component with focus trap
- **Container** - Responsive layout container
- **Pagination** - Navigation for paginated content

## 🚀 Usage

### Importing Components

```jsx
// Import individual components
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';

// Or import multiple components from index
import { Button, Card, Input, Badge } from '@/components/common';
```

## 📖 Component Documentation

### Button

A flexible button component with multiple variants and sizes.

**Props:**
- `variant`: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `disabled`: boolean (default: false)
- `loading`: boolean (default: false)
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- `fullWidth`: boolean (default: false)
- `type`: 'button' | 'submit' | 'reset' (default: 'button')

**Examples:**
```jsx
<Button variant="primary" size="md">
  Click Me
</Button>

<Button variant="accent" size="lg" loading>
  Loading...
</Button>

<Button variant="outline" leftIcon={<Icon />}>
  With Icon
</Button>
```

---

### Card

A versatile card container component with customizable styles.

**Props:**
- `hover`: boolean (default: false) - Enable hover effect
- `padding`: 'none' | 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `shadow`: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'soft' (default: 'md')
- `onClick`: function - Makes card clickable
- `as`: elementType (default: 'div')

**Examples:**
```jsx
<Card hover padding="lg" shadow="md">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

<Card onClick={handleClick} className="cursor-pointer">
  Clickable Card
</Card>
```

---

### Input

A flexible input field component with label, error state, and validation support.

**Props:**
- `label`: string
- `type`: string (default: 'text')
- `placeholder`: string
- `error`: string - Error message
- `helperText`: string
- `required`: boolean (default: false)
- `disabled`: boolean (default: false)
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- `name`: string
- `value`: string | number
- `onChange`: function

**Examples:**
```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  required
  error={errors.email}
  helperText="We'll never share your email"
/>

<Input
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search..."
/>
```

---

### Textarea

A textarea component with label, character count, and validation support.

**Props:**
- `label`: string
- `placeholder`: string
- `error`: string
- `helperText`: string
- `required`: boolean (default: false)
- `disabled`: boolean (default: false)
- `rows`: number (default: 4)
- `maxLength`: number
- `showCount`: boolean (default: false)
- `resize`: boolean | 'vertical' | 'horizontal' (default: true)
- `name`: string
- `value`: string
- `onChange`: function

**Examples:**
```jsx
<Textarea
  label="Description"
  placeholder="Enter description"
  required
  maxLength={500}
  showCount
/>

<Textarea
  label="Comments"
  rows={5}
  helperText="Share your thoughts"
  resize="vertical"
/>
```

---

### Badge

A small badge component for displaying categories, tags, and status indicators.

**Props:**
- `variant`: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'gray' | 'outline' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `rounded`: boolean (default: true)
- `icon`: ReactNode
- `removable`: boolean (default: false)
- `onRemove`: function
- `onClick`: function

**Examples:**
```jsx
<Badge variant="primary">Category</Badge>

<Badge variant="accent" size="sm" icon={<Icon />}>
  Featured
</Badge>

<Badge variant="gray" removable onRemove={handleRemove}>
  Tag Name
</Badge>
```

---

### Avatar

Displays a user avatar with image fallback to initials.

**Props:**
- `src`: string - Image URL
- `alt`: string
- `name`: string - Used to generate initials
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' (default: 'md')
- `shape`: 'circle' | 'square' (default: 'circle')
- `status`: 'online' | 'offline' | 'away' | 'busy' | null
- `onClick`: function

**Examples:**
```jsx
<Avatar
  src="/avatar.jpg"
  alt="John Doe"
  size="md"
  status="online"
/>

<Avatar
  name="Jane Smith"
  size="lg"
  shape="square"
/>
```

---

### Loader

A versatile loading spinner component with multiple variants.

**Props:**
- `variant`: 'spinner' | 'dots' | 'pulse' | 'bars' (default: 'spinner')
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `color`: 'primary' | 'accent' | 'white' | 'gray' (default: 'primary')
- `text`: string - Optional loading text
- `fullScreen`: boolean (default: false)

**Examples:**
```jsx
<Loader variant="spinner" size="md" color="primary" />

<Loader variant="dots" size="lg" text="Loading..." />

<Loader variant="spinner" fullScreen text="Please wait..." />
```

---

### Modal

A flexible modal dialog component with backdrop and focus trap.

**Props:**
- `isOpen`: boolean (required)
- `onClose`: function (required)
- `title`: string
- `footer`: ReactNode
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full' (default: 'md')
- `showCloseButton`: boolean (default: true)
- `closeOnBackdrop`: boolean (default: true)
- `closeOnEsc`: boolean (default: true)

**Examples:**
```jsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Confirm Action"
  footer={
    <>
      <Button onClick={handleClose}>Cancel</Button>
      <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
    </>
  }
>
  <p>Are you sure you want to proceed?</p>
</Modal>
```

---

### Container

A responsive container component for managing page width and spacing.

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' (default: 'xl')
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- `center`: boolean (default: true)
- `as`: elementType (default: 'div')

**Size Reference:**
- `sm`: 640px - Single column content
- `md`: 768px - Blog posts
- `lg`: 1024px - Most layouts
- `xl`: 1280px - Default (design system)
- `2xl`: 1536px - Extra wide
- `full`: No max width

**Examples:**
```jsx
<Container size="lg" padding="md">
  <h1>Page Content</h1>
</Container>

<Container size="full" padding="none">
  Full width content
</Container>
```

---

### Pagination

A pagination component for navigating through lists of content.

**Props:**
- `currentPage`: number (required, 1-indexed)
- `totalPages`: number (required)
- `onPageChange`: function (required)
- `maxVisible`: number (default: 7)
- `showPrevNext`: boolean (default: true)
- `showFirstLast`: boolean (default: true)
- `size`: 'sm' | 'md' | 'lg' (default: 'md')

**Examples:**
```jsx
<Pagination
  currentPage={3}
  totalPages={10}
  onPageChange={handlePageChange}
  showPrevNext
  showFirstLast
/>

<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  maxVisible={5}
  size="sm"
/>
```

## 🎨 Design System

All components follow the project's design system:

**Colors:**
- Primary: #570021 (Deep burgundy)
- Background: #f5f2f2 (Cream)
- Accent: #ff6666 (Coral)

**Typography:**
- Body: Inter, Helvetica Neue, sans-serif
- Headings: Plus Jakarta Sans, Inter, sans-serif

**Responsive Breakpoints:**
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

## ♿ Accessibility

All components include:
- Proper ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- Color contrast compliance (WCAG AA)

## 🧪 Best Practices

1. **Use the cn() utility** for class merging
2. **Forward refs** when needed (Input, Textarea already do)
3. **Include prop validation** with PropTypes
4. **Add loading states** for async operations
5. **Handle errors gracefully** with error states
6. **Test keyboard navigation** for interactive components
7. **Use semantic HTML** elements when possible

## 📝 Contributing

When adding new components:

1. Follow the existing component structure
2. Include comprehensive PropTypes
3. Add detailed JSDoc comments
4. Provide usage examples
5. Ensure accessibility compliance
6. Test responsive behavior
7. Update this README

## 🔗 Related Documentation

- [Design System](../../docs/architecture/design-system.md)
- [Component Library](../../docs/components/component-library.md)
- [Development Workflow](../../docs/guides/development-workflow.md)

---

**Last Updated:** 2025-01-17
**Components:** 10 components ready for production use
