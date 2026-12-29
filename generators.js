/**
 * Bộ sinh đề Toán lớp 6 đầy đủ (Học kỳ 1 và Học kỳ 2) - Không viết tắt
 * Chương trình Toán Lớp 6
 * - 9 chuyên đề bao quát chương trình Toán lớp 6
 * - Toàn bộ câu hỏi, mẹo giải nhanh, gợi ý và lời giải viết đầy đủ tiếng Việt rõ ràng
 * - Hỗ trợ phân số tối giản, chẩn đoán nguyên nhân sai cụ thể theo đáp án học sinh nhập
 */

const GRADES = [
  { id: 6, label: 'Lớp 6', active: true, badge: 'Đang học' },
  { id: 7, label: 'Lớp 7', active: false, badge: 'Sắp cập nhật' },
  { id: 8, label: 'Lớp 8', active: false, badge: 'Sắp cập nhật' },
  { id: 9, label: 'Lớp 9', active: false, badge: 'Sắp cập nhật' }
];

const TOPICS = [
  {
    id: 'tim_x_mu2',
    name: 'Tìm x dạng lũy thừa và x² = a²',
    shortName: 'Tìm x dạng x² = a²',
    icon: '✖️',
    priority: 'Ưu tiên cao',
    color: '#e11d48',
    desc: 'Luyện trình bày đầy đủ cả 2 giá trị x = a và x = -a để không mất điểm đáng tiếc.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nTa có: x² = 25 = 5²\nTrường hợp 1: x = 5\nTrường hợp 2: x = -5\nVậy x = 5 hoặc x = -5.',
    smartMethod: {
      title: 'Phương pháp giải nhanh và không bao giờ thiếu giá trị của x',
      points: [
        'Bí quyết 1 (Mũ chẵn có 2 giá trị): Khi thấy x² = a² (với a lớn hơn 0), luôn bật phản xạ ghi ngay 2 nhánh: x = a hoặc x = -a (vì (-a)² cũng bằng a²).',
        'Bí quyết 2 (Nhớ nhanh bình phương từ 1 đến 15): 11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225 để nhẩm thật nhanh.',
        'Bí quyết 3 (Bài toán có dấu ngoặc): Xem cả cụm trong ngoặc (x - b) như một số lớn, tách thành 2 trường hợp bằng a và bằng -a rồi mới chuyển vế tìm x.'
      ]
    }
  },
  {
    id: 'so_nguyen_dau_am',
    name: 'Số nguyên, tính nhanh và dấu âm',
    shortName: 'Số nguyên và dấu âm',
    icon: '➖',
    priority: 'Cần cẩn thận',
    color: '#d97706',
    desc: 'Tính thông minh bằng ghép cặp số đối, đặt thừa số chung và tránh nhầm dấu âm.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nBước 1: Bỏ ngoặc đổi dấu: -12 + 8 - 5\nBước 2: Tính từ trái sang phải: -4 - 5 = -9.',
    smartMethod: {
      title: 'Phương pháp tính thông minh và quy tắc dấu trong 3 giây',
      points: [
        'Tính nhanh bằng ghép cặp: Gom các số đối nhau có tổng bằng 0 trước, hoặc gom các số cộng lại thành tròn chục, tròn trăm.',
        'Tính nhanh bằng đặt thừa số chung: Khi thấy a × b + a × c thì đặt a × (b + c) để trong ngoặc ra số tròn trăm.',
        'Quy tắc dấu nhân chia: Hai số cùng dấu cho kết quả dương (+), hai số khác dấu cho kết quả âm (-). Đặc biệt: (-a)² luôn dương, còn -a² luôn âm.'
      ]
    }
  },
  {
    id: 'thua_so_nguyen_to',
    name: 'Phân tích thừa số nguyên tố và Số nguyên tố',
    shortName: 'Thừa số nguyên tố',
    icon: '🔢',
    priority: 'Ưu tiên cao',
    color: '#2563eb',
    desc: 'Tách nhanh theo số 0 ở cuối, chia theo thứ tự nhỏ đến lớn và tìm số nguyên tố thỏa mãn điều kiện.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\n120 = 12 × 10 = (4 × 3) × (2 × 5) = 2 × 2 × 3 × 2 × 5 = 2³ × 3 × 5.',
    smartMethod: {
      title: 'Mẹo phân tích nhanh (Không cần chia mò)',
      points: [
        'Tách số 0 ở cuối trước: Thấy số có chữ số tận cùng là 0 thì tách ngay thành số nhân 10, mà 10 = 2 × 5. Ví dụ: 120 = 12 × 10 = (2² × 3) × (2 × 5) = 2³ × 3 × 5.',
        'Chia từ nhỏ đến lớn: Lần lượt thử chia cho 2 (số chẵn), rồi chia cho 3 (tổng các chữ số chia hết cho 3), rồi 5 (tận cùng là 0 hoặc 5), rồi 7, rồi 11.',
        'Tìm số nguyên tố p thỏa mãn điều kiện: Luôn thử p = 2 và p = 3 trước; với p lớn hơn 3 thì xét số dư khi chia cho 3 (dạng 3k + 1 hoặc 3k + 2).'
      ]
    }
  },
  {
    id: 'ucln_bcnn',
    name: 'Ước chung lớn nhất, Bội chung nhỏ nhất và Toán lời văn',
    shortName: 'Ước chung lớn nhất và Bội chung nhỏ nhất',
    icon: '🧩',
    priority: 'Ưu tiên cao',
    color: '#7c3aed',
    desc: 'Mẹo nhẩm nhanh Ước chung lớn nhất, Bội chung nhỏ nhất và nhận diện từ khóa trong bài toán lời văn.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nPhân tích hai số ra thừa số nguyên tố:\n24 = 2³ × 3\n36 = 2² × 3²\nChọn thừa số chung với số mũ nhỏ nhất: 2² × 3 = 12.',
    smartMethod: {
      title: 'Mẹo nhẩm nhanh và cách bắt từ khóa trong bài toán lời văn',
      points: [
        'Nhẩm nhanh trường hợp đặc biệt: Nếu số lớn chia hết cho số nhỏ thì Ước chung lớn nhất là số nhỏ, còn Bội chung nhỏ nhất là số lớn. Ví dụ: với 12 và 36 thì Ước chung lớn nhất là 12, Bội chung nhỏ nhất là 36.',
        'Cách nhớ quy tắc: Ước chung lớn nhất lấy thừa số CHUNG với số mũ NHỎ NHẤT. Bội chung nhỏ nhất lấy thừa số CHUNG và RIÊNG với số mũ LỚN NHẤT.',
        'Từ khóa bài toán lời văn: Thấy cụm "chia đều", "nhiều nhất", "lớn nhất" thì tìm Ước chung lớn nhất. Thấy cụm "cùng gặp lại", "ít nhất", "nhỏ nhất" thì tìm Bội chung nhỏ nhất.'
      ]
    }
  },
  {
    id: 'hinh_hoc_phang',
    name: 'Hình học trực quan: Hình bình hành, Hình chữ nhật, Hình thoi, Hình thang cân',
    shortName: 'Hình học trực quan',
    icon: '📐',
    priority: 'Trọng tâm',
    color: '#059669',
    desc: 'Tính chu vi, diện tích qua hình vẽ trực quan, bài toán ngược và bài toán thực tế.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nÁp dụng công thức: Diện tích hình bình hành = Đáy × Chiều cao\nThay số: 12 × 5 = 60 (xăng-ti-mét vuông).',
    smartMethod: {
      title: 'Bí quyết chọn đúng cạnh và giải nhanh các bài toán diện tích',
      points: [
        'Hình bình hành: Diện tích = Đáy × Chiều cao (đường vuông góc nét đứt). Tuyệt đối không nhân đáy với cạnh bên nằm nghiêng.',
        'Hình chữ nhật: Chu vi = 2 × (Chiều dài + Chiều rộng). Diện tích = Chiều dài × Chiều rộng. Nếu đề bài cho chu vi thì bước đầu tiên luôn chia đôi chu vi để tìm tổng Chiều dài + Chiều rộng.',
        'Hình thoi: Diện tích = (Đường chéo thứ nhất × Đường chéo thứ hai) chia cho 2. Hình thang cân: Diện tích = (Đáy lớn + Đáy nhỏ) × Chiều cao rồi chia cho 2.'
      ]
    }
  },
  {
    id: 'chia_het_chung_minh',
    name: 'Tính chất chia hết và Chứng minh chia hết',
    shortName: 'Chia hết và Chứng minh',
    icon: '💡',
    priority: 'Nâng điểm',
    color: '#0891b2',
    desc: 'Vận dụng dấu hiệu chia hết, tính chất chia hết của tổng và kỹ thuật nhóm số hạng để chứng minh.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nĐể số chia hết cho 5 thì chữ số tận cùng x là 0 hoặc 5.\nThử tổng các chữ số chia hết cho 3 để chọn giá trị x đúng.',
    smartMethod: {
      title: 'Chiến thuật giải nhanh và chứng minh chia hết',
      points: [
        'Tìm chữ số để chia hết cho nhiều số: Luôn xét dấu hiệu chia hết cho 2 hoặc 5 (chữ số tận cùng) trước, rồi mới xét tổng các chữ số (chia hết cho 3 hoặc 9).',
        'Chứng minh tổng các lũy thừa (ví dụ 2 + 2² + 2³ + 2⁴): Nhóm 2 hoặc 3 số hạng liên tiếp rồi đặt thừa số chung để xuất hiện nhân tử cần chia hết.',
        'Chứng minh cấu tạo số: Tách số có hai chữ số thành (10 × chữ số hàng chục) + (chữ số hàng đơn vị), rồi cộng hoặc trừ lại.'
      ]
    }
  },
  {
    id: 'so_tu_nhien_phep_tinh',
    name: 'Số tự nhiên, Tập hợp và Thứ tự thực hiện phép tính',
    shortName: 'Số tự nhiên và Tập hợp',
    icon: '🧮',
    priority: 'Chương trình Lớp 6',
    color: '#4f46e5',
    desc: 'Đếm số phần tử của tập hợp, tính nhanh ghép cặp tròn trăm/nghìn và thứ tự thực hiện phép tính.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nBước 1: Tính trong ngoặc tròn trước.\nBước 2: Tính lũy thừa, sau đó nhân chia.\nBước 3: Cuối cùng mới cộng trừ.',
    smartMethod: {
      title: 'Mẹo tính nhanh số tự nhiên và nhớ thứ tự phép tính',
      points: [
        'Đếm số tự nhiên liên tiếp từ số bé đến số lớn: Công thức là (Số lớn - Số bé) + 1. Đừng quên cộng thêm 1.',
        'Cặp số nhân đẹp cần thuộc lòng: 2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1000.',
        'Thứ tự thực hiện phép tính: Ngoặc tròn ( ) trước, rồi ngoặc vuông [ ], rồi ngoặc nhọn { }. Trong ngoặc làm Lũy thừa trước, rồi Nhân chia, cuối cùng Cộng trừ.'
      ]
    }
  },
  {
    id: 'phan_so_thap_phan',
    name: 'Phân số, Số thập phân và Tỉ số phần trăm',
    shortName: 'Phân số và Phần trăm',
    icon: '🥧',
    priority: 'Chương trình Lớp 6',
    color: '#db2777',
    desc: 'Rút gọn phân số tối giản, cộng trừ phân số khác mẫu, tìm giá trị phân số và bài toán giảm giá.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nTìm mẫu số chung của hai phân số.\nQuy đồng cả tử số và mẫu số rồi thực hiện phép cộng hoặc trừ.\nRút gọn kết quả về phân số tối giản.',
    smartMethod: {
      title: 'Mẹo làm nhanh phân số và tỉ số phần trăm',
      points: [
        'Rút gọn phân số tối giản: Chia cả tử số và mẫu số cho Ước chung lớn nhất của chúng. Kiểm tra lại xem tử và mẫu còn cùng chia hết cho 2, 3, 5 nào không.',
        'Cộng trừ phân số khác mẫu: Tìm mẫu chung bằng Bội chung nhỏ nhất của hai mẫu, quy đồng rồi mới cộng trừ phần tử số (giữ nguyên mẫu số).',
        'Tìm giá trị phân số của một số: Lấy số đó nhân với tử số rồi chia cho mẫu số. Với phần trăm: ví dụ 20% của số A bằng A × 20 rồi chia 100.'
      ]
    }
  },
  {
    id: 'hinh_hoc_doan_thang_goc',
    name: 'Điểm, Đường thẳng, Đoạn thẳng và Góc',
    shortName: 'Đoạn thẳng và Góc',
    icon: '📏',
    priority: 'Chương trình Lớp 6',
    color: '#0d9488',
    desc: 'Tính độ dài đoạn thẳng, trung điểm, nhận biết góc nhọn, góc vuông, góc tù, góc bẹt và tính số đo góc.',
    workPlaceholder: 'Ví dụ cách gõ bài làm:\nVì điểm M nằm giữa hai điểm A và B nên:\nAM + MB = AB\nThay số để tính độ dài đoạn thẳng còn lại.',
    smartMethod: {
      title: 'Mẹo nhớ nhanh kiến thức đoạn thẳng và góc',
      points: [
        'Điểm nằm giữa: Nếu điểm M nằm giữa A và B thì AM + MB = AB. Muốn tìm một đoạn nhỏ thì lấy cả đoạn lớn trừ đi đoạn nhỏ đã biết.',
        'Trung điểm của đoạn thẳng: Trung điểm M chia đoạn thẳng AB thành hai phần bằng nhau: AM = MB = AB chia cho 2.',
        'Phân loại góc: Nhỏ hơn 90 độ là góc nhọn; bằng 90 độ là góc vuông; lớn hơn 90 độ và nhỏ hơn 180 độ là góc tù; bằng 180 độ là góc bẹt.'
      ]
    }
  }
];

