# Deployment Guide for Vercel

## Option 1: Deploy using Vercel CLI (Recommended)

1. **Login to Vercel** (if not already logged in):
   ```bash
   vercel login
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Press Enter for default: `fullstack-web`)
   - Directory? (Press Enter for `./`)
   - Override settings? **No**

3. **For production deployment**:
   ```bash
   vercel --prod
   ```

## Option 2: Deploy using Vercel Dashboard

1. **Push to GitHub** (if not already):
   ```bash
   # Create a new repository on GitHub, then:
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

## Build Configuration

Your project is already configured correctly:
- ✅ `package.json` has build scripts
- ✅ `next.config.js` is properly set up
- ✅ Build tested successfully
- ✅ Git repository initialized

## Environment Variables

If you need to add environment variables later:
- Go to your project settings in Vercel Dashboard
- Navigate to "Environment Variables"
- Add your variables

## Post-Deployment

After deployment, you'll get:
- A production URL (e.g., `your-project.vercel.app`)
- Automatic HTTPS
- Global CDN
- Automatic deployments on every push to main branch

## Troubleshooting

If you encounter any issues:
1. Check build logs in Vercel Dashboard
2. Ensure all dependencies are in `package.json`
3. Verify `next.config.js` settings
4. Check that all image assets are in the `public/` folder

