pn# Step-by-Step Vercel Deployment Guide

## Prerequisites
- Node.js installed
- Portfolio built and tested locally
- GitHub account (optional but recommended)

## Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

## Step 2: Login to Vercel
```bash
vercel login
```
- Choose your preferred login method (GitHub, GitLab, Bitbucket, or Email)
- Follow the authentication prompts in your browser

## Step 3: Prepare for Deployment
```bash
# Navigate to your project directory
cd ~/Desktop/Projects/Kendi\ 2/portfolio

# Test build locally
pnpm build

# Preview the build
pnpm preview
```

## Step 4: Deploy to Vercel (Preview)
```bash
vercel
```

You'll be prompted with:
1. **Set up and deploy?** → Press `Y`
2. **Which scope?** → Select your account
3. **Link to existing project?** → Press `N` (first time)
4. **What's your project's name?** → `winfred-kendi-portfolio` (or press Enter for default)
5. **In which directory is your code located?** → Press Enter (current directory)
6. **Want to override the settings?** → Press `N`

Vercel will:
- Upload your files
- Build the project
- Deploy to a preview URL
- Display the URL (e.g., `https://winfred-kendi-portfolio-xxx.vercel.app`)

## Step 5: Add Environment Variables
```bash
# Add each environment variable
vercel env add VITE_CONTACT_EMAIL
# Enter value: kendikanya@gmail.com
# Select environment: Production

vercel env add VITE_CONTACT_PHONE
# Enter value: +254 708 114250
# Select environment: Production

vercel env add VITE_LINKEDIN_URL
# Enter value: https://linkedin.com/in/winfredkendi-educator
# Select environment: Production

vercel env add VITE_LOCATION
# Enter value: Nairobi, Kenya
# Select environment: Production
```

## Step 6: Deploy to Production
```bash
vercel --prod
```

This will:
- Build with production environment variables
- Deploy to your production URL
- Display the final URL

## Step 7: Verify Deployment
Visit your production URL and check:
- [ ] All pages load correctly
- [ ] Dark mode toggle works
- [ ] Navigation links work
- [ ] Contact information displays correctly
- [ ] Images load properly
- [ ] Animations work smoothly
- [ ] Mobile responsiveness
- [ ] CV download works

## Step 8: Set Up Custom Domain (Optional)
```bash
vercel domains add yourdomain.com
```

Follow the prompts to:
1. Add your custom domain
2. Configure DNS settings with your domain provider
3. Wait for DNS propagation (can take up to 48 hours)

## Useful Vercel CLI Commands

```bash
# View deployment logs
vercel logs

# List all deployments
vercel ls

# Remove a deployment
vercel rm [deployment-url]

# View project settings
vercel inspect

# Pull environment variables locally
vercel env pull

# Link local project to Vercel project
vercel link
```

## Troubleshooting

### Build Fails
```bash
# Check build locally first
pnpm build

# View detailed logs
vercel logs --follow
```

### Environment Variables Not Working
```bash
# Pull and verify env vars
vercel env pull .env.production

# Re-deploy with fresh build
vercel --prod --force
```

### Domain Not Working
- Check DNS settings in your domain provider
- Verify domain is added in Vercel dashboard
- Wait for DNS propagation (up to 48 hours)

## Alternative: Deploy via Vercel Dashboard

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your Git repository
4. Configure build settings:
   - Framework Preset: Vite
   - Build Command: `pnpm build`
   - Output Directory: `dist`
5. Add environment variables
6. Click "Deploy"

## Post-Deployment

1. **Enable Vercel Analytics** (Optional)
   ```bash
   vercel analytics enable
   ```

2. **Update robots.txt**
   - Replace `your-domain.vercel.app` with actual domain

3. **Monitor Performance**
   - Check Vercel Analytics dashboard
   - Run Lighthouse audit
   - Test on multiple devices

## Success! 🎉

Your portfolio is now live at:
- Production: `https://your-project.vercel.app`
- Custom domain: `https://yourdomain.com` (if configured)

Share your portfolio link and start showcasing your work!