// --- Hàm hỗ trợ toán học ---
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function reduceFraction(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return { num: num / g, den: den / g };
}

function formatFraction(num, den) {
  const r = reduceFraction(num, den);
  return r.den === 1 ? `${r.num}` : `${r.num}/${r.den}`;
}

function primeFactorize(n) {
  const factors = {};
  let d = 2;
  let temp = n;
  while (d * d <= temp) {
    while (temp % d === 0) {
      factors[d] = (factors[d] || 0) + 1;
      temp /= d;
    }
    d++;
  }
  if (temp > 1) {
    factors[temp] = (factors[temp] || 0) + 1;
  }
  return factors;
}

function formatPrimeFactors(factors, sep = ' × ') {
  return Object.keys(factors)
    .map(Number)
    .sort((a, b) => a - b)
    .map((p) => (factors[p] === 1 ? `${p}` : `${p}^${factors[p]}`))
    .join(sep);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function normalizeText(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/x(?=\d)/g, '*')
    .replace(/\./g, '*');
}

function parseSetNumbers(userInput) {
  const raw = String(userInput || '')
    .trim()
    .replace(/x\s*=/gi, '')
    .replace(/hoặc|hay|và/gi, ';')
    .replace(/[{}()]/g, '');
  const parts = raw
    .split(/[;,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const nums = parts.map(Number);
  if (parts.length === 0 || nums.some(Number.isNaN)) return null;
  return nums;
}

function checkSetAnswer(userInput, expectedArray) {
  const userNums = parseSetNumbers(userInput);
  if (!userNums || userNums.length !== expectedArray.length) return false;
  const sortedUser = [...userNums].sort((a, b) => a - b);
  const sortedExp = [...expectedArray].sort((a, b) => a - b);
  return sortedUser.every((val, idx) => val === sortedExp[idx]);
}

function parseFraction(str) {
  const cleaned = String(str || '').trim().replace(/\s+/g, '');
  if (!cleaned) return null;
  const intMatch = cleaned.match(/^([+-]?\d+)$/);
  if (intMatch) {
    return { num: Number(intMatch[1]), den: 1 };
  }
  const fracMatch = cleaned.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (!fracMatch) return null;
  let num = Number(fracMatch[1]);
  let den = Number(fracMatch[2]);
  if (den === 0) return null;
  if (den < 0) {
    num = -num;
    den = -den;
  }
  return { num, den };
}

function checkFractionAnswer(userInput, expectedNum, expectedDen, requireSimplified = true) {
  const parsed = parseFraction(userInput);
  if (!parsed) return false;
  const exp = reduceFraction(expectedNum, expectedDen);
  const usr = reduceFraction(parsed.num, parsed.den);
  if (usr.num !== exp.num || usr.den !== exp.den) return false;
  if (requireSimplified) {
    return gcd(parsed.num, parsed.den) === 1;
  }
  return true;
}

function parseFactorization(userInput) {
  const norm = normalizeText(userInput);
  if (!norm) return { error: 'empty' };
  const parts = norm.split('*').filter(Boolean);
  const userFactors = {};
  const nonPrimes = [];
  for (const part of parts) {
    const match = part.match(/^(\d+)(?:\^(\d+))?$/);
    if (!match) return { error: 'format' };
    const base = Number(match[1]);
    const exp = match[2] ? Number(match[2]) : 1;
    if (exp < 1) return { error: 'format' };
    if (!isPrime(base)) nonPrimes.push(base);
    userFactors[base] = (userFactors[base] || 0) + exp;
  }
  return { userFactors, nonPrimes };
}

function checkFactorizationAnswer(userInput, expectedFactors) {
  const parsed = parseFactorization(userInput);
  if (parsed.error || parsed.nonPrimes.length > 0) return false;
  const userFactors = parsed.userFactors;
  const expKeys = Object.keys(expectedFactors).sort();
  const userKeys = Object.keys(userFactors).sort();
  if (expKeys.length !== userKeys.length) return false;
  return expKeys.every((k, i) => k === userKeys[i] && expectedFactors[k] === userFactors[k]);
}

/**
 * Chẩn đoán nguyên nhân sai cụ thể dựa trên đáp án học sinh vừa nhập hoặc chọn
 */
function diagnoseMistake(q, userAnswer) {
  if (q.type === 'set_numbers') {
    const nums = parseSetNumbers(userAnswer);
    if (!nums) {
      return 'Con nhập chưa đúng định dạng số. Khi bài toán có 2 đáp án, con hãy viết cách nhau bằng dấu chấm phẩy, ví dụ: 5; -5.';
    }
    if (nums.length === 1 && q.expectedSet.length === 2) {
      if (q.expectedSet.includes(nums[0])) {
        const missing = q.expectedSet.find((v) => v !== nums[0]);
        return `Con đã tìm đúng được 1 giá trị là ${nums[0]}, nhưng lại BỎ SÓT giá trị còn lại là ${missing}. Đây là lỗi rất hay gặp: mũ 2 luôn có cả giá trị âm và giá trị dương.`;
      }
      return `Con mới nhập 1 giá trị (${nums[0]}) và giá trị này chưa đúng. Con nhớ đưa về dạng bình phương rồi xét đủ 2 trường hợp dương và âm nhé.`;
    }
    if (nums.length === 2) {
      if (
        q.expectedSet[0] === -q.expectedSet[1] &&
        Math.abs(q.expectedSet[0]) > 2 &&
        nums.some((n) => n === (q.expectedSet[0] * q.expectedSet[0]) / 2)
      ) {
        return 'Con đã lấy số đó chia cho 2 thay vì tìm số nào nhân với chính nó (bình phương). Hãy nhớ: x² nghĩa là x × x chứ không phải 2 × x.';
      }
      return `Một hoặc cả hai giá trị con nhập (${nums.join('; ')}) chưa chính xác. Có thể con bị nhầm dấu khi chuyển vế ở một trong hai trường hợp.`;
    }
  }

  if (q.type === 'factorization') {
    const parsed = parseFactorization(userAnswer);
    if (parsed.error === 'format') {
      return 'Cách viết chưa đúng định dạng lũy thừa. Con hãy dùng dấu * hoặc dấu × cho phép nhân và dấu ^ cho số mũ (ví dụ: 2^2 * 3 * 5).';
    }
    if (parsed.nonPrimes && parsed.nonPrimes.length > 0) {
      return `Trong kết quả của con vẫn còn hợp số (${parsed.nonPrimes.join(', ')}) chưa phải là số nguyên tố. Con cần tách tiếp số ${parsed.nonPrimes[0]} thành tích các số nguyên tố nhỏ hơn.`;
    }
    return 'Các thừa số con viết đều là số nguyên tố nhưng tích của chúng chưa bằng số đề bài cho (có thể con bị nhầm số mũ hoặc thiếu thừa số).';
  }

  if (q.type === 'fraction') {
    const parsed = parseFraction(userAnswer);
    if (!parsed) {
      return 'Con hãy nhập phân số theo dạng tử số / mẫu số (ví dụ: 2/3 hoặc -3/4).';
    }
    const exp = reduceFraction(q.expectedNum, q.expectedDen);
    const usr = reduceFraction(parsed.num, parsed.den);
    if (usr.num === exp.num && usr.den === exp.den && gcd(parsed.num, parsed.den) > 1) {
      return `Phân số con viết (${parsed.num}/${parsed.den}) có giá trị bằng đáp án đúng nhưng CHƯA TỐI GIẢN. Con hãy chia cả tử số và mẫu số cho Ước chung lớn nhất là ${gcd(parsed.num, parsed.den)} nhé.`;
    }
    if (usr.num === -exp.num && usr.den === exp.den && exp.num !== 0) {
      return 'Con tính đúng phần số nhưng bị NHẦM DẤU (âm và dương). Con hãy kiểm tra lại dấu trừ ở tử số.';
    }
    if (usr.num === exp.den && usr.den === exp.num && exp.num !== 0) {
      return 'Con bị viết NGƯỢC tử số và mẫu số rồi. Hãy đặt tử số ở trước dấu gạch chéo và mẫu số ở sau dấu gạch chéo nhé.';
    }
    return `Phân số ${parsed.num}/${parsed.den} chưa đúng với kết quả ${formatFraction(exp.num, exp.den)}. Con hãy kiểm tra lại bước quy đồng mẫu số và rút gọn nhé.`;
  }

  if (q.type === 'number') {
    const val = Number(String(userAnswer || '').trim().replace(',', '.'));
    if (Number.isNaN(val)) return 'Đáp án ở ô này cần nhập là một con số.';
    if (val === -q.expectedNumber && q.expectedNumber !== 0) {
      return `Con tính đúng phần số (${Math.abs(q.expectedNumber)}) nhưng bị NHẦM DẤU (âm và dương). Hãy kiểm tra lại quy tắc dấu trừ trước ngoặc hoặc quy tắc nhân chia hai số cùng dấu, khác dấu.`;
    }
    if (q.trapValues) {
      for (const trap of q.trapValues) {
        if (val === trap.value) return trap.reason;
      }
    }
    return `Kết quả ${val} chưa khớp với đáp án đúng (${q.expectedNumber}). Con hãy xem kỹ hướng dẫn giải từng bước bên dưới để tìm chỗ nhầm nhé.`;
  }

  if (q.type === 'mcq') {
    if (q.mcqReasons && q.mcqReasons[userAnswer]) {
      return q.mcqReasons[userAnswer];
    }
    return 'Phương án con chọn mắc bẫy của đề bài. Con hãy đọc kỹ lời giải từng bước bên dưới để tránh lặp lại lỗi này nhé.';
  }

  return 'Con hãy xem kỹ hướng dẫn giải từng bước bên dưới để hiểu rõ chỗ sai nhé.';
}

// --- 1. TÌM X DẠNG LŨY THỪA VÀ x² = a² ---
function genTimXMu2(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 3) : difficulty === 'advanced' ? randInt(4, 5) : randInt(1, 5);

  if (mode === 1) {
    const a = randInt(2, 14);
    const sq = a * a;
    return {
      topicId: 'tim_x_mu2',
      difficulty: 'basic',
      type: 'set_numbers',
      expectedSet: [-a, a],
      placeholder: 'Nhập 2 giá trị, ví dụ: 5; -5',
      prompt: `Tìm số nguyên x, biết: x² = ${sq}`,
      smartTip: `Nhẩm nhanh: Số nào nhân với chính nó bằng ${sq}? Đó là ${a}, và số đối của nó là -${a}.`,
      hint: `Viết ${sq} = ${a}². Vì số mũ là số chẵn (mũ 2) nên x có 2 giá trị là ${a} và -${a}.`,
      solution: [
        `Ta có: x² = ${sq}`,
        `Nên x² = ${a}²`,
        `Suy ra: x = ${a} hoặc x = -${a}`,
        `Vậy x = ${a} hoặc x = -${a}.`
      ],
      note: `Lỗi hay gặp: Chỉ ghi x = ${a} mà quên mất x = -${a}.`
    };
  }

  if (mode === 2) {
    const a = randInt(3, 12);
    const c1 = `x² = ${a}² nên x = ${a} hoặc x = -${a}`;
    const w1 = `x² = ${a}² nên x = ${a}`;
    const w2 = `x² = ${a * a} nên x = ${a * a} chia 2 = ${(a * a) / 2}`;
    const w3 = `x² = ${a}² nên x = -${a}`;
    const options = shuffle([c1, w1, w2, w3]);
    const mcqReasons = {};
    mcqReasons[options.indexOf(w1)] = `Sai vì thiếu mất trường hợp x = -${a}. Với số nguyên x thì (-${a})² cũng bằng ${a * a}.`;
    mcqReasons[options.indexOf(w2)] = `Sai vì x² nghĩa là x × x chứ không phải 2 × x, nên không được chia cho 2.`;
    mcqReasons[options.indexOf(w3)] = `Sai vì thiếu mất trường hợp dương x = ${a}.`;

    return {
      topicId: 'tim_x_mu2',
      difficulty: 'basic',
      type: 'mcq',
      options,
      correctIndex: options.indexOf(c1),
      mcqReasons,
      prompt: `Chọn cách trình bày đúng và đầy đủ nhất khi giải bài toán: Tìm số nguyên x biết x² = ${a * a}`,
      smartTip: 'Luôn kiểm tra đủ 2 ý: đưa về bình phương a² và kết luận đủ cả "x = a hoặc x = -a".',
      hint: 'Với x² = a² (trong đó a lớn hơn 0), luôn phải kết luận cả giá trị dương và giá trị âm.',
      solution: [
        `Bước 1: Đưa về dạng lũy thừa cùng số mũ: x² = ${a}²`,
        `Bước 2: Xét đủ 2 trường hợp: x = ${a} hoặc x = -${a}`,
        `Bước 3: Kết luận: Vậy x = ${a} hoặc x = -${a}.`
      ],
      note: 'Trình bày đủ 2 trường hợp giúp con không bị trừ điểm trình bày.'
    };
  }

  if (mode === 3) {
    const isCube = pick([true, false]);
    if (isCube) {
      const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const cube = a * a * a;
      return {
        topicId: 'tim_x_mu2',
        difficulty: 'basic',
        type: 'number',
        expectedNumber: a,
        trapValues: [{ value: -a, reason: `Sai dấu. Lũy thừa bậc lẻ (mũ 3) giữ nguyên dấu: (${a})³ = ${cube}, còn (${-a})³ = ${-cube}.` }],
        placeholder: 'Nhập 1 giá trị của x...',
        prompt: `Tìm số nguyên x, biết: x³ = ${cube} (Chú ý: đây là số mũ lẻ)`,
        smartTip: 'Số mũ chẵn (x²) có 2 giá trị (+ và -), còn số mũ lẻ (x³) chỉ có duy nhất 1 giá trị cùng dấu với vế phải.',
        hint: `Tìm số nguyên mà nhân với chính nó 3 lần bằng ${cube}.`,
        solution: [
          `Ta có: x³ = ${cube} = (${a})³`,
          `Vì số mũ là 3 (số lẻ) nên chỉ có 1 giá trị: x = ${a}.`
        ],
        note: 'Phân biệt rõ: x² = a² có 2 giá trị, còn x³ = a³ chỉ có 1 giá trị.'
      };
    }
    const base = pick([2, 3]);
    const exp = randInt(3, 6);
    const val = Math.pow(base, exp);
    return {
      topicId: 'tim_x_mu2',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: exp,
      placeholder: 'Nhập số mũ x...',
      prompt: `Tìm số tự nhiên x, biết: ${base}ˣ = ${val}`,
      smartTip: `Đưa ${val} về lũy thừa cơ số ${base} bằng cách đếm số lần nhân số ${base}: ${base}¹ = ${base}, ${base}² = ${base * base}...`,
      hint: `Nhân liên tiếp số ${base} cho đến khi được ${val}.`,
      solution: [
        `Ta có: ${val} = ${base}^${exp}`,
        `Nên ${base}ˣ = ${base}^${exp}`,
        `Suy ra: x = ${exp}.`
      ],
      note: 'Khi hai lũy thừa bằng nhau và có cùng cơ số lớn hơn 1 thì hai số mũ bằng nhau.'
    };
  }

  if (mode === 4) {
    const a = randInt(2, 9);
    const b = randInt(1, 8);
    const sign = pick(['-', '+']);
    const x1 = sign === '-' ? b + a : a - b;
    const x2 = sign === '-' ? b - a : -a - b;
    return {
      topicId: 'tim_x_mu2',
      difficulty: 'advanced',
      type: 'set_numbers',
      expectedSet: [x1, x2],
      placeholder: 'Nhập 2 giá trị, ví dụ: 7; -3',
      prompt: `Tìm số nguyên x, biết: (x ${sign} ${b})² = ${a * a}`,
      smartTip: `Xem cả ngoặc (x ${sign} ${b}) là một số lớn: chia ngay thành 2 trường hợp bằng ${a} và bằng -${a}, rồi mới chuyển vế số ${b}.`,
      hint: `Viết ${a * a} = ${a}², suy ra x ${sign} ${b} = ${a} hoặc x ${sign} ${b} = -${a}.`,
      solution: [
        `Ta có: (x ${sign} ${b})² = ${a}²`,
        `Trường hợp 1: x ${sign} ${b} = ${a}, suy ra x = ${x1}`,
        `Trường hợp 2: x ${sign} ${b} = -${a}, suy ra x = ${x2}`,
        `Vậy x = ${Math.min(x1, x2)} hoặc x = ${Math.max(x1, x2)}.`
      ],
      note: 'Đừng quên đổi dấu khi chuyển vế ở cả 2 trường hợp.'
    };
  }

  const a = randInt(2, 7);
  const k = randInt(2, 4);
  const c = randInt(1, 10);
  const right = k * a * a + c;
  return {
    topicId: 'tim_x_mu2',
    difficulty: 'advanced',
    type: 'set_numbers',
    expectedSet: [-a, a],
    placeholder: 'Nhập 2 giá trị, ví dụ: 4; -4',
    prompt: `Tìm số nguyên x, biết: ${k} × x² + ${c} = ${right}`,
    smartTip: `Tìm riêng x² trước: Chuyển +${c} sang bên phải thành -${c}, chia cho ${k} để ra x², rồi mới tìm 2 giá trị của x.`,
    hint: `Tính ${k} × x² = ${right} - ${c}, sau đó chia cho ${k}.`,
    solution: [
      `${k} × x² = ${right} - ${c} = ${k * a * a}`,
      `x² = ${k * a * a} : ${k} = ${a * a} = ${a}²`,
      `Suy ra: x = ${a} hoặc x = -${a}.`
    ],
    note: 'Luôn tìm ra x² bằng bao nhiêu trước rồi mới tách thành 2 trường hợp.'
  };
}

// --- 2. SỐ NGUYÊN, TÍNH NHANH VÀ DẤU ÂM ---
function genSoNguyenDauAm(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 3) : difficulty === 'advanced' ? randInt(4, 5) : randInt(1, 5);

  if (mode === 1) {
    const a = randInt(5, 25);
    const b = randInt(5, 25);
    const c = randInt(3, 20);
    const ans = -a - -b + -c;
    return {
      topicId: 'so_nguyen_dau_am',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        { value: -a - b - c, reason: `Con bị nhầm dấu ở chỗ "- (-${b})". Hai dấu trừ đứng cạnh nhau phải đổi thành dấu cộng (+${b}), không phải dấu trừ.` },
        { value: -a + b + c, reason: `Con bị nhầm dấu ở chỗ "+ (-${c})". Cộng với số âm phải viết gọn là trừ ${c}, không phải cộng ${c}.` }
      ],
      placeholder: 'Nhập kết quả (có thể âm)...',
      prompt: `Tính giá trị biểu thức: (-${a}) - (-${b}) + (-${c})`,
      smartTip: 'Bước 1 luôn bỏ ngoặc trước: gặp "- (-)" đổi thành "+", gặp "+ (-)" đổi thành "-". Sau đó tính từ trái sang phải.',
      hint: `- (-${b}) = + ${b}; còn + (-${c}) = - ${c}.`,
      solution: [
        `(-${a}) - (-${b}) + (-${c})`,
        `= -${a} + ${b} - ${c}`,
        `= ${-a + b} - ${c} = ${ans}.`
      ],
      note: 'Hai dấu trừ đứng cạnh nhau "- (-b)" luôn biến thành dấu cộng "+ b".'
    };
  }

  if (mode === 2) {
    const k = pick([-15, -25, -12, 18, 24]);
    const b = randInt(23, 77);
    const c = 100 - b;
    const ans = k * 100;
    const kText = k < 0 ? `(${k})` : `${k}`;
    return {
      topicId: 'so_nguyen_dau_am',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      placeholder: 'Nhập kết quả tính nhanh...',
      prompt: `Tính nhanh (tính hợp lý): ${kText} × ${b} + ${kText} × ${c}`,
      smartTip: `Đừng nhân từng cặp cho mất thời gian. Đặt thừa số chung ${k} ra ngoài: ${kText} × (${b} + ${c}) = ${kText} × 100.`,
      hint: 'Áp dụng tính chất phân phối của phép nhân đối với phép cộng: a × b + a × c = a × (b + c).',
      solution: [
        `Đặt thừa số chung ${kText}:`,
        `= ${kText} × (${b} + ${c})`,
        `= ${kText} × 100 = ${ans}.`
      ],
      note: 'Thấy thừa số lặp lại ở các phép nhân thì đặt ra ngoài ngay để tính nhẩm thật nhanh.'
    };
  }

  if (mode === 3) {
    const a = randInt(120, 350);
    const b = randInt(25, 85);
    const c = randInt(10, 40);
    const ans = -c;
    return {
      topicId: 'so_nguyen_dau_am',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      placeholder: 'Nhập kết quả...',
      prompt: `Tính hợp lý: (-${a}) + ${b} + ${a} + (-${b + c})`,
      smartTip: `Nhóm hai số đối nhau (-${a}) + ${a} = 0 trước để biểu thức thật gọn.`,
      hint: `Dùng tính chất giao hoán và kết hợp: [(-${a}) + ${a}] + [${b} + (-${b + c})].`,
      solution: [
        `= [(-${a}) + ${a}] + [${b} - ${b + c}]`,
        `= 0 + (${-c}) = ${ans}.`
      ],
      note: 'Hai số đối nhau cộng lại luôn bằng 0.'
    };
  }

  if (mode === 4) {
    const a = randInt(2, 6);
    const b = randInt(2, 5);
    const ans = a * a - -(b * b);
    return {
      topicId: 'so_nguyen_dau_am',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        { value: -(a * a) + b * b, reason: `Con nhầm (-${a})² thành -${a * a}. Có ngoặc bao quanh dấu âm thì (-${a})² = (-${a}) × (-${a}) = +${a * a} (số dương).` },
        { value: a * a - b * b, reason: `Con nhầm dấu ở chỗ -(-${b}²). Vì -${b}² = -${b * b}, nên trừ đi nó sẽ thành +${b * b}.` }
      ],
      placeholder: 'Nhập kết quả...',
      prompt: `Tính cẩn thận: (-${a})² - (-${b}²)`,
      smartTip: 'Mẹo phân biệt: Có dấu ngoặc (-a)² thì kết quả dương. Không có dấu ngoặc -b² thì dấu trừ đứng ngoài nên kết quả âm.',
      hint: `(-${a})² = +${a * a}; còn -${b}² = -${b * b}.`,
      solution: [
        `(-${a})² = ${a * a}`,
        `-${b}² = -${b * b}, nên - (-${b}²) = +${b * b}`,
        `Kết quả: ${a * a} + ${b * b} = ${ans}.`
      ],
      note: 'Lỗi rất hay gặp: (-a)² luôn dương, còn -a² luôn âm.'
    };
  }

  const a = randInt(3, 9);
  const x = randInt(-12, -2);
  const b = randInt(5, 20);
  const right = -a * x + b;
  return {
    topicId: 'so_nguyen_dau_am',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: x,
    trapValues: [
      { value: -x, reason: `Con bị sai dấu khi chia cho -${a}. Hãy nhớ: số dương chia số âm cho kết quả âm.` }
    ],
    placeholder: 'Nhập giá trị của x...',
    prompt: `Tìm số nguyên x, biết: -${a} × x + ${b} = ${right}`,
    smartTip: `Chuyển +${b} sang bên phải đổi thành -${b}, rồi lấy kết quả chia cho -${a} (nhớ quy tắc hai số khác dấu ra số âm).`,
    hint: `-${a} × x = ${right} - ${b}.`,
    solution: [
      `-${a} × x = ${right} - ${b} = ${right - b}`,
      `x = ${right - b} : (-${a})`,
      `x = ${x}.`
    ],
    note: `Mẹo kiểm tra: Thay x = ${x} ngược lại vào đề bài xem hai vế có bằng nhau không.`
  };
}

