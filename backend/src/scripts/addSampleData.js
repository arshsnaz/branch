import { getDb, saveDb } from '../db/database.js';
import { createMessage } from '../models/messageModel.js';
import { initDatabase } from '../db/database.js';

// Sample messages from the real Branch dataset
const sampleMessages = [
  {
    customer_id: '208',
    customer_name: 'John Smith',
    message_text: 'Why was my application rejected',
    timestamp: '2017-02-01T19:21:18Z'
  },
  {
    customer_id: '218',
    customer_name: 'Jane Johnson',
    message_text: 'I said ill pay 5th esther camoon.. Infact you guys took a week to give me a loan and just cant wait 4days for me to pay back??',
    timestamp: '2017-02-01T16:08:21Z'
  },
  {
    customer_id: '779',
    customer_name: 'Michael Williams',
    message_text: 'I Still not satisfied. I am still asking for a review. My number is 0723506931 or at least give me a clear reason. Thanks',
    timestamp: '2017-02-03T18:59:40Z'
  },
  {
    customer_id: '1092',
    customer_name: 'Sarah Brown',
    message_text: 'My number is 0790898526 help me to validate it please so i can be able to access the loan',
    timestamp: '2017-02-01T19:02:59Z'
  },
  {
    customer_id: '1354',
    customer_name: 'David Jones',
    message_text: 'Thank you for the loans i have benefitted from "the branch". Kindly expunge my details from your system. Its frustrating to be told to re apply in 7 days week in week out....it makes me look like a criminal. I will not be applying again.',
    timestamp: '2017-02-02T21:33:40Z'
  },
  {
    customer_id: '2126',
    customer_name: 'Emily Garcia',
    message_text: 'Why has my loan application been rejected and i have never defaulted on any repayments and l always pay on time?',
    timestamp: '2017-02-01T15:37:22Z'
  },
  {
    customer_id: '2884',
    customer_name: 'Robert Miller',
    message_text: 'I hv my transaction messages with me y am i not approved to this time? I urgently need the cash',
    timestamp: '2017-02-01T07:56:47Z'
  },
  {
    customer_id: '3897',
    customer_name: 'Lisa Davis',
    message_text: 'Hi branch kindly let me sort out the issue in a few days... I remain committed to settling my loans on time despite a few constraints',
    timestamp: '2017-02-03T07:46:47Z'
  },
  {
    customer_id: '5000',
    customer_name: 'James Rodriguez',
    message_text: 'Hi Branch, am among your best beneficiaries of the Tala platform. However, I have hit a dead-end situation on my payment which is late for almost 5weeks after I took the loan. It has been caused by a temporal stagnation from my employment that was abruptly halted due to funding issues. Need to request for a little time extra as I commit myself to clear this loan I have. Kindly respond we agree on an amicable plan if payment. My Tel: 0723 496 592. Waiting for your feedback. Regards, Kenedy Sifuma',
    timestamp: '2017-02-01T20:56:04Z'
  },
  {
    customer_id: '5480',
    customer_name: 'Maria Martinez',
    message_text: 'Hi branch, Yes I have a problem which I thought it could have been through by now but its not through. I have not been paid yet but kindly allow me to pay by next week please.',
    timestamp: '2017-02-03T12:28:31Z'
  },
  {
    customer_id: '7725',
    customer_name: 'Daniel Hernandez',
    message_text: 'Dear Branch, sorry for late payment of my loan. This is due to unavoidable circumstances but I strive to clear the loan before Wednesday 8th feb next week',
    timestamp: '2017-02-02T10:25:44Z'
  },
  {
    customer_id: '8101',
    customer_name: 'Patricia Lopez',
    message_text: 'I have been trying this app for a long period... When i apply.. Am told try after 7 days...iy has become a song...i this app real or am waisting mi time and bundles for nothing?',
    timestamp: '2017-02-01T09:43:04Z'
  }
];

async function addSampleData() {
  console.log('🔄 Initializing database...');
  await initDatabase();
  
  console.log('📥 Adding sample messages from real Branch data...');
  let inserted = 0;
  
  for (const msg of sampleMessages) {
    try {
      await createMessage(msg);
      inserted++;
      console.log(`  ✓ Added message from Customer ${msg.customer_id} (${msg.customer_name})`);
    } catch (error) {
      console.error(`  ✗ Error adding message from ${msg.customer_name}:`, error.message);
    }
  }
  
  console.log(`\n✅ Successfully added ${inserted}/${sampleMessages.length} sample messages`);
  console.log('💡 These are real customer messages from Branch International');
  console.log('🎉 Sample data ready! Start the server with: npm start');
  process.exit(0);
}

addSampleData().catch((err) => {
  console.error('❌ Error adding sample data:', err);
  process.exit(1);
});
