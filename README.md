# Oxford Blue Showcase

Dr. Rey-Sheng Her's Academic Website - A modern, multilingual academic showcase built with React, TypeScript, and Supabase.

## 🌟 Features

- **Multilingual Support**: Full Chinese (Traditional) and English language support
- **Academic Publications**: Dynamic publication management and display
- **Event Management**: Academic events, lectures, and conference management
- **Contact System**: Integrated contact forms with database storage
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Database Integration**: Powered by Supabase for real-time data management
- **Responsive Design**: Optimized for all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account (optional for local development)

### Installation

```bash
# Clone the repository
git clone https://github.com/KaelLim/oxford-blue-showcase.git

# Navigate to project directory
cd oxford-blue-showcase

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Database Setup

1. Create a Supabase project or use the existing one
2. Run the SQL scripts in the Supabase SQL Editor:
   - Execute `supabase-schema.sql` for the base schema
   - Execute `supabase-events-schema.sql` for events functionality
3. Update `.env` with your Supabase credentials

See `database-setup.md` for detailed setup instructions.

## 🛠️ Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

## 🏗️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **State Management**: React Query
- **Internationalization**: i18next
- **Form Handling**: React Hook Form + Zod
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Hero.tsx        # Landing page hero section
│   ├── Contact.tsx     # Contact form component
│   └── ...
├── pages/              # Page components
├── utils/              # Utility functions
│   ├── supabase.ts     # Supabase client configuration
│   └── csvTranslationLoader.ts
├── i18n/               # Internationalization setup
└── assets/             # Static assets
```

## 🌐 Internationalization

The application supports:
- **Chinese (Traditional)**: Default language
- **English**: Secondary language

Translations are managed through CSV files in `public/locales/translations.csv` for easy editing.

## 🔒 Environment Variables

Create a `.env` file with:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📊 Database Schema

The application uses the following main tables:
- `publications` - Academic publications and books
- `events` - Academic events and lectures  
- `event_registrations` - Event registration data
- `contacts` - Contact form submissions
- `analytics` - Website usage analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍🎓 About Dr. Rey-Sheng Her

Associate Professor specializing in religious sociology, altruism, and Buddhist economics. Author of multiple academic publications on altruistic economics and Tzu Chi humanistic philosophy.
