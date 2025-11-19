#!/bin/sh
set -e
echo "Deploying to Vercel..."
npm run build
vercel --prod
