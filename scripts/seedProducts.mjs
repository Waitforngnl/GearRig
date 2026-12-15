/* global process */
// Nạp dữ liệu sản phẩm mẫu lên Firestore.
// Cách dùng (tài khoản phải có role "admin" trong users/{uid}, xem firestore.rules):
//   ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=*** npm run seed
// Cấu hình Firebase đọc từ file .env (VITE_FIREBASE_*).
import fs from "node:fs";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, writeBatch } from "firebase/firestore";
import { PRODUCTS } from "../src/data/products.js";

// Đọc .env thủ công (không cần thêm thư viện)
const env = {};
if (fs.existsSync(".env")) {
  for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const get = (k) => process.env[k] || env[k];

const config = {
  apiKey: get("VITE_FIREBASE_API_KEY"),
  authDomain: get("VITE_FIREBASE_AUTH_DOMAIN"),
  projectId: get("VITE_FIREBASE_PROJECT_ID"),
  storageBucket: get("VITE_FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: get("VITE_FIREBASE_MESSAGING_SENDER_ID"),
  appId: get("VITE_FIREBASE_APP_ID"),
};
if (!config.apiKey || !config.projectId) {
  console.error("Thiếu cấu hình Firebase trong .env (xem .env.example).");
  process.exit(1);
}
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  console.error("Cần đặt ADMIN_EMAIL và ADMIN_PASSWORD.");
  process.exit(1);
}

const app = initializeApp(config);
await signInWithEmailAndPassword(getAuth(app), email, password);
const db = getFirestore(app);

const batch = writeBatch(db);
for (const { id, ...data } of PRODUCTS) {
  batch.set(doc(db, "products", id), data);
}
await batch.commit();
console.log(`Đã nạp ${PRODUCTS.length} sản phẩm lên Firestore.`);
process.exit(0);