// --- 3. PHÂN TÍCH THỪA SỐ NGUYÊN TỐ VÀ SỐ NGUYÊN TỐ ---
function genThuaSoNguyenTo(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 4) : randInt(1, 4);

  if (mode === 1) {
    const pool = [36, 48, 60, 72, 84, 90, 108, 120, 140, 150, 180, 210, 225, 252, 300, 360, 420];
    const n = pick(pool);
    const factors = primeFactorize(n);
    const formatted = formatPrimeFactors(factors, ' × ');
    return {
      topicId: 'thua_so_nguyen_to',
      difficulty: 'basic',
      type: 'factorization',
      expectedFactors: factors,
      placeholder: 'Ví dụ: 2^2 * 3 * 5',
      prompt: `Phân tích số ${n} ra thừa số nguyên tố (viết dạng lũy thừa, dùng dấu * hoặc × và dấu ^):`,
      smartTip: n % 10 === 0
        ? `Số ${n} có chữ số tận cùng là 0 nên tách ngay ${n} = ${n / 10} × 10 = ${n / 10} × (2 × 5) rồi tách tiếp số ${n / 10} cho thật nhanh.`
        : `Chia số ${n} lần lượt cho các số nguyên tố từ nhỏ đến lớn: 2, rồi 3, rồi 5, rồi 7 cho đến khi thương bằng 1.`,
      hint: `Chia liên tiếp số ${n} cho 2, 3, 5, 7...`,
      solution: [
        `Chia liên tiếp số ${n} cho các số nguyên tố nhỏ nhất:`,
        `${n} = ${formatted}.`
      ],
      note: 'Chỉ dừng lại khi tất cả các cơ số đều là số nguyên tố (2, 3, 5, 7, 11...).'
    };
  }

  if (mode === 2) {
    const n = pick([24, 30, 36, 40, 45, 50, 60]);
    const factors = primeFactorize(n);
    const primeCount = Object.keys(factors).length;
    return {
      topicId: 'thua_so_nguyen_to',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: primeCount,
      placeholder: 'Nhập số lượng ước nguyên tố...',
      prompt: `Số ${n} có bao nhiêu ước là số nguyên tố?`,
      smartTip: `Phân tích số ${n} ra thừa số nguyên tố rồi đếm số cơ số khác nhau (không đếm số mũ).`,
      hint: `Phân tích ${n} = ${formatPrimeFactors(factors, ' × ')}. Có mấy cơ số nguyên tố?`,
      solution: [
        `Ta có: ${n} = ${formatPrimeFactors(factors, ' × ')}`,
        `Các ước nguyên tố của ${n} là: ${Object.keys(factors).join(', ')}.`,
        `Vậy có ${primeCount} ước nguyên tố.`
      ],
      note: 'Đếm số ước nguyên tố chính là đếm số cơ số sau khi phân tích ra thừa số nguyên tố.'
    };
  }

  if (mode === 3) {
    const puzzles = [
      {
        q: 'Tìm số nguyên tố p sao cho p + 2 và p + 4 đều là số nguyên tố.',
        ans: 3,
        tip: 'Thử p = 2 và p = 3 trước. Với p lớn hơn 3, p chia 3 dư 1 hoặc dư 2 nên một trong hai số (p + 2) hoặc (p + 4) chắc chắn chia hết cho 3.',
        hint: 'Thử các số nguyên tố nhỏ: p = 2, p = 3...',
        sol: [
          'Với p = 2: p + 2 = 4 (là hợp số nên loại).',
          'Với p = 3: p + 2 = 5 (số nguyên tố), p + 4 = 7 (số nguyên tố). Thỏa mãn.',
          'Với p lớn hơn 3: p có dạng 3k + 1 hoặc 3k + 2 thì một trong hai số p + 2 hoặc p + 4 chia hết cho 3 và lớn hơn 3 nên loại.',
          'Vậy p = 3.'
        ]
      },
      {
        q: 'Tìm số nguyên tố p sao cho p + 10 và p + 14 đều là số nguyên tố.',
        ans: 3,
        tip: 'Thử p = 2 (loại vì p + 10 = 12 là số chẵn), thử p = 3 (ra 13 và 17 đều là số nguyên tố). Với p lớn hơn 3 luôn có một số chia hết cho 3.',
        hint: 'Thử lần lượt p = 2, p = 3, rồi xét số dư khi chia cho 3.',
        sol: [
          'Với p = 2: p + 10 = 12 (là hợp số nên loại).',
          'Với p = 3: p + 10 = 13 (số nguyên tố), p + 14 = 17 (số nguyên tố). Thỏa mãn.',
          'Vậy p = 3.'
        ]
      },
      {
        q: 'Tìm chữ số a để số có hai chữ số 4a (chữ số hàng chục là 4, hàng đơn vị là a) là số nguyên tố lớn nhất có thể.',
        ans: 7,
        tip: 'Loại ngay số chẵn và số tận cùng là 5. Chỉ cần thử 49 (bằng 7 × 7 nên loại) rồi đến 47 là số nguyên tố lớn nhất.',
        hint: 'Kiểm tra các số lẻ từ 49 lùi xuống: 49, 47, 43, 41.',
        sol: [
          '49 chia hết cho 7 (là hợp số).',
          '47 là số nguyên tố và lớn nhất trong các số từ 40 đến 49, nên a = 7.'
        ]
      }
    ];
    const puz = pick(puzzles);
    return {
      topicId: 'thua_so_nguyen_to',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: puz.ans,
      placeholder: 'Nhập một số...',
      prompt: puz.q,
      smartTip: puz.tip,
      hint: puz.hint,
      solution: puz.sol,
      note: 'Số 2 là số nguyên tố chẵn duy nhất; số 0 và số 1 không phải số nguyên tố.'
    };
  }

  const a = pick([2, 3]);
  const b = pick([5, 7]);
  const e1 = randInt(2, 4);
  const e2 = randInt(1, 2);
  const n = Math.pow(a, e1) * Math.pow(b, e2);
  const bPowText = e2 === 1 ? `${b}` : `${b}^${e2}`;
  return {
    topicId: 'thua_so_nguyen_to',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: e1,
    placeholder: 'Nhập số mũ x...',
    prompt: `Khi phân tích số ${n} ra thừa số nguyên tố ta được ${a}ˣ × ${bPowText}. Tìm số tự nhiên x.`,
    smartTip: `Lấy ${n} chia ngay cho ${Math.pow(b, e2)} để còn lại ${a}ˣ, rồi nhẩm xem số ${a} nhân với nhau mấy lần thì ra kết quả đó.`,
    hint: `Chia số ${n} cho ${Math.pow(b, e2)}.`,
    solution: [
      `${n} : ${Math.pow(b, e2)} = ${Math.pow(a, e1)}`,
      `Ta có ${Math.pow(a, e1)} = ${a}^${e1}, suy ra x = ${e1}.`
    ],
    note: 'Nắm vững các lũy thừa quen thuộc của 2 (2, 4, 8, 16, 32) và của 3 (3, 9, 27, 81).'
  };
}

