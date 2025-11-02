# 📦 Installation Guide

Complete installation instructions for EduAI.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher (comes with Node.js)
- **Git**: For cloning the repository (optional)

### Check Your Versions

```bash
node --version   # Should be v18.0.0 or higher
npm --version    # Should be 9.0.0 or higher
```

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd edu-ai
```

### Step 2: Install Dependencies

This will install all required packages including React, Next.js, Tailwind CSS, and educational features.

```bash
npm install
```

**Expected output:**
```
added 488 packages, and audited 488 packages in Xs
found 0 vulnerabilities
```

### Step 3: Verify Installation

Check that all dependencies are installed correctly:

```bash
npm list --depth=0
```

You should see key packages like:
- `next@16.0.1`
- `react@19.2.0`
- `react-dom@19.2.0`
- `typescript@^5`
- `tailwindcss@^4`
- `react-markdown`
- `rehype-highlight`
- `rehype-katex`

### Step 4: Run Development Server

Start the application in development mode:

```bash
npm run dev
```

**Expected output:**
```
> edu-ai@0.1.0 dev
> next dev

  ▲ Next.js 16.0.1
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

✓ Starting...
✓ Ready in Xms
```

### Step 5: Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

You should see the EduAI welcome screen with:
- 🎓 Welcome message
- Example questions to try
- Beautiful, responsive interface

## Optional: OpenAI API Setup

To enable full AI capabilities with OpenAI's GPT models:

### Step 1: Get API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Click "Create new secret key"
5. Copy the key (starts with `sk-`)

### Step 2: Create Environment File

```bash
cp .env.example .env.local
```

### Step 3: Add Your API Key

Edit `.env.local` and add your key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important:** Never commit `.env.local` to version control!

### Step 4: Restart Server

Stop the current server (Ctrl+C or Cmd+C) and restart:

```bash
npm run dev
```

## Verification Checklist

After installation, verify everything works:

- [ ] Development server starts without errors
- [ ] Application opens in browser at localhost:3000
- [ ] Welcome screen displays correctly
- [ ] Can click example questions
- [ ] Can type and send messages
- [ ] Messages appear in chat interface
- [ ] Sidebar opens and closes (mobile)
- [ ] New conversation button works
- [ ] Dark mode adapts to system theme

## Production Build

To create an optimized production build:

```bash
npm run build
```

**Expected output:**
```
✓ Compiled successfully
✓ Generating static pages
✓ Finalizing page optimization

Route (app)
┌ ○ /
├ ○ /_not-found
└ ƒ /api/chat
```

Then start the production server:

```bash
npm start
```

## Troubleshooting

### Issue: Port 3000 Already in Use

**Solution:** Use a different port

```bash
npm run dev -- -p 3001
```

Then open http://localhost:3001

### Issue: Module Not Found Errors

**Solution:** Clear cache and reinstall

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build Fails

**Solution:** Clear Next.js cache

```bash
rm -rf .next
npm run build
```

### Issue: TypeScript Errors

**Solution:** Ensure TypeScript is installed

```bash
npm install --save-dev typescript @types/node @types/react @types/react-dom
```

### Issue: Tailwind Styles Not Loading

**Solution:** Verify Tailwind configuration

```bash
# Check if these files exist:
ls -la tailwind.config.ts postcss.config.mjs
```

### Issue: API Key Not Working

**Checklist:**
- [ ] API key is correct (starts with `sk-`)
- [ ] `.env.local` file is in project root
- [ ] No extra spaces in the key
- [ ] Server was restarted after adding key
- [ ] OpenAI account has available credits

### Issue: Dark Mode Not Working

**Solution:** Check system preferences

The app uses system theme detection. Change your OS theme to test:
- **macOS:** System Preferences → General → Appearance
- **Windows:** Settings → Personalization → Colors
- **Linux:** Depends on desktop environment

## Package Scripts

Available npm scripts:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint code quality checks |

## System Requirements

### Minimum Requirements
- **CPU:** 2 cores
- **RAM:** 4 GB
- **Disk:** 500 MB free space
- **OS:** Windows 10+, macOS 10.15+, Linux (any modern distro)

### Recommended Requirements
- **CPU:** 4+ cores
- **RAM:** 8+ GB
- **Disk:** 1+ GB free space
- **Browser:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Browser Compatibility

EduAI works on all modern browsers:

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Opera | 76+ |

## Network Requirements

- **Internet connection** required for:
  - Initial package installation
  - OpenAI API calls (if configured)
  - Loading Google Fonts

- **Works offline** for:
  - Local development
  - Built-in educational responses
  - All UI features

## File Permissions

Ensure you have write permissions for:
- Project directory (for node_modules)
- `.next` directory (build cache)
- `.env.local` file (if using API key)

## Next Steps

After successful installation:

1. ✅ Read the [README.md](./README.md) for full documentation
2. ✅ Check [QUICKSTART.md](./QUICKSTART.md) for usage tips
3. ✅ Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for technical details
4. ✅ Start asking questions and learning!

## Getting Help

If you encounter issues:

1. Check this troubleshooting guide
2. Review error messages carefully
3. Search for similar issues online
4. Check Next.js documentation
5. Verify all prerequisites are met

## Success!

If you see the EduAI welcome screen and can send messages, congratulations! 🎉

You're ready to start learning with your AI assistant.

---

**Installation Status**: ✅ Complete
**Ready to Use**: Yes
**Next Step**: Start asking questions!
