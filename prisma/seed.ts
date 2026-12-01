import "dotenv/config";
import { prisma } from "../lib/prisma";

const products = [
  {
    en: "Classic Hoodie",
    el: "Κλασικό Φούτερ",
    descEn: "Heavyweight cotton fleece with a relaxed fit and a double-lined hood.",
    descEl: "Χοντρό βαμβακερό φούτερ με χαλαρή γραμμή και διπλή κουκούλα.",
  },
  {
    en: "Canvas Backpack",
    el: "Σακίδιο από Καμβά",
    descEn: "Waxed canvas, padded straps and a laptop sleeve that fits 16 inches.",
    descEl: "Κερωμένος καμβάς, μαξιλαράκια ώμων και θήκη laptop 16 ιντσών.",
  },
  {
    en: "Wireless Earbuds",
    el: "Ασύρματα Ακουστικά",
    descEn: "Active noise cancelling, 32-hour battery and a pocket-sized case.",
    descEl: "Ενεργή ακύρωση θορύβου, 32 ώρες μπαταρία και θήκη τσέπης.",
  },
  {
    en: "Desk Lamp",
    el: "Επιτραπέζιο Φωτιστικό",
    descEn: "Warm dimmable light with a machined aluminium arm.",
    descEl: "Ζεστό φως με dimmer και βραχίονας από αλουμίνιο.",
  },
  {
    en: "Water Bottle",
    el: "Παγούρι",
    descEn: "Insulated steel that keeps drinks cold for 24 hours.",
    descEl: "Θερμομονωτικό ατσάλι που κρατά το ποτό κρύο 24 ώρες.",
  },
  {
    en: "Running Shoes",
    el: "Παπούτσια Τρεξίματος",
    descEn: "Lightweight knit upper with a responsive foam midsole.",
    descEl: "Ελαφρύ πλεκτό πάνω μέρος με απορροφητική σόλα.",
  },
  {
    en: "Leather Wallet",
    el: "Δερμάτινο Πορτοφόλι",
    descEn: "Full-grain leather, six card slots and a slim profile.",
    descEl: "Πλήρες δέρμα, έξι θέσεις καρτών και λεπτό προφίλ.",
  },
  {
    en: "Mechanical Keyboard",
    el: "Μηχανικό Πληκτρολόγιο",
    descEn: "Hot-swappable switches, PBT keycaps and a CNC aluminium case.",
    descEl: "Hot-swap switches, PBT keycaps και θήκη αλουμινίου CNC.",
  },
  {
    en: "Coffee Mug",
    el: "Κούπα Καφέ",
    descEn: "Stoneware with a matte glaze that keeps heat in.",
    descEl: "Κεραμικό με ματ σμάλτο που κρατά τη ζέστη.",
  },
  {
    en: "Sunglasses",
    el: "Γυαλιά Ηλίου",
    descEn: "Polarised lenses and a hand-polished acetate frame.",
    descEl: "Πολωμένοι φακοί και χειροποίητος σκελετός από ασετάτ.",
  },
  {
    en: "Yoga Mat",
    el: "Στρώμα Γιόγκα",
    descEn: "Natural rubber base with a grippy, cushioned top layer.",
    descEl: "Φυσικό λάστιχο με αντιολισθητική, μαλακή επιφάνεια.",
  },
  {
    en: "Notebook Set",
    el: "Σετ Σημειωματαρίων",
    descEn: "Three dot-grid notebooks with lay-flat binding.",
    descEl: "Τρία τετράδια με κουκκίδες και ράχη που ανοίγει επίπεδα.",
  },
  {
    en: "Bluetooth Speaker",
    el: "Ηχείο Bluetooth",
    descEn: "360° sound, 20-hour battery and IP67 water resistance.",
    descEl: "Ήχος 360°, 20 ώρες μπαταρία και αδιαβροχοποίηση IP67.",
  },
  {
    en: "Denim Jacket",
    el: "Τζιν Μπουφάν",
    descEn: "Rigid selvedge denim with a boxy, modern cut.",
    descEl: "Άκαμπτο denim με μοντέρνα, boxy γραμμή.",
  },
  {
    en: "Wrist Watch",
    el: "Ρολόι Χειρός",
    descEn: "Sapphire crystal, automatic movement and a steel bracelet.",
    descEl: "Κρύσταλλο sapphire, αυτόματη κίνηση και μπρασελέ ατσαλιού.",
  },
  {
    en: "Phone Case",
    el: "Θήκη Κινητού",
    descEn: "MagSafe compatible, drop-tested and made from recycled plastic.",
    descEl: "Συμβατή με MagSafe, ανθεκτική σε πτώσεις, από ανακυκλωμένο πλαστικό.",
  },
  {
    en: "Travel Pouch",
    el: "Τσαντάκι Ταξιδίου",
    descEn: "Water-resistant ripstop with three separate compartments.",
    descEl: "Αδιάβροχο ripstop με τρία ξεχωριστά compartments.",
  },
  {
    en: "Ceramic Vase",
    el: "Κεραμικό Βάζο",
    descEn: "Hand-thrown stoneware in a soft matte finish.",
    descEl: "Χειροποίητο κεραμικό σε απαλή ματ απόχρωση.",
  },
  {
    en: "Table Clock",
    el: "Επιτραπέζιο Ρολόι",
    descEn: "Silent sweep movement with a minimal aluminium face.",
    descEl: "Αθόρυβη κίνηση με μινιμαλιστική πρόσοψη αλουμινίου.",
  },
  {
    en: "Beanie Hat",
    el: "Σκουφάκι",
    descEn: "Merino wool rib knit that stays warm without the itch.",
    descEl: "Merino μαλλί με ραβδώσεις, ζεστό χωρίς φαγούρα.",
  },
  {
    en: "Gaming Mouse",
    el: "Gaming Ποντίκι",
    descEn: "26K sensor, 70-hour battery and a 58-gram shell.",
    descEl: "Αισθητήρας 26K, 70 ώρες μπαταρία και κέλυφος 58 γραμμαρίων.",
  },
  {
    en: "Tote Bag",
    el: "Τσάντα Tote",
    descEn: "Heavy cotton canvas with an internal zip pocket.",
    descEl: "Χοντρός βαμβακερός καμβάς με εσωτερική τσέπη με φερμουάρ.",
  },
  {
    en: "Scented Candle",
    el: "Αρωματικό Κερί",
    descEn: "Cedar and fig, poured into a reusable glass vessel.",
    descEl: "Κέδρος και σύκο, σε επαναχρησιμοποιούμενο γυάλινο δοχείο.",
  },
  {
    en: "Desk Mat",
    el: "Υπόθεμα Γραφείου",
    descEn: "Full-grain leather surface with a non-slip cork base.",
    descEl: "Επιφάνεια πλήρους δέρματος με αντιολισθητική βάση φελλού.",
  },
];

async function main() {
  // Restart the identity sequence so product URLs stay stable (1–24) between
  // seeds instead of drifting upward on every run.
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE'
  );

  await prisma.product.createMany({
    data: products.map((p, i) => ({
      title_ml: { el: p.el, en: p.en },
      description_ml: { el: p.descEl, en: p.descEn },
      price: 999 + i * 350,
      imgSrc: `/products/${String(i + 1).padStart(2, "0")}.png`,
    })),
  });

  console.log(`Seeded ${products.length} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());