// --- 4. ƯỚC CHUNG LỚN NHẤT, BỘI CHUNG NHỎ NHẤT VÀ TOÁN LỜI VĂN ---
function genUclnBcnn(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 5) : randInt(1, 5);

  if (mode === 1) {
    const k = pick([4, 6, 8, 9, 12, 15]);
    const m1 = pick([2, 3, 5]);
    const m2 = pick([4, 7, 11].filter((x) => gcd(x, m1) === 1));
    const a = k * m1;
    const b = k * m2;
    const ans = gcd(a, b);
    const lcmVal = lcm(a, b);
    return {
      topicId: 'ucln_bcnn',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        { value: lcmVal, reason: `Con tìm nhầm sang Bội chung nhỏ nhất của ${a} và ${b} (là ${lcmVal}). Đề bài hỏi Ước chung lớn nhất, nên kết quả phải nhỏ hơn hoặc bằng ${Math.min(a, b)}.` }
      ],
      placeholder: 'Nhập Ước chung lớn nhất...',
      prompt: `Tìm Ước chung lớn nhất của hai số ${a} và ${b}.`,
      smartTip: `Mẹo kiểm tra nhanh: Ước chung lớn nhất luôn nhỏ hơn hoặc bằng số nhỏ nhất (${Math.min(a, b)}). Chọn thừa số chung với số mũ nhỏ nhất.`,
      hint: `Phân tích ${a} và ${b} ra thừa số nguyên tố, rồi chọn thừa số chung với số mũ nhỏ nhất.`,
      solution: [
        `${a} = ${formatPrimeFactors(primeFactorize(a), ' × ')}`,
        `${b} = ${formatPrimeFactors(primeFactorize(b), ' × ')}`,
        `Ước chung lớn nhất của ${a} và ${b} là ${ans}.`
      ],
      note: 'Ước chung lớn nhất lấy thừa số chung, số mũ nhỏ nhất.'
    };
  }

  if (mode === 2) {
    const a = pick([12, 15, 18, 20, 24]);
    const b = pick([16, 20, 24, 30, 36].filter((x) => x !== a));
    const ans = lcm(a, b);
    const gcdVal = gcd(a, b);
    return {
      topicId: 'ucln_bcnn',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        { value: gcdVal, reason: `Con tìm nhầm sang Ước chung lớn nhất của ${a} và ${b} (là ${gcdVal}). Đề bài hỏi Bội chung nhỏ nhất, nên kết quả phải lớn hơn hoặc bằng ${Math.max(a, b)}.` }
      ],
      placeholder: 'Nhập Bội chung nhỏ nhất...',
      prompt: `Tìm Bội chung nhỏ nhất của hai số ${a} và ${b}.`,
      smartTip: `Mẹo nhẩm Bội chung nhỏ nhất: Lấy số lớn (${Math.max(a, b)}) nhân dần với 1, 2, 3... cho đến khi gặp số chia hết cho ${Math.min(a, b)}.`,
      hint: 'Phân tích ra thừa số nguyên tố, chọn thừa số chung và riêng với số mũ lớn nhất.',
      solution: [
        `${a} = ${formatPrimeFactors(primeFactorize(a), ' × ')}`,
        `${b} = ${formatPrimeFactors(primeFactorize(b), ' × ')}`,
        `Bội chung nhỏ nhất của ${a} và ${b} là ${ans}.`
      ],
      note: 'Bội chung nhỏ nhất lấy thừa số chung và riêng, số mũ lớn nhất.'
    };
  }

  if (mode === 3) {
    const k = pick([6, 8, 10, 12]);
    const a = k * 2;
    const b = k * 3;
    const c = k * 5;
    const ans = gcd(gcd(a, b), c);
    return {
      topicId: 'ucln_bcnn',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: ans,
      placeholder: 'Nhập Ước chung lớn nhất...',
      prompt: `Tìm Ước chung lớn nhất của ba số ${a}, ${b} và ${c}.`,
      smartTip: 'Ước chung lớn nhất của 3 số là tích các thừa số nguyên tố có mặt ở cả 3 số với số mũ nhỏ nhất.',
      hint: `Phân tích cả ${a}, ${b}, ${c} ra thừa số nguyên tố rồi tìm phần chung của cả 3 số.`,
      solution: [
        `${a} = ${formatPrimeFactors(primeFactorize(a), ' × ')}`,
        `${b} = ${formatPrimeFactors(primeFactorize(b), ' × ')}`,
        `${c} = ${formatPrimeFactors(primeFactorize(c), ' × ')}`,
        `Ước chung lớn nhất của ${a}, ${b} và ${c} là ${ans}.`
      ],
      note: 'Với 3 số, thừa số chung phải có mặt ở tất cả cả 3 số.'
    };
  }

  if (mode === 4) {
    const groups = pick([6, 8, 9, 12, 15]);
    const boys = groups * pick([2, 3, 5]);
    const girls = groups * pick([3, 4, 7].filter((x) => gcd(x, boys / groups) === 1));
    const realGcd = gcd(boys, girls);
    return {
      topicId: 'ucln_bcnn',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: realGcd,
      placeholder: 'Nhập số phần thưởng...',
      prompt: `Cô giáo muốn chia ${boys} quyển vở và ${girls} chiếc bút thành các phần thưởng như nhau (mỗi phần đều có vở và bút). Hỏi có thể chia được nhiều nhất bao nhiêu phần thưởng?`,
      smartTip: 'Bắt từ khóa: "chia đều" và "nhiều nhất" nên số phần thưởng chính là Ước chung lớn nhất của hai số.',
      hint: `Tìm Ước chung lớn nhất của ${boys} và ${girls}.`,
      solution: [
        'Gọi số phần thưởng nhiều nhất là x (x là số tự nhiên khác 0).',
        `Vì ${boys} chia hết cho x, ${girls} chia hết cho x và x lớn nhất nên x là Ước chung lớn nhất của ${boys} và ${girls}.`,
        `${boys} = ${formatPrimeFactors(primeFactorize(boys), ' × ')}`,
        `${girls} = ${formatPrimeFactors(primeFactorize(girls), ' × ')}`,
        `Suy ra: x = ${realGcd} (phần thưởng).`
      ],
      note: 'Gặp từ khóa "chia đều thành nhiều nhất" thì nghĩ ngay đến Ước chung lớn nhất.'
    };
  }

  const d1 = pick([4, 6, 8, 10]);
  const d2 = pick([5, 6, 9, 12].filter((x) => x !== d1));
  const ans = lcm(d1, d2);
  return {
    topicId: 'ucln_bcnn',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: ans,
    placeholder: 'Nhập số ngày...',
    prompt: `Bạn Lan trực nhật cứ ${d1} ngày một lần, bạn Minh cứ ${d2} ngày một lần. Hôm nay hai bạn cùng trực nhật. Hỏi sau ít nhất bao nhiêu ngày nữa thì hai bạn lại cùng trực nhật với nhau?`,
    smartTip: 'Bắt từ khóa: "cùng gặp lại" và "ít nhất" nên số ngày chính là Bội chung nhỏ nhất của hai số.',
    hint: `Tìm Bội chung nhỏ nhất của ${d1} và ${d2}.`,
    solution: [
      'Gọi số ngày ít nhất để hai bạn lại cùng trực nhật là x (x là số tự nhiên khác 0).',
      `Vì x chia hết cho ${d1}, x chia hết cho ${d2} và x nhỏ nhất nên x là Bội chung nhỏ nhất của ${d1} và ${d2}.`,
      `Suy ra: x = ${ans} (ngày).`
    ],
    note: 'Gặp từ khóa "cùng gặp lại ít nhất sau..." thì nghĩ ngay đến Bội chung nhỏ nhất.'
  };
}

