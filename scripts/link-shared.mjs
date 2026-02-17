#!/usr/bin/env node
import { copyFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sharedSrc = join(__dirname, '../shared/dist');
const targets = [
  join(__dirname, '../backend/node_modules/shared'),
  join(__dirname, '../frontend/node_modules/shared')
];

targets.forEach(target => {
  try {
    mkdirSync(target, { recursive: true });
    
    const files = readdirSync(sharedSrc);
    files.forEach(file => {
      copyFileSync(join(sharedSrc, file), join(target, file));
    });
    
    copyFileSync(
      join(__dirname, '../shared/package.json'),
      join(target, 'package.json')
    );
    
    console.log(`✓ Copied shared to ${target}`);
  } catch (err) {
    console.error(`✗ Failed to copy to ${target}:`, err.message);
  }
});
