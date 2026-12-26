// Nine units of six lessons.
export const UNITS = [
  ['Networks and systems', ['net', 'oswin', 'oslin', 'arch', 'zta', 'ot']],
  ['Identity, data and logs', ['iam', 'crypto', 'data', 'logs', 'siem', 'formats']],
  ['Signs of trouble', ['netioc', 'hostioc', 'lol', 'appioc', 'cloudioc', 'email']],
  ['The analyst toolkit', ['packets', 'nids', 'files', 'regex', 'scripts', 'reput']],
  ['Intelligence, hunting and AI', ['actors', 'intel', 'hunt', 'stride', 'soar', 'ai']],
  ['Find the weak spots', ['plan', 'scans', 'nmap', 'vulnscan', 'webscan', 'cloudscan']],
  ['Fix the weak spots', ['cvss', 'prior', 'webvuln', 'patch', 'risk', 'appsec']],
  ['Respond to incidents', ['frames', 'irproc', 'prep', 'triage', 'evidence', 'contain']],
  ['Report and communicate', ['vmrep', 'inhibit', 'metrics', 'comms', 'postinc', 'handover']],
];
const SHORT = { net: 'Networks and ports', oswin: 'Windows', oslin: 'Linux', arch: 'Cloud and containers', zta: 'Zero trust and SASE', ot: 'Devices and OT', iam: 'Identity and access', crypto: 'Encryption', data: 'Protecting data', logs: 'Logging', siem: 'SIEM searches', formats: 'File formats', netioc: 'Network signs', hostioc: 'Host signs', lol: 'Living off the land', appioc: 'Web and app signs', cloudioc: 'Cloud and identity signs', email: 'Email and social', packets: 'Packets', nids: 'Snort, Suricata, Zeek', files: 'Files and sandboxes', regex: 'Regex and decoding', scripts: 'Reading scripts', reput: 'Reputation, EDR, UEBA', actors: 'Threat actors', intel: 'Threat intelligence', hunt: 'Threat hunting', stride: 'Threat models and decoys', soar: 'Automation', ai: 'AI in the SOC', plan: 'Assets and scan plans', scans: 'Kinds of scans', nmap: 'Nmap and discovery', vulnscan: 'Scanner output', webscan: 'Web scanners', cloudscan: 'Cloud checks and BAS', cvss: 'CVSS', prior: 'Prioritizing', webvuln: 'Code flaws', patch: 'Fixing and exceptions', risk: 'Controls and risk', appsec: 'App and supply chain', frames: 'Attack frameworks', irproc: 'Response process', prep: 'Plans and practice', triage: 'Triage and timelines', evidence: 'Evidence', contain: 'Contain and recover', vmrep: 'Scan reports', inhibit: 'What blocks a fix', metrics: 'Metrics', comms: 'Who to tell', postinc: 'After the incident', handover: 'Handover and intel' };
export const TOPICS = UNITS.flatMap(([unit, ids], u) => ids.map((id, i) => ({ id, unit, u, i, well: `${u + 1}.${i + 1}`, name: SHORT[id] })));
export const topicName = id => SHORT[id] || id;
export const N = TOPICS.length;
export const DOMAINS = {
  so: { name: 'Security operations', n: 29, mid: .34 },
  vm: { name: 'Vulnerability management', n: 22, mid: .26 },
  ir: { name: 'Incident response', n: 20, mid: .24 },
  rc: { name: 'Reporting and communication', n: 14, mid: .16 },
};