// --- 5. HÌNH HỌC TRỰC QUAN: HÌNH BÌNH HÀNH, HÌNH CHỮ NHẬT, HÌNH THOI, HÌNH THANG CÂN ---
function svgParallelogram(base, height, side) {
  return `
    <svg viewBox="0 0 360 150" class="geo-svg" aria-label="Hình bình hành">
      <polygon points="75,26 275,26 230,115 30,115" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="75" y1="26" x2="75" y2="115" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <polyline points="75,105 85,105 85,115" fill="none" stroke="#e11d48" stroke-width="1.5"/>
      <text x="68" y="138" font-size="12" font-weight="700" fill="#1e293b">Đáy = ${base} xăng-ti-mét</text>
      <text x="82" y="75" font-size="12" font-weight="700" fill="#e11d48">Cao = ${height} xăng-ti-mét</text>
      ${side ? `<text x="258" y="75" font-size="11.5" font-weight="600" fill="#475569">Bên = ${side}</text>` : ''}
    </svg>
  `;
}

function svgRectangle(length, width) {
  return `
    <svg viewBox="0 0 360 140" class="geo-svg" aria-label="Hình chữ nhật">
      <rect x="40" y="24" width="180" height="80" fill="#d1fae5" stroke="#059669" stroke-width="2.5" rx="2"/>
      <text x="72" y="126" font-size="12" font-weight="700" fill="#1e293b">Chiều dài = ${length} mét</text>
      <text x="228" y="68" font-size="12" font-weight="700" fill="#059669">Rộng = ${width} mét</text>
    </svg>
  `;
}

function svgRhombus(d1, d2) {
  return `
    <svg viewBox="0 0 340 155" class="geo-svg" aria-label="Hình thoi">
      <polygon points="170,18 275,75 170,132 65,75" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
      <line x1="65" y1="75" x2="275" y2="75" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="170" y1="18" x2="170" y2="132" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="176" y="45" font-size="12" font-weight="700" fill="#2563eb">Đường chéo dọc = ${d2}</text>
      <text x="92" y="92" font-size="12" font-weight="700" fill="#e11d48">Đường chéo ngang = ${d1}</text>
    </svg>
  `;
}

function svgTrapezoid(a, b, h) {
  return `
    <svg viewBox="0 0 360 155" class="geo-svg" aria-label="Hình thang cân">
      <polygon points="105,30 245,30 295,118 55,118" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <line x1="105" y1="30" x2="105" y2="118" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <polyline points="105,108 115,108 115,118" fill="none" stroke="#e11d48" stroke-width="1.5"/>
      <text x="118" y="22" font-size="12" font-weight="700" fill="#92400e">Đáy nhỏ = ${b} xăng-ti-mét</text>
      <text x="112" y="139" font-size="12" font-weight="700" fill="#1e293b">Đáy lớn = ${a} xăng-ti-mét</text>
      <text x="112" y="78" font-size="12" font-weight="700" fill="#e11d48">Cao = ${h}</text>
    </svg>
  `;
}

