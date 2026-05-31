// 1-topshiriq //

const a: number = 42;
const b: string = "Salom TypeScript";
const c: boolean = true;
const d: number[] = [1, 2, 3, 4, 5];
const e: string | number = "yoki son, yoki matn";

console.log("1. Type Annotation:");
console.log(a, b, c, d, e);

// 2-topshiriq //

function qoshish(x: number, y: number): number {
  return x + y;
}

console.log("\n2. Funksiya type'lari:");
console.log(qoshish(3, 7));
console.log(qoshish(15, 25));

// 3-topshiriq //

type Yonalish = "yuqori" | "past" | "chap" | "ong";

function yonalishQaytarish(y: Yonalish): Yonalish {
  return y;
}

console.log("\n3. Literal Type:");
console.log(yonalishQaytarish("yuqori"));
console.log(yonalishQaytarish("chap"));

// 4-topshiiriq //

function chiqar(qiymat: string | number): string {
  if (typeof qiymat === "string") {
    return qiymat.toUpperCase();
  } else {
    return String(qiymat * 2);
  }
}

console.log("\n4. Union Type:");
console.log(chiqar("salom"));
console.log(chiqar(21));

// 5-topshiriq //

interface Foydalanuvchi {
  id: number;
  ism: string;
  faol: boolean;
}

const foydalanuvchi1: Foydalanuvchi = { id: 1, ism: "Alisher", faol: true };
const foydalanuvchi2: Foydalanuvchi = { id: 2, ism: "Malika", faol: false };

console.log("\n5. Interface:");
console.log(foydalanuvchi1);
console.log(foydalanuvchi2);

// 6-topshiriq //

interface Sozlama {
  til: string;
  tungiRejim: boolean;
  shrift?: number; // ixtiyoriy
}

const sozlama1: Sozlama = { til: "uz", tungiRejim: true, shrift: 16 };
const sozlama2: Sozlama = { til: "en", tungiRejim: false };

console.log("\n6. Optional xususiyat:");
console.log(sozlama1);
console.log(sozlama2);

// 7-topshiriq //

interface Asos {
  id: number;
  nom: string;
}

interface Kengaytma extends Asos {
  tavsif: string;
}

const kengaytmaObyekt: Kengaytma = {
  id: 10,
  nom: "TypeScript kursi",
  tavsif: "Asosiy TypeScript tushunchalarini o'rgatadi",
};

console.log("\n7. Interface extends:");
console.log(kengaytmaObyekt);

// 8-topshiriq //

type Nuqta1 = {
  x: number;
  y: number;
};

interface Nuqta2 {
  x: number;
  y: number;
}

const n1: Nuqta1 = { x: 3, y: 4 };
const n2: Nuqta2 = { x: 7, y: 8 };

console.log("\n8. Type vs Interface:");
console.log("Nuqta1 (type):", n1);
console.log("Nuqta2 (interface):", n2);

// 9-topshiriq //

type A = { p: number };
type B = { q: string };
type C = A & B;

const obyektC: C = { p: 99, q: "kesishma" };

console.log("\n9. Intersection Type:");
console.log(obyektC);

// 10-topshiriq //

type Natija =
  | { holat: "ok"; qiymat: number }
  | { holat: "xato"; xabar: string };

function natijaniKoʻrsat(natija: Natija): string {
  switch (natija.holat) {
    case "ok":
      return `Muvaffaqiyat! Qiymat: ${natija.qiymat}`;
    case "xato":
      return `Xatolik: ${natija.xabar}`;
  }
}

console.log("\n10. Discriminated Union:");
console.log(natijaniKoʻrsat({ holat: "ok", qiymat: 100 }));
console.log(natijaniKoʻrsat({ holat: "xato", xabar: "Server javob bermadi" }));

// 11-topshiriq //

type Juftlik = [string, number];

const juftlik1: Juftlik = ["yosh", 25];
const juftlik2: Juftlik = ["ball", 95];

console.log("\n11. Tuple Type:");
console.log(juftlik1[0], juftlik1[1]);
console.log(juftlik2[0], juftlik2[1]);

// 12-topshiriq //

interface Konfig {
  readonly kalit: string;
  qiymat: number;
}

const konfig: Konfig = { kalit: "MAX_URINISH", qiymat: 5 };

konfig.qiymat = 10;

console.log("\n12. readonly:");
console.log(konfig);
