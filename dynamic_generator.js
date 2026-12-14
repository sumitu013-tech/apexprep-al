(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
  }
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }
  function cleanNum(n) {
    return Math.round(n * 100) / 100;
  }
  function fmt(n) {
    return String(cleanNum(n));
  }
  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1;
  }
  function makeQuestion(type, q, correct, distractors, exp) {
    const correctStr = String(correct);
    const seen = new Set([correctStr]);
    const opts = [correctStr];
    (distractors || []).forEach(function (d) {
      const s = String(d);
      if (!seen.has(s)) {
        seen.add(s);
        opts.push(s);
      }
    });
    const numericCorrect = parseFloat(correctStr);
    let fallback = 1;
    let guard = 0;
    while (opts.length < 4 && guard < 100) {
      guard++;
      let cand;
      if (!Number.isNaN(numericCorrect) && /^-?[\d.]/.test(correctStr)) {
        cand = correctStr.replace(/-?[\d.]+/, fmt(numericCorrect + fallback));
      } else {
        cand = correctStr + " " + fallback;
      }
      if (!seen.has(cand)) {
        seen.add(cand);
        opts.push(cand);
      }
      fallback++;
    }
    const options = shuffle(opts.slice(0, 4));
    return { q: q, options: options, ans: options.indexOf(correctStr), exp: exp, type: type };
  }
  function numDistractors(correct, deltas) {
    return deltas.map(function (d) { return fmt(cleanNum(correct + d)); });
  }
  function stepsExp(stepLines, finalLine) {
    const lines = stepLines.map(function (s) { return "\u2022 " + s; });
    lines.push("\u2022 Jawab: " + finalLine);
    return lines.join("\n");
  }

  function genBodmas() {
    const pattern = randInt(1, 4);
    if (pattern === 1) {
      const a = randInt(3, 25);
      const b = randInt(3, 15);
      const c = randInt(3, 12);
      const d = randInt(2, 20);
      const mul = b * c;
      const ans = a + mul - d;
      const q = "BODMAS: " + a + " + " + b + " \u00d7 " + c + " - " + d + " = ?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: BODMAS me \u00d7 aur \u00f7 pehle, + aur - baad me hote hain): " + b + " \u00d7 " + c + " = " + mul + ".",
        "Step 2 (Kaise aur Kyun: ab expression " + a + " + " + mul + " - " + d + " bacha, + aur - left se right solve honge): " + a + " + " + mul + " = " + (a + mul) + ", phir " + (a + mul) + " - " + d + " = " + ans + "."
      ], a + " + " + b + " \u00d7 " + c + " - " + d + " = " + ans + ".");
      return makeQuestion("BODMAS", q, fmt(ans), numDistractors(ans, [(a + b) * c - d - ans, 2 * d, -2 * d, 10, -10]), exp);
    }
    if (pattern === 2) {
      const divisor = randInt(2, 9);
      const quot = randInt(3, 15);
      const prod = divisor * quot;
      const m = randInt(2, 9);
      const d = randInt(2, 20);
      const ans = quot * m + d;
      const q = "BODMAS: " + prod + " \u00f7 " + divisor + " \u00d7 " + m + " + " + d + " = ?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: \u00f7 aur \u00d7 ki priority barabar hoti hai, isliye left se right solve karenge): " + prod + " \u00f7 " + divisor + " = " + quot + ".",
        "Step 2 (Kaise aur Kyun: ab " + quot + " \u00d7 " + m + " bacha, phir + " + d + " lagega): " + quot + " \u00d7 " + m + " = " + (quot * m) + ", phir " + (quot * m) + " + " + d + " = " + ans + "."
      ], prod + " \u00f7 " + divisor + " \u00d7 " + m + " + " + d + " = " + ans + ".");
      return makeQuestion("BODMAS", q, fmt(ans), numDistractors(ans, [-d, d, quot, -10, 10]), exp);
    }
    if (pattern === 3) {
      const a = randInt(2, 20);
      const b = randInt(2, 20);
      const c = randInt(2, 12);
      const d = randInt(2, 30);
      const sub = (a + b) * c;
      const ans = sub - d;
      const q = "BODMAS: (" + a + " + " + b + ") \u00d7 " + c + " - " + d + " = ?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: bracket sabse pehle open/solve hota hai, chahe \u00d7 uske baad hi kyun na ho): " + a + " + " + b + " = " + (a + b) + ".",
        "Step 2 (Kaise aur Kyun: bracket ke bahar wala \u00d7 ab bracket ke jawab par lagega): " + (a + b) + " \u00d7 " + c + " = " + sub + ".",
        "Step 3 (Kaise aur Kyun: aakhir me - " + d + " ghataenge kyunki +,- sabse baad me aate hain): " + sub + " - " + d + " = " + ans + "."
      ], "(" + a + " + " + b + ") \u00d7 " + c + " - " + d + " = " + ans + ".");
      return makeQuestion("BODMAS", q, fmt(ans), numDistractors(ans, [d, -d, c, -10, 10]), exp);
    }
    const b = randInt(3, 15);
    const c = randInt(3, 12);
    const d = randInt(2, 15);
    const a = b + d + randInt(5, 40);
    const mul = c * d;
    const ans = a - b + mul;
    const q = "BODMAS: " + a + " - " + b + " + " + c + " \u00d7 " + d + " = ?";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: \u00d7 pehle hoga, isliye " + c + " \u00d7 " + d + " = " + mul + " likho, baaki +,- baad me): " + c + " \u00d7 " + d + " = " + mul + ".",
      "Step 2 (Kaise aur Kyun: ab " + a + " - " + b + " + " + mul + " ko left se right solve karenge): " + a + " - " + b + " = " + (a - b) + ", phir " + (a - b) + " + " + mul + " = " + ans + "."
    ], a + " - " + b + " + " + c + " \u00d7 " + d + " = " + ans + ".");
    return makeQuestion("BODMAS", q, fmt(ans), numDistractors(ans, [-mul, mul, -2 * d, 10, -10]), exp);
  }

  function pickPct() {
    return pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
  }
  function genPercentage() {
    const pattern = randInt(1, 4);
    if (pattern === 1) {
      const p = pickPct();
      const base = randInt(2, 20) * 100;
      const ans = cleanNum(base * p / 100);
      const q = "Percentage: \u20b9" + base + " ka " + p + "% kitna hoga?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: % ka matlab hai 'per hundred', isliye pehle " + base + " ko 100 se bhag karke 1% ki value nikalenge): 1% = " + fmt(base / 100) + ".",
        "Step 2 (Kaise aur Kyun: " + p + "% matlab 1% ka " + p + " guna, isliye " + fmt(base / 100) + " \u00d7 " + p + " karenge): " + fmt(base / 100) + " \u00d7 " + p + " = " + fmt(ans) + "."
      ], "\u20b9" + base + " ka " + p + "% = \u20b9" + fmt(ans) + ".");
      return makeQuestion("Percentage", q, fmt(ans), ["\u20b9" + fmt(ans * 10), "\u20b9" + fmt(base / 100 * (100 - p)), "\u20b9" + fmt(cleanNum(ans + base / 100)), "\u20b9" + fmt(cleanNum(ans - base / 100))], exp);
    }
    if (pattern === 2) {
      const price = randInt(2, 20) * 100;
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50]);
      const inc = cleanNum(price * p / 100);
      const ans = price + inc;
      const q = "Percentage: Ek cheez ki keemat \u20b9" + price + " hai. Keemat " + p + "% badhane ke baad nayi keemat kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: badhti hui rakam nikalne ke liye pehle % ko mool keemat par lagayenge): " + p + "% of \u20b9" + price + " = \u20b9" + fmt(price / 100) + " \u00d7 " + p + " = \u20b9" + fmt(inc) + ".",
        "Step 2 (Kaise aur Kyun: nayi keemat = purani keemat + badhti rakam, kyunki badhaav purani keemat ke upar juda hai): \u20b9" + price + " + \u20b9" + fmt(inc) + " = \u20b9" + fmt(ans) + "."
      ], "Nayi keemat = \u20b9" + fmt(ans) + ".");
      return makeQuestion("Percentage", q, "\u20b9" + fmt(ans), ["\u20b9" + fmt(price - inc), "\u20b9" + fmt(price + inc * 2), "\u20b9" + fmt(cleanNum(ans + price / 10)), "\u20b9" + fmt(cleanNum(ans - price / 10))], exp);
    }
    if (pattern === 3) {
      const price = randInt(2, 20) * 100;
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50]);
      const dec = cleanNum(price * p / 100);
      const ans = price - dec;
      const q = "Percentage: Ek cheez ki keemat \u20b9" + price + " hai. Keemat " + p + "% ghataane ke baad nayi keemat kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: ghatne wali rakam mool ke % se niklegi): " + p + "% of \u20b9" + price + " = \u20b9" + fmt(price / 100) + " \u00d7 " + p + " = \u20b9" + fmt(dec) + ".",
        "Step 2 (Kaise aur Kyun: nayi keemat = purani keemat - ghati rakam): \u20b9" + price + " - \u20b9" + fmt(dec) + " = \u20b9" + fmt(ans) + "."
      ], "Nayi keemat = \u20b9" + fmt(ans) + ".");
      return makeQuestion("Percentage", q, "\u20b9" + fmt(ans), ["\u20b9" + fmt(price + dec), "\u20b9" + fmt(price - dec * 2), "\u20b9" + fmt(cleanNum(ans + price / 10)), "\u20b9" + fmt(cleanNum(ans - price / 10))], exp);
    }
    const from = randInt(2, 10) * 100;
    const p = pick([5, 10, 20, 25, 50, 100]);
    const to = from + cleanNum(from * p / 100);
    const q = "Percentage: Ek sankhya " + from + " se badhkar " + to + " ho gayi. Sankhya me kitne % ki badhotri hui?";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: % badhotri hamesha purani sankhya ke hisab se banti hai, nayi sankhya par nahi): badhotri = " + to + " - " + from + " = " + (to - from) + ".",
      "Step 2 (Kaise aur Kyun: ab badhotri ko purani sankhya se bhag karke 100 se guna karenge): (" + (to - from) + " \u00f7 " + from + ") \u00d7 100 = " + p + "%."
    ], "Sankhya me " + p + "% ki badhotri hui.");
    return makeQuestion("Percentage", q, p + "%", [(p + 5) + "%", Math.max(1, p - 5) + "%", (p * 2) + "%", (p + 10) + "%"], exp);
  }

  function genProfitLoss() {
    const pattern = randInt(1, 4);
    const pcts = [5, 10, 12, 15, 20, 25, 30];
    if (pattern === 1) {
      const cp = randInt(2, 20) * 100;
      const p = pick(pcts);
      const profit = cleanNum(cp * p / 100);
      const sp = cp + profit;
      const q = "Profit-Loss: Ek cheez ka CP \u20b9" + cp + " hai. Use " + p + "% profit par becha gaya. SP kya hoga?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: profit hamesha CP par % laga kar banti hai): " + p + "% of \u20b9" + cp + " = \u20b9" + fmt(cp / 100) + " \u00d7 " + p + " = \u20b9" + fmt(profit) + ".",
        "Step 2 (Kaise aur Kyun: SP = CP + profit, kyunki bechne par keemat ke upar munafa juda hai): \u20b9" + cp + " + \u20b9" + fmt(profit) + " = \u20b9" + fmt(sp) + "."
      ], "SP = \u20b9" + fmt(sp) + ".");
      return makeQuestion("Profit-Loss", q, "\u20b9" + fmt(sp), ["\u20b9" + fmt(cp - profit), "\u20b9" + fmt(cp + profit * 2), "\u20b9" + fmt(cleanNum(sp + cp / 10)), "\u20b9" + fmt(cleanNum(sp - cp / 10))], exp);
    }
    if (pattern === 2) {
      const cp = randInt(2, 20) * 100;
      const l = pick(pcts);
      const loss = cleanNum(cp * l / 100);
      const sp = cp - loss;
      const q = "Profit-Loss: Ek cheez ka CP \u20b9" + cp + " hai. Use " + l + "% loss par becha gaya. SP kya hoga?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: loss bhi CP par % laga kar banti hai): " + l + "% of \u20b9" + cp + " = \u20b9" + fmt(cp / 100) + " \u00d7 " + l + " = \u20b9" + fmt(loss) + ".",
        "Step 2 (Kaise aur Kyun: SP = CP - loss, kyunki loss me keemat CP se kam milti hai): \u20b9" + cp + " - \u20b9" + fmt(loss) + " = \u20b9" + fmt(sp) + "."
      ], "SP = \u20b9" + fmt(sp) + ".");
      return makeQuestion("Profit-Loss", q, "\u20b9" + fmt(sp), ["\u20b9" + fmt(cp + loss), "\u20b9" + fmt(cp - loss * 2), "\u20b9" + fmt(cleanNum(sp + cp / 10)), "\u20b9" + fmt(cleanNum(sp - cp / 10))], exp);
    }
    if (pattern === 3) {
      const cp = randInt(2, 20) * 100;
      const p = pick(pcts);
      const sp = cp + cleanNum(cp * p / 100);
      const q = "Profit-Loss: Ek cheez \u20b9" + sp + " me bechi gayi aur " + p + "% ka profit hua. Uska CP kya tha?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: profit wale SP me CP ka 100% + profit% dono shamil hote hain, isliye SP = CP \u00d7 " + (100 + p) + "/100): CP = \u20b9" + sp + " \u00d7 100/" + (100 + p) + ".",
        "Step 2 (Kaise aur Kyun: bhag dene par CP ka sahi 100% hisaab milega kyunki profit% hataana hai): \u20b9" + sp + " \u00d7 100/" + (100 + p) + " = \u20b9" + fmt(cp) + "."
      ], "CP = \u20b9" + fmt(cp) + ".");
      return makeQuestion("Profit-Loss", q, "\u20b9" + fmt(cp), ["\u20b9" + fmt(cleanNum(cp + cp * p / 100)), "\u20b9" + fmt(cleanNum(sp - cp * p / 100)), "\u20b9" + fmt(cleanNum(sp * (100 - p) / 100)), "\u20b9" + fmt(cleanNum(cp + cp / 10))], exp);
    }
    const mrp = randInt(2, 20) * 100;
    const disc = pick([5, 10, 15, 20, 25, 30, 40, 50]);
    const cut = cleanNum(mrp * disc / 100);
    const pay = mrp - cut;
    const q = "Profit-Loss: Ek cheez par MRP \u20b9" + mrp + " hai. " + disc + "% discount ke baad kitne rupaye dene honge?";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: discount MRP par % laga kar banta hai): " + disc + "% of \u20b9" + mrp + " = \u20b9" + fmt(mrp / 100) + " \u00d7 " + disc + " = \u20b9" + fmt(cut) + ".",
      "Step 2 (Kaise aur Kyun: dene wali rakam = MRP - discount): \u20b9" + mrp + " - \u20b9" + fmt(cut) + " = \u20b9" + fmt(pay) + "."
    ], "Dene honge \u20b9" + fmt(pay) + ".");
    return makeQuestion("Profit-Loss", q, "\u20b9" + fmt(pay), ["\u20b9" + fmt(mrp + cut), "\u20b9" + fmt(mrp - cut * 2), "\u20b9" + fmt(cleanNum(pay + mrp / 10)), "\u20b9" + fmt(cleanNum(pay - mrp / 10))], exp);
  }

  function genRatio() {
    const pattern = randInt(1, 3);
    if (pattern === 1) {
      let a = randInt(1, 9);
      let b = randInt(1, 9);
      if (a === b) b = b + 1;
      const k = randInt(20, 200) * 10;
      const total = (a + b) * k;
      const askFirst = Math.random() < 0.5;
      const shareA = a * k;
      const shareB = b * k;
      const ans = askFirst ? shareA : shareB;
      const ratioText = a + " : " + b;
      const q = "Ratio: \u20b9" + total + " ko A aur B me " + ratioText + " ke ratio me baanta gaya. " + (askFirst ? "A" : "B") + " ko kitne rupaye milenge?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: ratio ke hisso ka total nikalenge taaki har hissa kitne rupay ka hai pata chale): " + a + " + " + b + " = " + (a + b) + " hisse.",
        "Step 2 (Kaise aur Kyun: ek hisse ki rakam = total \u00f7 total hisse, kyunki saari rakam hisso me barabar baanti hai): \u20b9" + total + " \u00f7 " + (a + b) + " = \u20b9" + k + " per hissa.",
        "Step 3 (Kaise aur Kyun: " + (askFirst ? "A" : "B") + " ke hisso " + (askFirst ? a : b) + " ko ek hisse ki rakam se guna karenge): " + (askFirst ? a : b) + " \u00d7 \u20b9" + k + " = \u20b9" + fmt(ans) + "."
      ], (askFirst ? "A" : "B") + " ko \u20b9" + fmt(ans) + " milenge.");
      return makeQuestion("Ratio", q, "\u20b9" + fmt(ans), ["\u20b9" + fmt(askFirst ? shareB : shareA), "\u20b9" + fmt(cleanNum(ans + k)), "\u20b9" + fmt(cleanNum(ans - k)), "\u20b9" + fmt(cleanNum(total / 2))], exp);
    }
    if (pattern === 2) {
      let a = randInt(1, 9);
      let b = randInt(1, 9);
      if (a === b) b = b + 1;
      const k = randInt(2, 12);
      const sum = (a + b) * k;
      const ageA = a * k;
      const ageB = b * k;
      const askFirst = Math.random() < 0.5;
      const ans = askFirst ? ageA : ageB;
      const q = "Ratio: Do bhaiyon ki umron ka ratio " + a + " : " + b + " hai aur unki umron ka yog " + sum + " saal hai. " + (askFirst ? "Bade" : "Chhote") + " bhai ki umar kya hogi jab pehle bhai ka ratio " + a + " aur dusre ka " + b + " ho?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: ratio hisso ka yog nikalenge): " + a + " + " + b + " = " + (a + b) + " hisse.",
        "Step 2 (Kaise aur Kyun: ek hisse ki saal = yog \u00f7 total hisse): " + sum + " \u00f7 " + (a + b) + " = " + k + " saal per hissa.",
        "Step 3 (Kaise aur Kyun: poochhi gayi umar ke ratio ko ek hisse se guna karenge): " + (askFirst ? a : b) + " \u00d7 " + k + " = " + ans + " saal."
      ], "Umar = " + ans + " saal.");
      return makeQuestion("Ratio", q, fmt(ans) + " saal", [(askFirst ? ageB : ageA) + " saal", fmt(ans + k) + " saal", fmt(Math.max(1, ans - k)) + " saal", fmt(sum - ans) + " saal"], exp);
    }
    let x = randInt(1, 9);
    let y = randInt(1, 9);
    if (x === y) y = y + 1;
    const g = randInt(2, 9);
    const a = x * g;
    const b = y * g;
    const q = "Ratio: " + a + " : " + b + " ko simplest form me likho.";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: dono sankhyao ka sabse bada common factor (HCF) nikalenge taaki ratio chhota ho sake): " + a + " aur " + b + " ka HCF = " + g + ".",
      "Step 2 (Kaise aur Kyun: dono taraf HCF se bhag dene par ratio ka matlab nahi badalta, sirf form simple hota hai): " + a + "\u00f7" + g + " : " + b + "\u00f7" + g + " = " + x + " : " + y + "."
    ], "Simplest form = " + x + " : " + y + ".");
    return makeQuestion("Ratio", q, x + " : " + y, [a + " : " + b, y + " : " + x, (x + 1) + " : " + y, x + " : " + (y + 1)], exp);
  }

  function genNumberSeries() {
    const pattern = randInt(1, 5);
    if (pattern === 1) {
      const start = randInt(2, 30);
      const d = randInt(2, 15);
      const terms = [start, start + d, start + 2 * d, start + 3 * d];
      const ans = start + 4 * d;
      const q = "Number Series: " + terms.join(", ") + ", ?\nAgli sankhya kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: pehle dono terms ka antar dekhenge, agar antar barabar hai to series AP hai): " + terms[1] + " - " + terms[0] + " = " + d + ", " + terms[2] + " - " + terms[1] + " = " + d + ", " + terms[3] + " - " + terms[2] + " = " + d + ".",
        "Step 2 (Kaise aur Kyun: AP me har agla term pichhle me wahi antar jodkar banta hai): " + terms[3] + " + " + d + " = " + ans + "."
      ], "Agli sankhya = " + ans + ".");
      return makeQuestion("Number Series", q, fmt(ans), numDistractors(ans, [d, -d, 1, 2 * d]), exp);
    }
    if (pattern === 2) {
      const start = randInt(2, 6);
      const m = pick([2, 3]);
      const terms = [start, start * m, start * m * m, start * m * m * m];
      const ans = start * Math.pow(m, 4);
      const q = "Number Series: " + terms.join(", ") + ", ?\nAgli sankhya kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: har term pichhle ka " + m + " guna hai, isliye ye guna-series (GP) hai): " + terms[0] + " \u00d7 " + m + " = " + terms[1] + ", " + terms[1] + " \u00d7 " + m + " = " + terms[2] + ".",
        "Step 2 (Kaise aur Kyun: wahi guna agle term par lagega): " + terms[3] + " \u00d7 " + m + " = " + ans + "."
      ], "Agli sankhya = " + ans + ".");
      return makeQuestion("Number Series", q, fmt(ans), numDistractors(ans, [terms[3], -terms[3], start, terms[3] * 2]), exp);
    }
    if (pattern === 3) {
      const start = randInt(2, 9);
      const m = 2;
      const c = randInt(1, 9);
      const minus = Math.random() < 0.5;
      const terms = [start];
      for (let i = 0; i < 3; i++) {
        terms.push(minus ? terms[i] * m - c : terms[i] * m + c);
      }
      if (terms.some(function (n) { return n <= 0; })) return genNumberSeries();
      const ans = minus ? terms[3] * m - c : terms[3] * m + c;
      const opText = minus ? ("\u00d7 2 - " + c) : ("\u00d7 2 + " + c);
      const q = "Number Series: " + terms.join(", ") + ", ?\nAgli sankhya kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: har term par ek hi rule (" + opText + ") lag raha hai, pehle do steps se confirm karenge): " + terms[0] + " \u2192 " + terms[1] + " aur " + terms[1] + " \u2192 " + terms[2] + " dono me wahi rule laga hai.",
        "Step 2 (Kaise aur Kyun: wahi rule akhiri term par lagayenge kyunki series me rule nahi badalta): " + terms[3] + " \u2192 " + terms[3] + " " + (minus ? "\u00d7 2 - " + c : "\u00d7 2 + " + c) + " = " + ans + "."
      ], "Agli sankhya = " + ans + ".");
      return makeQuestion("Number Series", q, fmt(ans), numDistractors(ans, [c, -c, terms[3], 2 * c]), exp);
    }
    if (pattern === 4) {
      const start = randInt(1, 9);
      const c = randInt(1, 9);
      const terms = [];
      for (let n = start; n < start + 4; n++) terms.push(n * n + c);
      const nextN = start + 4;
      const ans = nextN * nextN + c;
      const q = "Number Series: " + terms.join(", ") + ", ?\nAgli sankhya kya hogi?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: " + start + "\u00b2+" + c + "=" + (start * start + c) + ", " + (start + 1) + "\u00b2+" + c + "=" + ((start + 1) * (start + 1) + c) + " dekhne se pattern squares me + " + c + " ka hai, kyunki har term ek perfect square se " + c + " zyada hai): " + terms.join(", ") + ".",
        "Step 2 (Kaise aur Kyun: agla base " + nextN + " hoga, isliye " + nextN + "\u00b2 + " + c + " = " + (nextN * nextN) + " + " + c + " = " + ans + "."
      ], "Agli sankhya = " + ans + ".");
      return makeQuestion("Number Series", q, fmt(ans), numDistractors(ans, [-c, c, 2 * nextN, -2 * nextN]), exp);
    }
    const start = randInt(1, 20);
    const d0 = randInt(2, 9);
    const step = randInt(1, 4);
    const terms = [start];
    let diff = d0;
    for (let i = 0; i < 3; i++) {
      terms.push(terms[i] + diff);
      diff += step;
    }
    const lastDiff = d0 + 3 * step;
    const ans = terms[3] + lastDiff;
    const q = "Number Series: " + terms.join(", ") + ", ?\nAgli sankhya kya hogi?";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: antar barabar nahi hai, isliye antaron ki series dekhenge): antars hain " + d0 + ", " + (d0 + step) + ", " + (d0 + 2 * step) + " - har baar +" + step + " badh raha hai.",
      "Step 2 (Kaise aur Kyun: agla antar pichhle antar se " + step + " zyada hoga = " + lastDiff + ", use akhiri term me jodenge): " + terms[3] + " + " + lastDiff + " = " + ans + "."
    ], "Agli sankhya = " + ans + ".");
    return makeQuestion("Number Series", q, fmt(ans), numDistractors(ans, [-step, step, d0 + 2 * step, -(d0 + 2 * step)]), exp);
  }

  const CODING_WORDS = ["CAT", "DOG", "BOOK", "MATH", "CODE", "TRAIN", "BANK", "EXAM", "INDIA", "APEX", "ROUND", "LIGHT", "WATER", "MANGO", "TABLE", "NUMBER", "SCHOOL", "RAIL"];
  function shiftWord(word, shift) {
    return word.split("").map(function (ch) {
      const code = ch.charCodeAt(0) - 65;
      const shifted = ((code + shift) % 26 + 26) % 26;
      return String.fromCharCode(65 + shifted);
    }).join("");
  }
  function letterValue(ch) {
    return ch.charCodeAt(0) - 64;
  }
  function genCoding() {
    const pattern = randInt(1, 3);
    let w1 = pick(CODING_WORDS);
    let w2 = pick(CODING_WORDS);
    let guard = 0;
    while (w2 === w1 && guard < 20) {
      w2 = pick(CODING_WORDS);
      guard++;
    }
    if (pattern === 1) {
      const shift = pick([1, 2, 3, 4, 5, -1, -2]);
      const code1 = shiftWord(w1, shift);
      const ansWord = shiftWord(w2, shift);
      const perLetter = w2.split("").map(function (ch) {
        return ch + "\u2192" + shiftWord(ch, shift);
      }).join(", ");
      const q = "Coding-Decoding: Agar " + w1 + " ko " + code1 + " likha jata hai, to " + w2 + " ka code kya hoga?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: " + w1 + " se " + code1 + " banane me har letter " + Math.abs(shift) + " step " + (shift > 0 ? "aage" : "peeche") + " gaya hai, isliye code me har letter ek fixed shift se badla hai): " + w1.split("").map(function (ch) { return ch + "\u2192" + shiftWord(ch, shift); }).join(", ") + ".",
        "Step 2 (Kaise aur Kyun: wahi fixed shift " + w2 + " ke har letter par lagayenge): " + perLetter + " = " + ansWord + "."
      ], w2 + " ka code = " + ansWord + ".");
      return makeQuestion("Coding-Decoding", q, ansWord, [shiftWord(w2, shift + 1), shiftWord(w2, shift - 1), shiftWord(w2, shift + 2), w2], exp);
    }
    if (pattern === 2) {
      const code1 = w1.split("").reverse().join("");
      const ansWord = w2.split("").reverse().join("");
      const q = "Coding-Decoding: Agar " + w1 + " ko " + code1 + " likha jata hai, to " + w2 + " ka code kya hoga?";
      const exp = stepsExp([
        "Step 1 (Kaise aur Kyun: " + code1 + " asal shabd " + w1 + " ka ulta hai, matlab code ulta likhne ka rule hai): " + w1 + " ulta = " + code1 + ".",
        "Step 2 (Kaise aur Kyun: wahi ulta wala rule " + w2 + " par lagayenge): " + w2.split("").join(" ") + " ko ulta likhne par " + ansWord + " banta hai."
      ], w2 + " ka code = " + ansWord + ".");
      return makeQuestion("Coding-Decoding", q, ansWord, [w2, shiftWord(ansWord, 1), shiftWord(ansWord, -1), code1], exp);
    }
    const sumOf = function (word) {
      return word.split("").reduce(function (acc, ch) { return acc + letterValue(ch); }, 0);
    };
    const sum1 = sumOf(w1);
    const ans = sumOf(w2);
    const perLetter = w2.split("").map(function (ch) { return ch + "=" + letterValue(ch); }).join(" + ");
    const q = "Coding-Decoding: Agar A=1, B=2, \u2026, Z=26 ke hisab se " + w1 + " ka code " + sum1 + " hai, to " + w2 + " ka code kya hoga?";
    const exp = stepsExp([
      "Step 1 (Kaise aur Kyun: code matlab har letter ki alphabet position (A=1 se Z=26) ka yog hai, isliye pehle " + w2 + " ke har letter ki value likhenge): " + perLetter + ".",
      "Step 2 (Kaise aur Kyun: saari values ko jodenge kyunki code yog hi hai): " + w2.split("").map(function (ch) { return letterValue(ch); }).join(" + ") + " = " + ans + "."
    ], w2 + " ka code = " + ans + ".");
    return makeQuestion("Coding-Decoding", q, fmt(ans), numDistractors(ans, [1, -1, w2.length, -w2.length]), exp);
  }

  const MATH_GENERATORS = [genBodmas, genPercentage, genProfitLoss, genRatio];
  const REASONING_GENERATORS = [genNumberSeries, genCoding];

  function generateInfiniteMathAndReasoning(subject, count) {
    let n = parseInt(count, 10);
    if (Number.isNaN(n) || n <= 0) n = 10;
    if (n > 50) n = 50;
    const s = String(subject == null ? "" : subject).toLowerCase();
    let gens;
    if (s.indexOf("reason") >= 0) {
      gens = REASONING_GENERATORS.slice();
    } else if (s.indexOf("math") >= 0 || s.indexOf("\u0917\u0923\u093f\u0924") >= 0) {
      gens = MATH_GENERATORS.slice();
    } else {
      gens = MATH_GENERATORS.concat(REASONING_GENERATORS);
    }
    const out = [];
    let queue = [];
    while (out.length < n) {
      if (!queue.length) queue = shuffle(gens);
      const gen = queue.pop();
      out.push(gen());
    }
    return out;
  }

  window.generateInfiniteMathAndReasoning = generateInfiniteMathAndReasoning;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = generateInfiniteMathAndReasoning;
  }
})();