function genHinhHocPhang(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 3) : difficulty === 'advanced' ? randInt(4, 7) : randInt(1, 7);

  if (mode === 1) {
    const a = randInt(8, 20);
    const h = randInt(4, 12);
    const side = h + randInt(2, 5);
    const area = a * h;
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: area,
      trapValues: [
        { value: a * side, reason: `Con nhân nhầm độ dài đáy (${a}) với cạnh bên (${side}). Diện tích hình bình hành phải lấy Đáy × Chiều cao vuông góc (${h}).` },
        { value: 2 * (a + side), reason: 'Con tính nhầm sang Chu vi hình bình hành. Đề bài hỏi Diện tích (Đáy × Chiều cao).' }
      ],
      placeholder: 'Nhập diện tích (xăng-ti-mét vuông)...',
      svg: svgParallelogram(a, h, side),
      prompt: `Tính diện tích hình bình hành có độ dài đáy bằng ${a} xăng-ti-mét, chiều cao bằng ${h} xăng-ti-mét và cạnh bên bằng ${side} xăng-ti-mét (đơn vị: xăng-ti-mét vuông).`,
      smartTip: `Bỏ qua số gây nhiễu là cạnh bên ${side} xăng-ti-mét. Chỉ lấy Đáy (${a}) × Chiều cao vuông góc (${h}).`,
      hint: 'Diện tích hình bình hành = Đáy × Chiều cao.',
      solution: [
        'Diện tích hình bình hành = Đáy × Chiều cao',
        `Thay số: ${a} × ${h} = ${area} (xăng-ti-mét vuông).`
      ],
      note: 'Cạnh bên chỉ dùng để tính chu vi, không dùng để tính diện tích hình bình hành.'
    };
  }

  if (mode === 2) {
    const l = randInt(10, 25);
    const w = randInt(5, l - 2);
    const askPerimeter = pick([true, false]);
    const ans = askPerimeter ? 2 * (l + w) : l * w;
    const other = askPerimeter ? l * w : 2 * (l + w);
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        {
          value: other,
          reason: askPerimeter
            ? `Con tính nhầm sang Diện tích (${l} × ${w}). Chu vi là 2 × (Chiều dài + Chiều rộng).`
            : `Con tính nhầm sang Chu vi (2 × (${l} + ${w})). Diện tích là Chiều dài × Chiều rộng.`
        }
      ],
      placeholder: askPerimeter ? 'Nhập chu vi (mét)...' : 'Nhập diện tích (mét vuông)...',
      svg: svgRectangle(l, w),
      prompt: `Một mảnh vườn hình chữ nhật có chiều dài ${l} mét và chiều rộng ${w} mét. Tính ${askPerimeter ? 'chu vi (mét)' : 'diện tích (mét vuông)'} của mảnh vườn.`,
      smartTip: askPerimeter ? 'Tính nhanh: Cộng chiều dài với chiều rộng trước rồi nhân với 2.' : 'Diện tích = Chiều dài × Chiều rộng.',
      hint: askPerimeter ? 'Chu vi hình chữ nhật = 2 × (Chiều dài + Chiều rộng).' : 'Diện tích hình chữ nhật = Chiều dài × Chiều rộng.',
      solution: [
        askPerimeter
          ? `Chu vi hình chữ nhật = 2 × (${l} + ${w}) = ${ans} (mét).`
          : `Diện tích hình chữ nhật = ${l} × ${w} = ${ans} (mét vuông).`
      ],
      note: 'Đọc kỹ đề bài xem hỏi Chu vi hay Diện tích để không dùng nhầm công thức.'
    };
  }

  if (mode === 3) {
    const d1 = pick([8, 10, 12, 14, 16, 18]);
    const d2 = pick([6, 8, 10, 12, 14]);
    const area = (d1 * d2) / 2;
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: area,
      trapValues: [
        { value: d1 * d2, reason: `Con quên chia cho 2 rồi. Diện tích hình thoi bằng (Đường chéo 1 × Đường chéo 2) chia cho 2, tức là ${d1 * d2} : 2 = ${area}.` }
      ],
      placeholder: 'Nhập diện tích hình thoi...',
      svg: svgRhombus(d1, d2),
      prompt: `Tính diện tích hình thoi có độ dài hai đường chéo lần lượt là ${d1} xăng-ti-mét và ${d2} xăng-ti-mét (đơn vị: xăng-ti-mét vuông).`,
      smartTip: `Mẹo tính nhẩm nhanh: Chia đôi một số chẵn trước (${d1} : 2 = ${d1 / 2}), rồi nhân với ${d2} là ra ngay.`,
      hint: 'Diện tích hình thoi = (Đường chéo thứ nhất × Đường chéo thứ hai) : 2.',
      solution: [
        'Diện tích hình thoi = (Đường chéo thứ nhất × Đường chéo thứ hai) : 2',
        `Thay số: (${d1} × ${d2}) : 2 = ${area} (xăng-ti-mét vuông).`
      ],
      note: 'Luôn nhớ chia cho 2 khi tính diện tích hình thoi.'
    };
  }

  if (mode === 4) {
    const h = randInt(5, 12);
    const a = randInt(8, 22);
    const area = a * h;
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: h,
      placeholder: 'Nhập chiều cao (xăng-ti-mét)...',
      prompt: `Một hình bình hành có diện tích bằng ${area} xăng-ti-mét vuông và độ dài đáy là ${a} xăng-ti-mét. Tính chiều cao tương ứng của hình bình hành đó (xăng-ti-mét).`,
      smartTip: 'Bài toán ngược: Khi biết diện tích và độ dài đáy thì chỉ cần lấy Diện tích chia cho Độ dài đáy.',
      hint: 'Chiều cao = Diện tích : Độ dài đáy.',
      solution: [
        'Chiều cao của hình bình hành là:',
        `${area} : ${a} = ${h} (xăng-ti-mét).`
      ],
      note: 'Biết diện tích và một kích thước thì làm phép chia.'
    };
  }

  if (mode === 5) {
    const w = randInt(6, 12);
    const l = w + randInt(4, 10);
    const perim = 2 * (l + w);
    const area = l * w;
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: area,
      placeholder: 'Nhập diện tích (mét vuông)...',
      prompt: `Một sân chơi hình chữ nhật có chu vi là ${perim} mét, chiều dài hơn chiều rộng ${l - w} mét. Tính diện tích sân chơi đó (mét vuông).`,
      smartTip: 'Bước 1: Chia đôi chu vi để ra Tổng (Chiều dài + Chiều rộng). Bước 2: Dùng công thức Tổng và Hiệu để tìm chiều dài và chiều rộng.',
      hint: `Nửa chu vi = ${perim} : 2 = ${l + w} mét.`,
      solution: [
        `Nửa chu vi (Chiều dài + Chiều rộng) = ${perim} : 2 = ${l + w} (mét).`,
        `Chiều dài = (${l + w} + ${l - w}) : 2 = ${l} (mét).`,
        `Chiều rộng = ${l + w} - ${l} = ${w} (mét).`,
        `Diện tích = ${l} × ${w} = ${area} (mét vuông).`
      ],
      note: 'Nhớ chia đôi chu vi trước khi tìm chiều dài và chiều rộng.'
    };
  }

  if (mode === 6) {
    const a = randInt(10, 20);
    const h = randInt(6, 12);
    const kgPerSqm = pick([2, 3, 5]);
    const area = a * h;
    const totalKg = area * kgPerSqm;
    return {
      topicId: 'hinh_hoc_phang',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: totalKg,
      trapValues: [
        { value: area, reason: `Con mới tính ra Diện tích (${area} mét vuông) chứ chưa nhân với ${kgPerSqm} ki-lô-gam trên mỗi mét vuông.` }
      ],
      placeholder: 'Nhập số ki-lô-gam rau...',
      prompt: `Một thửa ruộng hình bình hành có độ dài đáy ${a} mét, chiều cao ${h} mét. Biết mỗi mét vuông thu hoạch được ${kgPerSqm} ki-lô-gam rau. Hỏi cả thửa ruộng thu hoạch được bao nhiêu ki-lô-gam rau?`,
      smartTip: 'Làm 2 bước gọn: Bước 1 tính diện tích (Đáy × Chiều cao), bước 2 nhân diện tích với sản lượng trên mỗi mét vuông.',
      hint: `Tính diện tích hình bình hành trước, sau đó nhân với ${kgPerSqm}.`,
      solution: [
        `Diện tích thửa ruộng là: ${a} × ${h} = ${area} (mét vuông).`,
        `Số ki-lô-gam rau thu hoạch được là: ${area} × ${kgPerSqm} = ${totalKg} (ki-lô-gam).`
      ],
      note: 'Đọc kỹ câu hỏi cuối cùng của bài toán thực tế để không dừng lại ở bước tính diện tích.'
    };
  }

  // mode 7: Diện tích hình thang cân
  const b = randInt(6, 12);
  const a = b + randInt(4, 10);
  const h = pick([4, 6, 8, 10]);
  const area = ((a + b) * h) / 2;
  return {
    topicId: 'hinh_hoc_phang',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: area,
    trapValues: [
      { value: (a + b) * h, reason: `Con quên chia cho 2 rồi. Diện tích hình thang cân là (Đáy lớn + Đáy nhỏ) × Chiều cao rồi chia cho 2.` }
    ],
    placeholder: 'Nhập diện tích hình thang cân...',
    svg: svgTrapezoid(a, b, h),
    prompt: `Một hình thang cân có đáy lớn dài ${a} xăng-ti-mét, đáy nhỏ dài ${b} xăng-ti-mét và chiều cao là ${h} xăng-ti-mét. Tính diện tích hình thang cân đó (xăng-ti-mét vuông).`,
    smartTip: `Tính nhanh: Cộng hai đáy trước (${a} + ${b} = ${a + b}), rồi nhân với nửa chiều cao (${h} : 2 = ${h / 2}).`,
    hint: 'Diện tích hình thang cân = (Đáy lớn + Đáy nhỏ) × Chiều cao : 2.',
    solution: [
      `Tổng hai đáy là: ${a} + ${b} = ${a + b} (xăng-ti-mét).`,
      `Diện tích hình thang cân là: (${a + b} × ${h}) : 2 = ${area} (xăng-ti-mét vuông).`
    ],
    note: 'Nhớ cộng hai đáy trước rồi nhân chiều cao, cuối cùng chia cho 2.'
  };
}

// --- 6. TÍNH CHẤT CHIA HẾT VÀ CHỨNG MINH ---
function genChiaHetChungMinh(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 4) : randInt(1, 4);

  if (mode === 1) {
    const d1 = pick([1, 2, 4, 5, 7, 8]);
    const d2 = pick([1, 3, 4, 6]);
    const sum = d1 + d2;
    const ans = (sum + 0) % 3 === 0 ? 0 : (sum + 5) % 3 === 0 ? 5 : null;
    if (ans !== null) {
      return {
        topicId: 'chia_het_chung_minh',
        difficulty: 'basic',
        type: 'number',
        expectedNumber: ans,
        placeholder: 'Nhập chữ số x...',
        prompt: `Tìm chữ số x (từ 0 đến 9) để số có ba chữ số ${d1}${d2}x chia hết cho cả 3 và 5.`,
        smartTip: 'Xét chia hết cho 5 trước: x chỉ có thể là 0 hoặc 5. Thử nhanh 2 số này vào tổng các chữ số để xem số nào chia hết cho 3.',
        hint: 'Số chia hết cho 5 thì chữ số tận cùng x phải là 0 hoặc 5.',
        solution: [
          `Để số ${d1}${d2}x chia hết cho 5 thì x = 0 hoặc x = 5.`,
          `Thử tổng các chữ số (${d1} + ${d2} + x) chia hết cho 3, ta được x = ${ans}.`
        ],
        note: 'Luôn xét dấu hiệu chia hết cho 2 hoặc 5 (chữ số tận cùng) trước.'
      };
    }
    return {
      topicId: 'chia_het_chung_minh',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: 2,
      placeholder: 'Nhập chữ số x...',
      prompt: 'Tìm chữ số x (từ 0 đến 9) để số 25x chia hết cho 9.',
      smartTip: 'Cộng nhanh các chữ số đã biết: 2 + 5 = 7. Cần thêm mấy để bằng 9? Thêm 2.',
      hint: 'Tổng các chữ số 2 + 5 + x phải chia hết cho 9.',
      solution: [
        'Tổng các chữ số là: 2 + 5 + x = 7 + x.',
        'Để 7 + x chia hết cho 9 (với x từ 0 đến 9) thì 7 + x = 9, suy ra x = 2.'
      ],
      note: 'Nhớ điều kiện x là chữ số có một chữ số (từ 0 đến 9).'
    };
  }

  if (mode === 2) {
    const k = pick([5, 6, 7, 9]);
    const a = k * randInt(2, 5);
    const b = k * randInt(3, 6);
    const correctVal = k * randInt(2, 4);
    const w1 = correctVal + 1;
    const w2 = correctVal + 2;
    const w3 = correctVal + 3;
    const options = shuffle([correctVal, w1, w2, w3].map(String));
    const mcqReasons = {};
    mcqReasons[options.indexOf(String(w1))] = `Sai vì ${w1} chia cho ${k} dư 1, nên tổng A sẽ dư 1.`;
    mcqReasons[options.indexOf(String(w2))] = `Sai vì ${w2} chia cho ${k} dư 2, nên tổng A sẽ dư 2.`;
    mcqReasons[options.indexOf(String(w3))] = `Sai vì ${w3} chia cho ${k} dư 3, nên tổng A sẽ dư 3.`;

    return {
      topicId: 'chia_het_chung_minh',
      difficulty: 'basic',
      type: 'mcq',
      options,
      correctIndex: options.indexOf(String(correctVal)),
      mcqReasons,
      prompt: `Cho A = ${a} + ${b} + x. Giá trị nào của x dưới đây làm cho A chia hết cho ${k}?`,
      smartTip: `Thấy ${a} chia hết cho ${k} và ${b} chia hết cho ${k}, nên chỉ cần chọn đáp án nào cũng chia hết cho ${k} (không cần cộng cả tổng).`,
      hint: 'Áp dụng tính chất chia hết của một tổng.',
      solution: [
        `Ta thấy ${a} chia hết cho ${k} và ${b} chia hết cho ${k}.`,
        `Để A chia hết cho ${k} thì x phải chia hết cho ${k}. Trong các đáp án chỉ có ${correctVal} chia hết cho ${k}.`
      ],
      note: 'Tính chất chia hết của tổng giúp giải nhanh mà không cần cộng hết lại.'
    };
  }

  if (mode === 3) {
    const proofs = [
      {
        q: 'Để chứng minh A = 2 + 2² + 2³ + 2⁴ chia hết cho 3, bước nhóm nào sau đây là đúng?',
        correct: 'A = (2 + 2²) + (2³ + 2⁴) = 2 × (1 + 2) + 2³ × (1 + 2) = 3 × (2 + 2³) chia hết cho 3',
        wrongs: [
          'A = 2 × (1 + 2 + 3 + 4) = 2 × 10 chia hết cho 3',
          'A = (2 + 2³) + (2² + 2⁴) = 2 × (1 + 2) + 2² × (1 + 2) chia hết cho 3',
          'A = 2 + 2² × (1 + 2 + 2²) nên chia hết cho 3'
        ],
        tip: 'Nhóm 2 số hạng liên tiếp nhau để trong ngoặc xuất hiện (1 + 2) = 3.',
        hint: 'Đặt thừa số chung cho từng cặp 2 số hạng liên tiếp.',
        sol: [
          'A = (2 + 2²) + (2³ + 2⁴)',
          'A = 2 × (1 + 2) + 2³ × (1 + 2)',
          'A = 2 × 3 + 2³ × 3 = 3 × (2 + 2³) nên chia hết cho 3.'
        ]
      },
      {
        q: 'Vì sao tổng của số có hai chữ số ab và số viết ngược lại ba (với a, b là các chữ số khác 0) luôn chia hết cho 11?',
        correct: 'Vì (10 × a + b) + (10 × b + a) = 11 × a + 11 × b = 11 × (a + b) chia hết cho 11',
        wrongs: [
          'Vì a + b luôn bằng 11',
          'Vì tổng bằng (a + b) × 10 nên chia hết cho 11',
          'Vì mọi số có hai chữ số đều chia hết cho 11'
        ],
        tip: 'Luôn tách số có hai chữ số ab = 10 × a + b, rồi gom a với a và b với b.',
        hint: 'Viết cấu tạo số: ab = 10 × a + b và ba = 10 × b + a.',
        sol: [
          'Ta có: (10 × a + b) + (10 × b + a) = 11 × a + 11 × b = 11 × (a + b).',
          'Vì có thừa số 11 nên tổng luôn chia hết cho 11.'
        ]
      }
    ];
    const p = pick(proofs);
    const options = shuffle([p.correct, ...p.wrongs]);
    return {
      topicId: 'chia_het_chung_minh',
      difficulty: 'advanced',
      type: 'mcq',
      options,
      correctIndex: options.indexOf(p.correct),
      prompt: p.q,
      smartTip: p.tip,
      hint: p.hint,
      solution: p.sol,
      note: 'Khi chứng minh chia hết, hãy tách hoặc nhóm để làm xuất hiện thừa số cần chứng minh.'
    };
  }

  const options = shuffle([
    'Vì trong 2 số tự nhiên liên tiếp n và n + 1 luôn có 1 số chẵn, nên tích chia hết cho 2',
    'Vì n luôn là số chẵn',
    'Vì n + 1 luôn là số lẻ nên tích là số chẵn',
    'Vì tích n × (n + 1) luôn có chữ số tận cùng là 0'
  ]);
  const correct = 'Vì trong 2 số tự nhiên liên tiếp n và n + 1 luôn có 1 số chẵn, nên tích chia hết cho 2';
  return {
    topicId: 'chia_het_chung_minh',
    difficulty: 'advanced',
    type: 'mcq',
    options,
    correctIndex: options.indexOf(correct),
    prompt: 'Vì sao tích của hai số tự nhiên liên tiếp n × (n + 1) luôn chia hết cho 2?',
    smartTip: 'Cứ 2 số tự nhiên liên tiếp thì chắc chắn có 1 số chẵn và 1 số lẻ. Số chẵn nhân với số nào cũng ra số chẵn (chia hết cho 2).',
    hint: 'Xét tính chẵn lẻ của hai số liên tiếp n và n + 1.',
    solution: [
      'Nếu n chẵn thì n chia hết cho 2, nên tích n × (n + 1) chia hết cho 2.',
      'Nếu n lẻ thì n + 1 chẵn nên n + 1 chia hết cho 2, suy ra tích chia hết cho 2.',
      'Vậy tích hai số tự nhiên liên tiếp luôn chia hết cho 2.'
    ],
    note: 'Tích 2 số tự nhiên liên tiếp luôn chia hết cho 2; tích 3 số tự nhiên liên tiếp luôn chia hết cho 6.'
  };
}

