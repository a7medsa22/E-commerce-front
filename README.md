# 🛒 E-Commerce Frontend Platform

A modern, responsive e-commerce frontend application built with Next.js 15, React 19, and TypeScript. This project features a comprehensive online shopping experience with advanced UI components, authentication, product management, and a beautiful user interface inspired by modern e-commerce platforms.

## ✨ Features

### 🎯 Core E-Commerce Features
- **Product Catalog**: Browse products with advanced filtering and search
- **Product Details**: Rich product pages with galleries, reviews, and ratings
- **Shopping Cart**: Full cart functionality with item management
- **User Authentication**: Secure login/signup system
- **Order Management**: Track and manage orders
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### 🎨 UI/UX Features
- **Modern Design**: Clean, professional interface inspired by leading e-commerce sites
- **Dark/Light Theme**: Theme switching with system preference detection
- **Responsive Layout**: Optimized for all device sizes
- **Interactive Components**: Hover effects, animations, and smooth transitions
- **Accessibility**: ARIA labels and keyboard navigation support

### 🚀 Technical Features
- **Next.js 15**: Latest React framework with App Router
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Radix UI**: Accessible, unstyled UI components
- **Custom Hooks**: Reusable logic for products, authentication, and more
- **State Management**: React Context for global state

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15.2.4** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript 5** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Tailwind CSS Animate** - Animation utilities

### Form Handling & Validation
- **React Hook Form** - Performant forms with minimal re-renders
- **Zod** - TypeScript-first schema validation
- **Hookform Resolvers** - Integration between React Hook Form and Zod

### Data Fetching & State
- **Axios** - HTTP client for API requests
- **Custom Hooks** - useProducts, useAuth, useToast
- **React Context** - Global state management

### Additional Libraries
- **Date-fns** - Date utility library
- **Embla Carousel** - Touch-friendly carousel
- **Recharts** - Composable charting library
- **Sonner** - Toast notifications
- **Next Themes** - Theme switching support

## 📁 Project Structure

```
e-commerce-front/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard
│   ├── auth/              # Authentication pages
│   ├── cart/              # Shopping cart
│   ├── dashboard/         # User dashboard
│   ├── orders/            # Order management
│   ├── products/          # Product catalog
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/             # Reusable components
│   ├── ui/                # Base UI components
│   ├── ProductCard.tsx    # Product display component
│   ├── ProductGrid.tsx    # Product grid layout
│   ├── ProductFilters.tsx # Product filtering
│   ├── ProductPagination.tsx # Pagination component
│   ├── amazon-header.tsx  # Main navigation header
│   ├── app-sidebar.tsx    # Application sidebar
│   └── auth-provider.tsx  # Authentication context
├── hooks/                  # Custom React hooks
│   ├── useProducts.ts     # Product data management
│   ├── useAuth.ts         # Authentication logic
│   ├── useToast.ts        # Toast notifications
│   └── use-mobile.tsx     # Mobile detection
├── context/                # React Context providers
├── lib/                    # Utility functions
├── services/               # API service functions
├── styles/                 # Additional styling
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/e-commerce-front.git
   cd e-commerce-front
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start

# Lint the code
npm run lint
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=your_api_url_here
NEXT_PUBLIC_API_KEY=your_api_key_here

# Authentication
NEXTAUTH_SECRET=your_secret_here
NEXTAUTH_URL=http://localhost:3000

# Database (if applicable)
DATABASE_URL=your_database_url_here
```

### Tailwind CSS Configuration
The project uses a custom Tailwind configuration with:
- Custom color palette
- Responsive breakpoints
- Animation utilities
- Component variants

## 📱 Key Components

### Product Management
- **ProductCard**: Displays product information with pricing, ratings, and images
- **ProductGrid**: Responsive grid layout for product listings
- **ProductFilters**: Advanced filtering by category, price, rating, etc.
- **ProductPagination**: Smart pagination with page navigation

### Navigation & Layout
- **AmazonHeader**: Main navigation with search, cart, and user menu
- **AppSidebar**: Collapsible sidebar for additional navigation
- **ThemeProvider**: Dark/light theme switching

### User Experience
- **LoadingSpinner**: Loading states for better UX
- **ErrorMessage**: User-friendly error handling
- **ReviewList**: Product reviews and ratings
- **StarRating**: Interactive star rating component

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for main actions
- **Secondary**: Gray tones for secondary elements
- **Accent**: Highlight colors for special features
- **Background**: Clean white and subtle gray backgrounds

### Typography
- **Headings**: Clear hierarchy with consistent sizing
- **Body Text**: Readable fonts optimized for screens
- **Interactive Elements**: Distinct styling for buttons and links

### Spacing & Layout
- **Grid System**: Responsive grid layouts
- **Spacing Scale**: Consistent spacing using Tailwind's scale
- **Component Spacing**: Proper margins and padding for readability

## 🔒 Security Features

- **Authentication**: Secure user login and registration
- **Protected Routes**: Admin and user-specific access control
- **Input Validation**: Zod schema validation for all forms
- **CSRF Protection**: Built-in Next.js security features

## 📊 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Strategic caching for better performance

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📦 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Build command: `npm run build`
- **AWS Amplify**: Build settings for Next.js
- **Docker**: Use the provided Dockerfile

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commit messages
- Ensure responsive design for all components
- Add proper error handling
- Include accessibility features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS approach
- **Radix UI** for accessible component primitives
- **Vercel** for hosting and deployment tools

## 📞 Support

If you have any questions or need help:

- **Issues**: [GitHub Issues](https://github.com/yourusername/e-commerce-front/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/e-commerce-front/discussions)
- **Email**: your.email@example.com

---

**Built with ❤️ using Next.js, React, and TypeScript**

*Last updated: December 2024*
