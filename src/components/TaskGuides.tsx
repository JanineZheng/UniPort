import { supplierGuide, dimensionsGuide, boxGuide } from "../config/guides";
import Icon from "./Icon";

export default function TaskGuides({ zh }: { zh: boolean }) {
  const t = (cn: string, en: string) => zh ? cn : en;
  const entries = [
    { guide: supplierGuide, title: t("供应商规格转换", "Convert supplier specs"), description: t("整理表格数据、选择单位，再复制英文商品规格。", "Prepare spreadsheet rows, select units and copy English product specs.") },
    { guide: dimensionsGuide, title: t("长宽高换算", "Convert product dimensions"), description: t("厘米与英寸互换，核对三边顺序和显示精度。", "Convert cm and inches while checking dimension order and rounding.") },
    { guide: boxGuide, title: t("外箱体积计算", "Calculate carton volume"), description: t("根据外箱尺寸和相同箱数，计算立方英尺与 CBM。", "Calculate cubic feet and CBM from carton measurements and identical box counts.") },
  ];
  return <section className="task-guides" id="workflow-guides" aria-label={t("英文操作指南", "English workflow guides")}>
    <p className="eyebrow">WORKFLOW GUIDES / ENGLISH</p>
    <h2>{t("商品与外箱操作指南", "Guides for your next product task")}</h2>
    <p className="task-guides-intro">{t("三篇英文指南，包含可跟着操作的示例、输入格式和常见问题。", "Three English guides with worked examples, input formats and common questions.")}</p>
    <div className="task-guide-grid">{entries.map(entry => <a className="task-guide-card" href={entry.guide.path} key={entry.guide.path}>
      <h3>{entry.title}</h3><p>{entry.description}</p><span>{t("阅读英文指南", "Read the English guide")} <Icon name="arrow" /></span>
    </a>)}</div>
  </section>;
}