// --- 7. SỐ TỰ NHIÊN, TẬP HỢP VÀ THỨ TỰ THỰC HIỆN PHÉP TÍNH ---
function genSoTuNhienPhepTinh(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 4) : randInt(1, 4);

  if (mode === 1) {
    const start = randInt(5, 25);
    const end = start + randInt(12, 35);
    const count = end - start + 1;
    return {
      topicId: 'so_tu_nhien_phep_tinh',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: count,
      trapValues: [
        { value: end - start, reason: `Con quên cộng thêm 1 rồi. Đếm số tự nhiên liên tiếp từ ${start} đến ${end} phải là (${end} - ${start}) + 1 = ${count} phần tử.` }
      ],
      placeholder: 'Nhập số phần tử...',
      prompt: `Tập hợp các số tự nhiên liên tiếp từ ${start} đến ${end} có bao nhiêu phần tử?`,
      smartTip: 'Công thức tính nhanh số lượng số tự nhiên liên tiếp: (Số lớn - Số bé) + 1.',
      hint: `Lấy ${end} trừ ${start}, sau đó cộng thêm 1.`,
      solution: [
        'Số phần tử của tập hợp số tự nhiên liên tiếp từ số bé đến số lớn là:',
        `(${end} - ${start}) + 1 = ${end - start} + 1 = ${count} (phần tử).`
      ],
      note: 'Lỗi rất hay gặp là chỉ trừ hai đầu mút mà quên cộng thêm 1.'
    };
  }

  if (mode === 2) {
    const pair = pick([
      { a: 25, b: 4, prod: 100 },
      { a: 125, b: 8, prod: 1000 }
    ]);
    const c = randInt(13, 37);
    const ans = pair.prod * c;
    return {
      topicId: 'so_tu_nhien_phep_tinh',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: ans,
      placeholder: 'Nhập kết quả tính nhanh...',
      prompt: `Tính nhanh (tính hợp lý): ${pair.a} × ${c} × ${pair.b}`,
      smartTip: `Ghép cặp số đẹp trước: ${pair.a} × ${pair.b} = ${pair.prod}, sau đó chỉ cần nhân với ${c}.`,
      hint: `Dùng tính chất giao hoán và kết hợp: (${pair.a} × ${pair.b}) × ${c}.`,
      solution: [
        `= (${pair.a} × ${pair.b}) × ${c}`,
        `= ${pair.prod} × ${c} = ${ans}.`
      ],
      note: 'Hãy thuộc lòng hai cặp số đẹp: 25 × 4 = 100 và 125 × 8 = 1000.'
    };
  }

  if (mode === 3) {
    const a = randInt(2, 5);
    const b = randInt(2, 4);
    const c = randInt(3, 8);
    const d = randInt(5, 15);
    const inside = a * a + c;
    const ans = d + b * inside;
    return {
      topicId: 'so_tu_nhien_phep_tinh',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: ans,
      trapValues: [
        { value: (d + b) * inside, reason: `Con cộng ${d} + ${b} trước phép nhân rồi. Phải thực hiện Nhân trước, Cộng sau.` }
      ],
      placeholder: 'Nhập kết quả...',
      prompt: `Tính giá trị biểu thức: ${d} + ${b} × (${a}² + ${c})`,
      smartTip: `Thứ tự đúng: Tính lũy thừa ${a}² trong ngoặc trước, cộng ${c}, nhân với ${b}, cuối cùng mới cộng ${d}.`,
      hint: `Tính trong ngoặc (${a * a} + ${c}) trước.`,
      solution: [
        `= ${d} + ${b} × (${a * a} + ${c})`,
        `= ${d} + ${b} × ${inside}`,
        `= ${d} + ${b * inside} = ${ans}.`
      ],
      note: 'Thứ tự phép tính luôn là: Ngoặc trước, rồi Lũy thừa, rồi Nhân chia, cuối cùng Cộng trừ.'
    };
  }

  const x = randInt(4, 15);
  const k = randInt(2, 6);
  const m = randInt(3, 12);
  const right = k * (x + m);
  return {
    topicId: 'so_tu_nhien_phep_tinh',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: x,
    placeholder: 'Nhập số tự nhiên x...',
    prompt: `Tìm số tự nhiên x, biết: ${k} × (x + ${m}) = ${right}`,
    smartTip: `Xem cả ngoặc (x + ${m}) là thừa số chưa biết: lấy ${right} chia cho ${k} trước, rồi trừ đi ${m}.`,
    hint: `Tính x + ${m} = ${right} : ${k}.`,
    solution: [
      `x + ${m} = ${right} : ${k} = ${x + m}`,
      `x = ${x + m} - ${m}`,
      `x = ${x}.`
    ],
    note: 'Coi cả biểu thức trong ngoặc là một số chưa biết để tìm x nhanh và gọn.'
  };
}

// --- 8. PHÂN SỐ, SỐ THẬP PHÂN VÀ TỈ SỐ PHẦN TRĂM ---
function genPhanSoThapPhan(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 4) : randInt(1, 4);

  if (mode === 1) {
    const base = pick([
      { num: 2, den: 3 },
      { num: 3, den: 4 },
      { num: 3, den: 5 },
      { num: 5, den: 6 },
      { num: 4, den: 7 },
      { num: 5, den: 8 }
    ]);
    const mult = pick([3, 4, 5, 6, 7]);
    const bigNum = base.num * mult;
    const bigDen = base.den * mult;
    return {
      topicId: 'phan_so_thap_phan',
      difficulty: 'basic',
      type: 'fraction',
      expectedNum: base.num,
      expectedDen: base.den,
      requireSimplified: true,
      placeholder: 'Nhập phân số tối giản, ví dụ: 2/3',
      prompt: `Rút gọn phân số ${bigNum}/${bigDen} về phân số tối giản (viết dạng tử số/mẫu số):`,
      smartTip: `Tìm Ước chung lớn nhất của ${bigNum} và ${bigDen} (là ${mult}), rồi chia cả tử số và mẫu số cho ${mult}.`,
      hint: `Cả ${bigNum} và ${bigDen} đều chia hết cho ${mult}.`,
      solution: [
        `Ước chung lớn nhất của ${bigNum} và ${bigDen} là ${mult}.`,
        `Chia cả tử số và mẫu số cho ${mult}: (${bigNum} : ${mult}) / (${bigDen} : ${mult}) = ${base.num}/${base.den}.`
      ],
      note: 'Phân số tối giản là phân số mà tử số và mẫu số chỉ có ước chung dương duy nhất là 1.'
    };
  }

  if (mode === 2) {
    const pairs = [
      { n1: 1, d1: 2, n2: 1, d2: 3, op: '+' },
      { n1: 2, d1: 3, n2: 1, d2: 4, op: '+' },
      { n1: 3, d1: 4, n2: 1, d2: 6, op: '-' },
      { n1: 5, d1: 6, n2: 1, d2: 4, op: '-' },
      { n1: 2, d1: 5, n2: 3, d2: 10, op: '+' },
      { n1: 7, d1: 10, n2: 1, d2: 5, op: '-' }
    ];
    const p = pick(pairs);
    const common = lcm(p.d1, p.d2);
    const rn1 = p.n1 * (common / p.d1);
    const rn2 = p.n2 * (common / p.d2);
    const resNum = p.op === '+' ? rn1 + rn2 : rn1 - rn2;
    const red = reduceFraction(resNum, common);
    return {
      topicId: 'phan_so_thap_phan',
      difficulty: 'basic',
      type: 'fraction',
      expectedNum: red.num,
      expectedDen: red.den,
      requireSimplified: true,
      placeholder: 'Nhập phân số tối giản, ví dụ: 5/6',
      prompt: `Tính và rút gọn về phân số tối giản: ${p.n1}/${p.d1} ${p.op} ${p.n2}/${p.d2}`,
      smartTip: `Chọn mẫu chung nhỏ nhất là ${common} (Bội chung nhỏ nhất của ${p.d1} và ${p.d2}), quy đồng rồi ${p.op === '+' ? 'cộng' : 'trừ'} tử số.`,
      hint: `Quy đồng hai phân số về cùng mẫu số là ${common}.`,
      solution: [
        `Mẫu số chung nhỏ nhất là ${common}.`,
        `Quy đồng: ${p.n1}/${p.d1} = ${rn1}/${common} và ${p.n2}/${p.d2} = ${rn2}/${common}.`,
        `Kết quả: ${rn1}/${common} ${p.op} ${rn2}/${common} = ${resNum}/${common} = ${formatFraction(red.num, red.den)}.`
      ],
      note: 'Sau khi cộng hoặc trừ phân số, luôn kiểm tra xem có rút gọn thêm được nữa không.'
    };
  }

  if (mode === 3) {
    const frac = pick([
      { n: 2, d: 3 },
      { n: 3, d: 4 },
      { n: 2, d: 5 },
      { n: 3, d: 5 },
      { n: 5, d: 6 }
    ]);
    const total = frac.d * randInt(6, 15);
    const ans = (total * frac.n) / frac.d;
    return {
      topicId: 'phan_so_thap_phan',
      difficulty: 'advanced',
      type: 'number',
      expectedNumber: ans,
      placeholder: 'Nhập số học sinh...',
      prompt: `Một lớp 6 có ${total} học sinh. Số học sinh giỏi chiếm ${frac.n}/${frac.d} số học sinh cả lớp. Hỏi lớp đó có bao nhiêu học sinh giỏi?`,
      smartTip: `Mẹo nhẩm nhanh: Lấy ${total} chia cho mẫu số ${frac.d} trước (${total} : ${frac.d} = ${total / frac.d}), rồi nhân với tử số ${frac.n}.`,
      hint: `Muốn tìm ${frac.n}/${frac.d} của ${total}, ta tính ${total} × ${frac.n} : ${frac.d}.`,
      solution: [
        `Số học sinh giỏi của lớp đó là:`,
        `${total} × ${frac.n}/${frac.d} = (${total} : ${frac.d}) × ${frac.n} = ${total / frac.d} × ${frac.n} = ${ans} (học sinh).`
      ],
      note: 'Chia trước rồi nhân sau giúp con nhẩm số nhỏ và ít bị sai.'
    };
  }

  const price = pick([100, 120, 150, 200, 250, 300]);
  const pct = pick([10, 20, 25, 30]);
  const discount = (price * pct) / 100;
  const finalPrice = price - discount;
  return {
    topicId: 'phan_so_thap_phan',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: finalPrice,
    trapValues: [
      { value: discount, reason: `Con mới tính ra số tiền ĐƯỢC GIẢM (${discount} nghìn đồng) chứ chưa lấy giá ban đầu trừ đi số tiền được giảm.` }
    ],
    placeholder: 'Nhập giá sau khi giảm (nghìn đồng)...',
    prompt: `Một cuốn sách có giá ${price} nghìn đồng. Nhân dịp khai giảng, cửa hàng giảm giá ${pct}% cho cuốn sách đó. Hỏi bạn An phải trả bao nhiêu nghìn đồng để mua cuốn sách?`,
    smartTip: `Tính số tiền được giảm = ${price} × ${pct} : 100 = ${discount} nghìn đồng, sau đó lấy ${price} - ${discount}.`,
    hint: `Bước 1 tính ${pct}% của ${price}. Bước 2 lấy ${price} trừ đi kết quả vừa tìm.`,
    solution: [
      `Số tiền được giảm là: ${price} × ${pct} : 100 = ${discount} (nghìn đồng).`,
      `Số tiền bạn An phải trả là: ${price} - ${discount} = ${finalPrice} (nghìn đồng).`
    ],
    note: 'Đọc kỹ đề xem hỏi "số tiền được giảm" hay "số tiền phải trả sau khi giảm".'
  };
}

