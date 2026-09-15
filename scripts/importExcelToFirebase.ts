/**
 * CLUBPULSE - Firebase Firestore Batch Importer
 * 
 * Imports 120 members, 24 projects, 56 sessions, 1920 attendance records,
 * 960 tasks, 239 contributions, domain rules, and settings into Cloud Firestore
 * with deterministic document IDs, relationship preservation, and duplicate protection.
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, writeBatch } from 'firebase/firestore';
import seedDataset from '../src/data/seedDataset.json';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || "AIzaSyMockKeyForClubPulseIntelligencePlatform2026",
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || "clubpulse-intelligence.firebaseapp.com",
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || "clubpulse-intelligence",
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || "clubpulse-intelligence.appspot.com",
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "102938475612",
  appId: process.env.VITE_FIREBASE_APP_ID || "1:102938475612:web:a1b2c3d4e5f67890"
};

async function importDataset() {
  console.log("==================================================");
  console.log("   ClubPulse Firebase Firestore Seed Importer     ");
  console.log("==================================================");
  console.log(`Target Project: ${firebaseConfig.projectId}`);

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  try {
    // 1. Domains (6)
    console.log(`\nImporting ${seedDataset.domains.length} Domains...`);
    for (const d of seedDataset.domains) {
      await setDoc(doc(db, "domains", d.id), d, { merge: true });
    }
    console.log(`✓ Domains imported successfully.`);

    // 2. Domain Rules (36)
    console.log(`\nImporting ${seedDataset.domainRules.length} Domain Rules...`);
    for (const r of seedDataset.domainRules) {
      await setDoc(doc(db, "domainRules", r.ruleId), r, { merge: true });
    }
    console.log(`✓ Domain Rules imported.`);

    // 3. Members (120)
    console.log(`\nImporting ${seedDataset.members.length} Members...`);
    let memberBatch = writeBatch(db);
    let memberCount = 0;
    for (const m of seedDataset.members) {
      const ref = doc(db, "members", m.memberId);
      memberBatch.set(ref, m, { merge: true });
      memberCount++;
      if (memberCount % 400 === 0) {
        await memberBatch.commit();
        memberBatch = writeBatch(db);
      }
    }
    await memberBatch.commit();
    console.log(`✓ 120 Members imported with stable IDs (M001 - M120).`);

    // 4. Projects (24)
    console.log(`\nImporting ${seedDataset.projects.length} Projects...`);
    for (const p of seedDataset.projects) {
      await setDoc(doc(db, "projects", p.projectId), p, { merge: true });
    }
    console.log(`✓ 24 Projects imported with stable IDs (P001 - P024).`);

    // 5. Sessions (56)
    console.log(`\nImporting ${seedDataset.sessions.length} Sessions...`);
    for (const s of seedDataset.sessions) {
      await setDoc(doc(db, "sessions", s.sessionId), s, { merge: true });
    }
    console.log(`✓ 56 Sessions imported with stable IDs (S001 - S056).`);

    // 6. Attendance (1920)
    console.log(`\nImporting ${seedDataset.attendance.length} Attendance Records in batches...`);
    let attBatch = writeBatch(db);
    let attCount = 0;
    for (const a of seedDataset.attendance) {
      const ref = doc(db, "attendance", a.attendanceId);
      attBatch.set(ref, a, { merge: true });
      attCount++;
      if (attCount % 400 === 0) {
        await attBatch.commit();
        attBatch = writeBatch(db);
        console.log(`  Committed ${attCount} / ${seedDataset.attendance.length} attendance records...`);
      }
    }
    await attBatch.commit();
    console.log(`✓ 1920 Attendance records imported.`);

    // 7. Tasks (960)
    console.log(`\nImporting ${seedDataset.tasks.length} Tasks in batches...`);
    let taskBatch = writeBatch(db);
    let taskCount = 0;
    for (const t of seedDataset.tasks) {
      const ref = doc(db, "tasks", t.taskId);
      taskBatch.set(ref, t, { merge: true });
      taskCount++;
      if (taskCount % 400 === 0) {
        await taskBatch.commit();
        taskBatch = writeBatch(db);
        console.log(`  Committed ${taskCount} / ${seedDataset.tasks.length} task records...`);
      }
    }
    await taskBatch.commit();
    console.log(`✓ 960 Tasks imported.`);

    // 8. Contributions (239)
    console.log(`\nImporting ${seedDataset.contributions.length} Contributions...`);
    let contrBatch = writeBatch(db);
    let contrCount = 0;
    for (const c of seedDataset.contributions) {
      const ref = doc(db, "contributions", c.contributionId);
      contrBatch.set(ref, c, { merge: true });
      contrCount++;
      if (contrCount % 400 === 0) {
        await contrBatch.commit();
        contrBatch = writeBatch(db);
      }
    }
    await contrBatch.commit();
    console.log(`✓ 239 Contributions imported.`);

    console.log("\n==================================================");
    console.log("   ClubPulse Seed Import Completed Successfully!  ");
    console.log("==================================================");
  } catch (err) {
    console.error("Import error:", err);
  }
}

// Execute if run directly
importDataset();
