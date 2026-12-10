import type { TopicKey, TopicMeta } from "./types";

export const TOPICS: TopicMeta[] = [
  {
    key: "quick_solve",
    label: "Tính nhanh",
    shortLabel: "Tính nhanh",
    englishHint: "Quick Solve",
    description: "Tính hợp lý số hữu tỉ, phân số, lũy thừa và tính chất phân phối.",
    tintVar: "--p-thu"
  },
  {
    key: "find_x",
    label: "Tìm x",
    shortLabel: "Tìm x",
    englishHint: "Find X",
    description: "Chuyển vế, tỉ lệ thức, lũy thừa, giá trị tuyệt đối và căn bậc hai.",
    tintVar: "--p-fri"
  },
  {
    key: "percent",
    label: "Tỉ số phần trăm",
    shortLabel: "Phần trăm",
    englishHint: "Percent",
    description: "Bài toán thực tế giảm giá, lãi suất tiết kiệm, tăng giảm phần trăm.",
    tintVar: "--p-tue"
  },
  {
    key: "rounding",
    label: "Làm tròn số",
    shortLabel: "Làm tròn",
    englishHint: "Rounding",
    description: "Làm tròn số thập phân, ước lượng kết quả và làm tròn theo độ chính xác d.",
    tintVar: "--p-wed"
  },
  {
    key: "triangle",
    label: "Tam giác",
    shortLabel: "Tam giác",
    englishHint: "Triangle",
    description: "Tổng 3 góc, góc ngoài, tam giác bằng nhau, tam giác cân và bất đẳng thức tam giác.",
    tintVar: "--p-sat"
  },
  {
    key: "advanced",
    label: "Nâng cao",
    shortLabel: "Nâng cao",
    englishHint: "Advanced",
    description: "Dãy tỉ số bằng nhau, tổng phân số quy luật, GTLN/GTNN và hình học vận dụng cao.",
    tintVar: "--p-mon"
  }
];

export const TOPIC_MAP: Record<TopicKey, TopicMeta> = Object.fromEntries(
  TOPICS.map((t) => [t.key, t])
) as Record<TopicKey, TopicMeta>;

export const DIFFICULTY_LABELS: Record<"basic" | "medium" | "advanced", string> = {
  basic: "Cơ bản",
  medium: "Thông hiểu",
  advanced: "Vận dụng cao"
};
