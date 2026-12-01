import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A pitch for a 1 kg high-protein pizza. Limit: 600 characters.
const LIMIT = 600;
const text = "One kilo, 135 g of protein, one home oven. Knead 300 g Greek yogurt into 200 g self-raising flour: a chewy, blistered crust in 5 minutes, no yeast. Spread 100 g passata with garlic, then pile on 150 g shredded cooked chicken, 125 g light mozzarella torn wide, 50 g turkey pepperoni that curls into crisp cups, and 75 g mushrooms. Bake on the hottest shelf at 240°C for 14 minutes until the cheese browns in spots. It weighs exactly 1 kg, slices into eight, and every slice carries 17 g of protein and still tastes like Friday-night takeaway, not a gym compromise.";

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters, outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
