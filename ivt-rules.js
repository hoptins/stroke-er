/* AHA/ASA 2026 AIS guideline Table 8, corrected by DOI 10.1161/STR.0000000000000530.
 * These are decision-making situations, not a complete eligibility algorithm.
 * The Chinese 2023 guideline and each product label remain separate authorities. */
window.IVT_SOURCE = {
  title: 'AHA/ASA 2026 急性缺血性卒中早期管理指南，Table 8（含正式勘误）',
  url: 'https://doi.org/10.1161/STR.0000000000000513',
  correction: 'https://doi.org/10.1161/STR.0000000000000530',
  checked: '2026-12-18'
};
// id, category, English name, Chinese name, condition/limitations, exception or original meaning.
window.IVT_RULES = [
 ['R1','red','CT with extensive hypodensity','CT 显示广泛明确低密度','影像显示与症状相符的广泛明确低密度；低密度程度超过对侧未受累白质。','勘误补入“广泛”；不要将任何早期低密度都视为本条。'],
 ['R2','red','CT with hemorrhage','CT 显示急性颅内出血','头颅 CT 发现急性颅内出血。','原表建议不予静脉溶栓。'],
 ['R3','red','Moderate to severe traumatic brain injury <14 days','14 天内中重度创伤性脑损伤','14 天内；意识丧失超过30分钟且 GCS＜13，或影像有出血、挫伤、颅骨骨折。','与 14 天至 3 个月的情形分别核对。'],
 ['R4','red','Neurosurgery <14 days','14 天内颅内或脊髓手术','14 天内颅内或脊髓手术。','原表认为潜在有害，不应实施。'],
 ['R5','red','Acute spinal cord injury within 3 months','3 个月内急性脊髓损伤','急性脊髓损伤发生于近3个月内。','原表认为很可能属于禁忌。'],
 ['R6','red','Intra-axial neoplasm','颅内轴内肿瘤','颅内轴内肿瘤；须区分轴外肿瘤。','轴外肿瘤另列蓝色。'],
 ['R7','red','Infective endocarditis','提示感染性心内膜炎','存在与感染性心内膜炎相符的症状。','原表建议不予静脉溶栓。'],
 ['R8','red','Severe coagulopathy or thrombocytopenia','严重凝血异常或血小板减少','血小板＜100×10⁹/L、INR＞1.7、aPTT＞40 秒或 PT＞15 秒。','无近期华法林或肝素使用时，不一定等待全部凝血结果；结果异常后按原表及当地规范处理。'],
 ['R9','red','Aortic arch dissection','已知或疑似主动脉弓夹层','已知或疑似主动脉弓夹层。','原表认为潜在有害。'],
 ['R10','red','Amyloid-related imaging abnormalities (ARIA)','ARIA 或淀粉样蛋白免疫治疗','存在 ARIA 或正在接受相关淀粉样蛋白免疫治疗。','颅内出血风险未知，原表建议避免。'],
 ['O1','orange','Pre-existing disability','卒中前残疾或衰弱','既存残疾和／或衰弱；原表未规定 mRS≥2 的统一阈值。','获益与风险不确定，个体化评估。'],
 ['O2','orange','DOAC exposure','近期 DOAC 暴露','末次服药＜48小时、存在致残性症状且处于溶栓时间窗。','记录药物、末次时间、肾功能、卒中严重度、取栓机会、特异检测及逆转处理；安全性未知，不据单一字段自动裁决。'],
 ['O3','orange','Ischemic stroke within 3 months','3 个月内缺血性卒中','此前缺血性卒中发生于近3个月内。','结合前次卒中的时间及大小权衡。'],
 ['O4','orange','Prior ICH','既往颅内出血','既往颅内出血，尤其需考虑淀粉样血管病等病因。','出血风险与可纠正病因不同，应个体化评估。'],
 ['O5','orange','Recent major non-CNS trauma within 14 days','14 天内重大非中枢神经系统创伤','近14天重大非中枢创伤。','勘误修正时间范围；考虑创伤部位与全身出血风险。'],
 ['O6','orange','Recent major non-CNS surgery within 10 days','10 天内重大非中枢神经系统手术','近10天重大非中枢手术。','结合手术部位与外科意见；不要与创伤合并。'],
 ['O7','orange','Recent GI/GU bleeding within 21 days','21 天内胃肠道或泌尿道出血','近21天胃肠道或泌尿道出血。','考虑出血是否已治疗及风险是否降低；远期稳定史另列蓝色。'],
 ['O8','orange','Intracranial arterial dissection','颅内动脉夹层','急性卒中与颅内动脉夹层相关。','安全性未知；颅外颈部夹层另列蓝色。'],
 ['O9','orange','Intracranial vascular malformations','未破裂且未治疗的颅内血管畸形','已知存在未破裂且未治疗的颅内血管畸形。','静脉溶栓安全性未知。'],
 ['O10','orange','Recent STEMI within 3 months','3 个月内 ST 段抬高型心肌梗死','近3个月 STEMI；数日内尤其考虑心包积血，并发急性 STEMI 时另需评估。','与远期心梗分开；建议紧急心内科参与。'],
 ['O11','orange','Acute pericarditis','急性心包炎','急性心包炎，伴可能造成严重残疾的卒中。','个体化评估并请心内科参与。'],
 ['O12','orange','Left atrial or ventricular thrombus','左心房或左心室血栓','左心房或左心室血栓，伴可能造成严重残疾的卒中。','个体化评估并请心内科参与。'],
 ['O13','orange','Systemic active malignancy','活动性全身恶性肿瘤','活动性全身恶性肿瘤。','考虑肿瘤类型、分期、活动性并发症；安全性未知。'],
 ['O14','orange','Pregnancy and post-partum period','妊娠及产后','妊娠或产后，需权衡中重度卒中获益及子宫出血。','建议紧急产科参与。'],
 ['O15','orange','Dural puncture within 7 days','7 天内硬膜穿刺','过去7天内硬膜穿刺，包括腰部硬膜穿刺。','原表允许个别病例考虑，不宜概括为一律排除。'],
 ['O16','orange','Arterial puncture within 7 days','7 天内不可压迫血管动脉穿刺','过去7天在不可压迫血管处动脉穿刺，例如锁骨下动脉置管。','安全性未知；记录部位和日期。'],
 ['O17','orange','Moderate to severe traumatic brain injury ≥14 days to 3 months','14 天至 3 个月中重度创伤性脑损伤','中重度创伤性脑损伤发生于14天至3个月。','与红色＜14天分开，结合损伤类型与神经外科意见。'],
 ['O18','orange','Neurosurgery ≥14 days to 3 months','14 天至 3 个月颅内或脊髓手术','颅内或脊髓手术发生于14天至3个月。','与红色＜14天分开，建议神经外科参与。'],
 ['B1','blue','Extracranial cervical dissections','颅外颈部动脉夹层','相关急性缺血性卒中，原表明确在4.5小时内。','与颅内动脉夹层分开。'],
 ['B2','blue','Extra-axial intracranial neoplasms','颅内轴外肿瘤','颅内轴外肿瘤。','与红色轴内肿瘤分开。'],
 ['B3','blue','Angiographic procedural stroke','造影术中或术后即刻卒中','血管造影期间或术后即刻发生的急性缺血性卒中。','仍需核对其他条件。'],
 ['B4','blue','Unruptured intracranial aneurysm','未破裂颅内动脉瘤','未破裂颅内动脉瘤。','不包括已破裂动脉瘤；仍需结合具体情况。'],
 ['B5','blue','History of GI/GU bleeding','远期且稳定的胃肠道或泌尿道出血史','远期出血史且病情稳定。','与21天内出血分开，宜结合相关专科评估。'],
 ['B6','blue','History of MI','远期心肌梗死史','远期心肌梗死史。','与近3个月 STEMI 分开。'],
 ['B7','blue','Recreational drug use','娱乐性药物使用','已知娱乐性药物使用；原表认为多数病例获益可能大于风险。','不等于无需核对其他条件。'],
 ['B8','blue','Uncertainty of stroke diagnosis/stroke mimics','卒中诊断不确定或疑似模拟症','卒中与模拟症难以区分，且不存在绝对禁忌证。','不代表已确诊卒中。'],
 ['B9','blue','Moya-Moya','烟雾病','烟雾病伴急性缺血性卒中。','仍需综合评估。']
].map(([id,category,en,name,condition,meaning])=>({
  id,category,en,name,condition,
  timeLimit:({'R3':'＜14天','R4':'＜14天','R5':'3个月内','O2':'＜48小时','O3':'3个月内','O5':'14天内','O6':'10天内','O7':'21天内','O10':'3个月内','O15':'7天内','O16':'7天内','O17':'14天至3个月','O18':'14天至3个月','B1':'4.5小时内'})[id]||'',
  thresholds:({'R3':'意识丧失＞30分钟且GCS＜13，或指定影像异常','R8':'血小板＜100×10⁹/L；INR＞1.7；aPTT＞40秒；PT＞15秒'})[id]||'',
  exceptions:meaning,meaning,
  source:'AHA/ASA 2026 Table 8（含勘误）',sourceUrl:window.IVT_SOURCE.url,
  location:`Table 8 · ${id}`,version:'2026 corrected',checked:'2026-12-18'
}));
