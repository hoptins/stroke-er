# Stroke ER v4.0

卒中急诊与卒中单元床旁辅助 PWA 原型。模块顺序：NIHSS、测试材料、mRS、GCS、病程、ADL、吞咽、营养、IVT 核对。可离线使用；数据保存在本机 localStorage，不建立患者身份数据库。不得录入姓名、身份证号、完整住院号。**未经正式临床验证，不是认证医疗软件；评分与生成的文字须由医护人员复核。**

## 量表与来源

- NIHSS：[NINDS 原版](https://www.ninds.nih.gov/health-information/stroke/assess-and-treat/nih-stroke-scale)。UN 只允许 5a/5b/6a/6b/7（截肢或关节融合）和 10（插管或其他物理障碍）；有 UN 不显示完整总分。中文说明依据用户提供的七张材料逐项对照。图片中的“昏迷感觉与语言评分”“插管时提问评分”等与正式规则一致；材料里 1c 的“替代指令”应保持同等单步任务，不能改变量表计分对象。
- GCS：[官方 FAQ 与原始规范](https://www.glasgowcomascale.org/faq/)。C/D/T 只记录影响检查的原因，统一使用 NT；有 NT 不计算数字总分。上传图中的 13–15、9–12、3–8 是创伤性脑损伤常用分层，不自动套用于卒中。
- Barthel：Mahoney FI, Barthel DW. *Maryland State Med J*. 1965;14:56–61。[原量表及版权说明](https://www.sralab.org/sites/default/files/2017-07/barthel.pdf)。非商业使用保留引文；商业使用或修改须获许可。应用只显示简短档位，正式判定请结合原表，避免混用改良版。
- 吞咽：[GUSS 开发者提供的简体中文版](https://www.dysphagie-trapl.at/toolbox/guss-translations/)。需受训人员按原表执行，阶段未满5分即停止；数字化公开使用的授权尚待权利人书面确认。洼田30 mL饮水试验存在不同版本及适用边界，暂不作为本应用默认急性卒中筛查。
- 营养：[ESPEN NRS 2002 原始表](https://www.espen.org/documents/Screening.pdf)。四问初筛，任一是进入终筛；营养状况0–3、疾病严重程度0–3、≥70岁加1，≥3分提示风险。

## 数据与部署

静态 HTML/CSS/JS，GitHub Pages 从仓库根目录部署。缓存 `stroke-er-v4.0.0` 在激活时清理旧 `stroke-er-*` 缓存；新版本优先取网络，离线回退缓存。新患者按钮确认后清理 `strokeERv4`、旧 `n` 与 `strokeERAssessV1`。不接入第三方统计、广告或远程日志。

## 已知限制

现有“测试材料”为原创辅助训练内容，不是 NIHSS 官方刺激卡；没有合适标准化中文图片使用授权前不替换为所谓官方材料。BI 的具体依赖程度分级没有统一标准，界面只给出审慎提示。GUSS 公开网页数字化使用条件仍待确认，临床使用应以机构认可的正式流程为准。
