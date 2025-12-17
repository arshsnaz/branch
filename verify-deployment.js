#!/usr/bin/env node

/**
 * Railway Production Deployment Verification Script
 * 
 * Run this after deployment to verify everything is working correctly
 * 
 * Usage:
 *   node verify-deployment.js https://your-backend-domain.railway.app https://your-frontend-domain.railway.app
 */

const BACKEND_URL = process.argv[2] || 'https://backend-domain.railway.app';
const FRONTEND_URL = process.argv[3] || 'https://frontend-domain.railway.app';

console.log('🔍 Verifying Branch CS Messaging Railway Deployment\n');
console.log(`Backend URL: ${BACKEND_URL}`);
console.log(`Frontend URL: ${FRONTEND_URL}\n`);

async function checkHealth() {
  try {
    console.log('1️⃣  Checking backend health...');
    const response = await fetch(`${BACKEND_URL}/health`);
    const data = await response.json();
    
    if (response.ok && data.status === 'ok') {
      console.log('✅ Backend health check passed\n');
      return true;
    } else {
      console.log('❌ Backend health check failed\n');
      return false;
    }
  } catch (error) {
    console.log(`❌ Backend health check error: ${error.message}\n`);
    return false;
  }
}

async function checkMessages() {
  try {
    console.log('2️⃣  Checking message loading...');
    const response = await fetch(`${BACKEND_URL}/api/messages?status=open`);
    const data = await response.json();
    
    if (response.ok && data.success && data.data && data.data.length > 0) {
      console.log(`✅ Messages loaded successfully (found ${data.data.length} messages)\n`);
      return true;
    } else {
      console.log('❌ No messages found - check if CSV loaded\n');
      return false;
    }
  } catch (error) {
    console.log(`❌ Message check error: ${error.message}\n`);
    return false;
  }
}

async function checkFrontend() {
  try {
    console.log('3️⃣  Checking frontend availability...');
    const response = await fetch(FRONTEND_URL);
    
    if (response.ok) {
      console.log('✅ Frontend is accessible\n');
      return true;
    } else {
      console.log(`❌ Frontend returned status ${response.status}\n`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Frontend check error: ${error.message}\n`);
    return false;
  }
}

async function runAllChecks() {
  const checks = [
    await checkHealth(),
    await checkMessages(),
    await checkFrontend()
  ];

  const passed = checks.filter(c => c).length;
  const total = checks.length;

  console.log(`📊 Verification Results: ${passed}/${total} checks passed\n`);

  if (passed === total) {
    console.log('🎉 Deployment verification successful!');
    console.log(`🚀 Your application is live at: ${FRONTEND_URL}\n`);
    process.exit(0);
  } else {
    console.log('⚠️  Some checks failed. Review the errors above.\n');
    console.log('Common issues:');
    console.log('  - Backend: Check environment variables (PORT, FRONTEND_URL)');
    console.log('  - Messages: Check if CSV file is included and Database initialized');
    console.log('  - Frontend: Check if build completed and VITE_API_URL is correct\n');
    process.exit(1);
  }
}

runAllChecks();
