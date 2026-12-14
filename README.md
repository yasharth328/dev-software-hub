# Dev Software Hub

A comprehensive, community-driven directory of software development tools. Discover, compare, and download the best tools for frontend, backend, database, and middleware development — all in one place.

## Features

- **Categorized Tools**: Organized by Frontend (FE), Backend (BE), Database (DB), and Middleware
- **Version Management**: Latest version + previous 2 versions with download links
- **Fast Search**: Real-time search and filtering across all categories
- **Dark/Light Mode**: Developer-friendly theme switching
- **Community Contributions**: Submit new software or report broken links via GitHub
- **Responsive Design**: Works beautifully on desktop and mobile

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Backend**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (for backend)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yasharth328/dev-software-hub.git
cd dev-software-hub
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your Supabase credentials in `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

5. Run the database schema in your Supabase SQL Editor (see `database/schema.sql`)

6. Start the development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, MainLayout
│   ├── software/        # SoftwareCard, SoftwareGrid, CategorySection
│   └── ui/              # Button, Input, Select, Card, Modal, Dropdown, Badge
├── context/             # ThemeContext
├── lib/                 # Supabase client, API functions
├── pages/               # HomePage, SoftwareDetailPage, ContributePage, AboutPage
├── types/               # TypeScript types
└── utils/               # Helpers (cn, formatting, etc.)
```

## Database Schema

The project uses Supabase with the following main tables:

- `software` - Software tools with metadata
- `software_versions` - Version history with download links
- `contributions` - Community submissions

See `database/schema.sql` for the complete schema with indexes, RLS policies, and sample data.

## Contributing

We welcome contributions! Here's how you can help:

1. **Suggest New Software**: Use the "Contribute" page or [open an issue](https://github.com/yasharth328/dev-software-hub/issues/new?template=new-software.yml)
2. **Report Broken Links**: [Report here](https://github.com/yasharth328/dev-software-hub/issues/new?template=broken-link.yml)
3. **Code Contributions**: Fork the repo, make changes, and submit a PR

### Development Guidelines

- Follow the existing code style (ESLint + Prettier)
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Netlify

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

## License

MIT License - see [LICENSE](LICENSE) for details.

## Acknowledgments

- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Supabase](https://supabase.com/) for the backend platform
- All the amazing open-source tools listed in this directory

---

Built with ❤️ by [Yasharth](https://github.com/yasharth328) and contributors.