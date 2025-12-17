import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import csv from 'csv-parser';
import { initDatabase } from '../db/database.js';
import { createMessage } from '../models/messageModel.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const csvPath = path.join(__dirname, '../../../data/customer_messages.csv');

// Generate customer name from User ID
const generateCustomerName = (userId) => {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria', 'Daniel', 'Patricia', 'Kevin', 'Nancy', 'Brian', 'Linda', 'Mark', 'Susan', 'Paul', 'Karen'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  
  const firstIndex = parseInt(userId) % firstNames.length;
  const lastIndex = Math.floor(parseInt(userId) / firstNames.length) % lastNames.length;
  
  return `${firstNames[firstIndex]} ${lastNames[lastIndex]}`;
};

// Convert timestamp format from "2017-02-01 19:29:05" to ISO format
const convertTimestamp = (timestamp) => {
  return new Date(timestamp + ' UTC').toISOString();
};

export const ingestCSV = async () => {
  await initDatabase();
  
  const messages = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        // Parse the CSV with headers: User ID, Timestamp (UTC), Message Body
        messages.push({
          customer_id: row['User ID'],
          customer_name: generateCustomerName(row['User ID']),
          message_text: row['Message Body'],
          timestamp: convertTimestamp(row['Timestamp (UTC)'])
        });
      })
      .on('end', async () => {
        console.log(`📥 Parsed ${messages.length} messages from CSV`);
        
        let inserted = 0;
        for (const msg of messages) {
          try {
            await createMessage(msg);
            inserted++;
            if (inserted % 10 === 0) {
              process.stdout.write(`  Ingested ${inserted}/${messages.length}...\r`);
            }
          } catch (error) {
            console.error(`\nError inserting message: ${error.message}`);
          }
        }

        console.log(`\n✅ Successfully ingested ${inserted} messages from real Branch data`);
        resolve(inserted);
      })
      .on('error', reject);
  });
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  ingestCSV()
    .then(() => {
      console.log('🎉 Ingestion complete!');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Error ingesting CSV:', err);
      process.exit(1);
    });
}
