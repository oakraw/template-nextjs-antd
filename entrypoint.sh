#!/bin/sh

echo "Replacing environment variables in static files..."

find /app/.next -type f -name "*.js" -exec sed -i \
    -e "s~__SERVER_ENV__~${NEXT_PUBLIC_SERVER_ENV}~g" {} \;

echo "Starting Next.js application..."

exec npm run start