// --- 9. ĐIỂM, ĐƯỜNG THẲNG, ĐOẠN THẲNG VÀ GÓC ---
function svgSegmentBetween(am, mb) {
  return `
    <svg viewBox="0 0 360 105" class="geo-svg" aria-label="Đoạn thẳng AB có điểm M nằm giữa">
      <line x1="45" y1="55" x2="315" y2="55" stroke="#0d9488" stroke-width="3"/>
      <circle cx="45" cy="55" r="5" fill="#1e293b"/>
      <circle cx="165" cy="55" r="5" fill="#e11d48"/>
      <circle cx="315" cy="55" r="5" fill="#1e293b"/>
      <text x="40" y="38" font-size="14" font-weight="700" fill="#1e293b">A</text>
      <text x="159" y="38" font-size="14" font-weight="700" fill="#e11d48">M</text>
      <text x="310" y="38" font-size="14" font-weight="700" fill="#1e293b">B</text>
      <text x="68" y="82" font-size="12" font-weight="700" fill="#0d9488">AM = ${am} xăng-ti-mét</text>
      <text x="200" y="82" font-size="12" font-weight="700" fill="#475569">MB = ${mb}</text>
    </svg>
  `;
}

function svgMidpoint(total) {
  return `
    <svg viewBox="0 0 360 105" class="geo-svg" aria-label="Trung điểm M của đoạn thẳng AB">
      <line x1="45" y1="55" x2="315" y2="55" stroke="#2563eb" stroke-width="3"/>
      <circle cx="45" cy="55" r="5" fill="#1e293b"/>
      <circle cx="180" cy="55" r="5" fill="#e11d48"/>
      <circle cx="315" cy="55" r="5" fill="#1e293b"/>
      <line x1="112" y1="47" x2="112" y2="63" stroke="#e11d48" stroke-width="2"/>
      <line x1="248" y1="47" x2="248" y2="63" stroke="#e11d48" stroke-width="2"/>
      <text x="40" y="38" font-size="14" font-weight="700" fill="#1e293b">A</text>
      <text x="174" y="38" font-size="14" font-weight="700" fill="#e11d48">M</text>
      <text x="310" y="38" font-size="14" font-weight="700" fill="#1e293b">B</text>
      <text x="95" y="85" font-size="12.5" font-weight="700" fill="#2563eb">Cả đoạn AB = ${total} xăng-ti-mét</text>
    </svg>
  `;
}

function genHinhHocDoanThangGoc(difficulty = 'all') {
  const mode = difficulty === 'basic' ? randInt(1, 2) : difficulty === 'advanced' ? randInt(3, 4) : randInt(1, 4);

  if (mode === 1) {
    const am = randInt(3, 9);
    const ab = am + randInt(4, 11);
    const mb = ab - am;
    return {
      topicId: 'hinh_hoc_doan_thang_goc',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: mb,
      trapValues: [
        { value: ab + am, reason: `Con làm phép cộng nhầm rồi. Vì điểm M nằm giữa A và B nên AM + MB = AB, muốn tìm đoạn nhỏ MB phải lấy AB trừ đi AM.` }
      ],
      placeholder: 'Nhập độ dài MB (xăng-ti-mét)...',
      svg: svgSegmentBetween(am, '?'),
      prompt: `Cho điểm M nằm giữa hai điểm A và B. Biết đoạn thẳng AB dài ${ab} xăng-ti-mét và đoạn thẳng AM dài ${am} xăng-ti-mét. Tính độ dài đoạn thẳng MB (đơn vị: xăng-ti-mét).`,
      smartTip: `Điểm M nằm giữa nên đoạn lớn bằng tổng hai đoạn nhỏ: lấy đoạn lớn (${ab}) trừ đoạn nhỏ đã biết (${am}).`,
      hint: `Áp dụng AM + MB = AB, suy ra MB = ${ab} - ${am}.`,
      solution: [
        'Vì điểm M nằm giữa hai điểm A và B nên AM + MB = AB.',
        `Thay số: ${am} + MB = ${ab}`,
        `Suy ra: MB = ${ab} - ${am} = ${mb} (xăng-ti-mét).`
      ],
      note: 'Luôn kiểm tra xem đề bài hỏi cả đoạn lớn (cộng) hay một đoạn nhỏ (trừ).'
    };
  }

  if (mode === 2) {
    const half = randInt(4, 14);
    const total = half * 2;
    return {
      topicId: 'hinh_hoc_doan_thang_goc',
      difficulty: 'basic',
      type: 'number',
      expectedNumber: half,
      trapValues: [
        { value: total * 2, reason: `Con nhân đôi thay vì chia đôi rồi. Trung điểm chia đoạn thẳng thành 2 phần bằng nhau nên phải chia cho 2.` }
      ],
      placeholder: 'Nhập độ dài AM (xăng-ti-mét)...',
      svg: svgMidpoint(total),
      prompt: `Biết điểm M là trung điểm của đoạn thẳng AB và đoạn thẳng AB dài ${total} xăng-ti-mét. Tính độ dài đoạn thẳng AM (đơn vị: xăng-ti-mét).`,
      smartTip: 'Trung điểm nằm chính giữa đoạn thẳng nên chỉ cần lấy độ dài cả đoạn chia cho 2.',
      hint: `AM = AB : 2 = ${total} : 2.`,
      solution: [
        'Vì M là trung điểm của đoạn thẳng AB nên AM = MB = AB : 2.',
        `Thay số: AM = ${total} : 2 = ${half} (xăng-ti-mét).`
      ],
      note: 'Trung điểm luôn chia đôi đoạn thẳng thành hai đoạn bằng nhau.'
    };
  }

  if (mode === 3) {
    const angles = [
      { deg: 45, kind: 'Góc nhọn', why: 'Nhỏ hơn 90 độ là góc nhọn.' },
      { deg: 60, kind: 'Góc nhọn', why: 'Nhỏ hơn 90 độ là góc nhọn.' },
      { deg: 90, kind: 'Góc vuông', why: 'Đúng bằng 90 độ là góc vuông.' },
      { deg: 120, kind: 'Góc tù', why: 'Lớn hơn 90 độ và nhỏ hơn 180 độ là góc tù.' },
      { deg: 135, kind: 'Góc tù', why: 'Lớn hơn 90 độ và nhỏ hơn 180 độ là góc tù.' },
      { deg: 180, kind: 'Góc bẹt', why: 'Đúng bằng 180 độ là góc bẹt.' }
    ];
    const picked = pick(angles);
    const options = ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'];
    return {
      topicId: 'hinh_hoc_doan_thang_goc',
      difficulty: 'advanced',
      type: 'mcq',
      options,
      correctIndex: options.indexOf(picked.kind),
      prompt: `Một góc có số đo bằng ${picked.deg} độ là loại góc nào dưới đây?`,
      smartTip: 'So sánh với mốc 90 độ và 180 độ: nhỏ hơn 90 là góc nhọn, bằng 90 là góc vuông, từ 90 đến 180 là góc tù, bằng 180 là góc bẹt.',
      hint: `Hãy so sánh ${picked.deg} độ với 90 độ và 180 độ.`,
      solution: [
        picked.why,
        `Vậy góc ${picked.deg} độ là ${picked.kind}.`
      ],
      note: 'Nhớ 4 mốc vàng của góc: nhỏ hơn 90°, bằng 90°, lớn hơn 90° nhỏ hơn 180°, và bằng 180°.'
    };
  }

  const totalAngle = pick([90, 110, 120, 140, 150, 180]);
  const part1 = pick([25, 30, 35, 40, 45, 50, 60].filter((x) => x < totalAngle - 15));
  const part2 = totalAngle - part1;
  return {
    topicId: 'hinh_hoc_doan_thang_goc',
    difficulty: 'advanced',
    type: 'number',
    expectedNumber: part2,
    trapValues: [
      { value: totalAngle + part1, reason: 'Con cộng hai góc lại nhầm rồi. Để tìm góc nhỏ còn lại phải lấy góc lớn trừ đi góc nhỏ đã biết.' }
    ],
    placeholder: 'Nhập số đo góc còn lại (độ)...',
    prompt: `Cho tia Oy nằm giữa hai tia Ox và Oz. Biết góc xOz bằng ${totalAngle} độ và góc xOy bằng ${part1} độ. Tính số đo góc yOz (đơn vị: độ).`,
    smartTip: `Tia nằm giữa chia góc lớn thành 2 góc nhỏ cộng lại: lấy góc lớn (${totalAngle} độ) trừ góc đã biết (${part1} độ).`,
    hint: `Góc yOz = ${totalAngle} - ${part1}.`,
    solution: [
      'Vì tia Oy nằm giữa hai tia Ox và Oz nên:',
      'Góc xOy + Góc yOz = Góc xOz',
      `Thay số: ${part1} + Góc yOz = ${totalAngle}`,
      `Suy ra: Góc yOz = ${totalAngle} - ${part1} = ${part2} (độ).`
    ],
    note: 'Khi một tia nằm giữa hai tia còn lại thì tổng hai góc nhỏ luôn bằng góc lớn.'
  };
}

function generateQuestion(topicId, difficulty = 'all') {
  switch (topicId) {
    case 'tim_x_mu2':
      return genTimXMu2(difficulty);
    case 'so_nguyen_dau_am':
      return genSoNguyenDauAm(difficulty);
    case 'thua_so_nguyen_to':
      return genThuaSoNguyenTo(difficulty);
    case 'ucln_bcnn':
      return genUclnBcnn(difficulty);
    case 'hinh_hoc_phang':
      return genHinhHocPhang(difficulty);
    case 'chia_het_chung_minh':
      return genChiaHetChungMinh(difficulty);
    case 'so_tu_nhien_phep_tinh':
      return genSoTuNhienPhepTinh(difficulty);
    case 'phan_so_thap_phan':
      return genPhanSoThapPhan(difficulty);
    case 'hinh_hoc_doan_thang_goc':
      return genHinhHocDoanThangGoc(difficulty);
    default:
      return genTimXMu2(difficulty);
  }
}

function generatePracticeSet(topicId, difficulty = 'all', count = 5) {
  const list = [];
  const seen = new Set();
  for (let i = 0; i < count; i++) {
    let q = null;
    for (let attempt = 0; attempt < 15; attempt++) {
      const candidate = generateQuestion(topicId, difficulty);
      if (!seen.has(candidate.prompt)) {
        q = candidate;
        break;
      }
      q = candidate;
    }
    seen.add(q.prompt);
    list.push(q);
  }
  return list;
}

function generateExam(count = 10) {
  const topicIds = TOPICS.map((t) => t.id);
  const questions = [];
  for (let i = 0; i < count; i++) {
    const tId = topicIds[i % topicIds.length];
    questions.push(generateQuestion(tId, 'all'));
  }
  return shuffle(questions);
}
