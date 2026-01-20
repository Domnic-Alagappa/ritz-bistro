#!/bin/bash

# Deployment script for Ritz Bistro
set -e

# Configuration
EC2_USER="ubuntu"
EC2_HOST="3.110.208.50"
KEY_PATH="~/Projects/alagappa-main/analytics-ec2-alagappa.pem"
REMOTE_PATH="/var/www/ritz-bistro"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${YELLOW}🚀 Starting Ritz Bistro deployment...${NC}"

# Build the project
echo -e "${YELLOW}📦 Building project...${NC}"
bun run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build successful!${NC}"
else
    echo -e "${RED}❌ Build failed!${NC}"
    exit 1
fi

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ dist folder not found!${NC}"
    exit 1
fi

# Deploy to EC2
echo -e "${YELLOW}📁 Removing old deployment...${NC}"
ssh -i "$KEY_PATH" $EC2_USER@$EC2_HOST "sudo rm -rf $REMOTE_PATH"

echo -e "${YELLOW}📤 Uploading new files...${NC}"
scp -i "$KEY_PATH" -r dist/ $EC2_USER@$EC2_HOST:/tmp/ritz-bistro

echo -e "${YELLOW}🔄 Moving files to web directory...${NC}"
ssh -i "$KEY_PATH" $EC2_USER@$EC2_HOST "sudo mv /tmp/ritz-bistro $REMOTE_PATH && sudo chown -R www-data:www-data $REMOTE_PATH"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Deployment successful!${NC}"
else
    echo -e "${RED}❌ Deployment failed!${NC}"
    exit 1
fi

echo -e "${GREEN}🎉 Deployment complete!${NC}"
