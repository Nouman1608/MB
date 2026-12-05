import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-security-of-data';
export const figures = [fig({
  name: '01-threat-prevention', after: '### Card fraud',
  title: 'Threats to data and how to help prevent them',
  alt: 'A table of nine threats and ways to help prevent each. Hacking: firewall, strong passwords, 2FA, account lock-out, encryption, software updates. Phishing: do not click links in unexpected emails, check sender and URL. Pharming: anti-malware, check address bar, https and certificate. Smishing: do not follow links or call numbers in unexpected texts. Vishing: never give details by phone, call back on the official number. Viruses and malware: up-to-date anti-virus, scan downloads, trusted sources only. Shoulder surfing: shield keypad, be aware of people nearby. Card cloning: check readers for skimmers, use chip or contactless. Key logging: anti-spyware, on-screen keyboard or drop-down selection.',
  caption: 'Each threat to data with the main ways to help prevent it.',
}, () => tableBody([230, 630], ['Threat', 'Help prevent it by'], [
  ['Hacking', 'Firewall; strong passwords; 2FA; account lock-out; encryption; software updates'],
  ['Phishing', 'Do not click links in unexpected emails; check sender and URL; look for errors and urgency'],
  ['Pharming', 'Anti-malware; check address bar, https and certificate'],
  ['Smishing', 'Do not follow links or call numbers in unexpected texts'],
  ['Vishing', 'Never give details by phone; call back on the official number'],
  ['Viruses and malware', 'Up-to-date anti-virus; scan downloads; trusted sources only; do not run unknown attachments'],
  ['Shoulder surfing', 'Shield keypad; be aware of people nearby'],
  ['Card cloning', 'Check readers for skimmers; use chip or contactless'],
  ['Key logging', 'Anti-spyware; on-screen keyboard or drop-down selection'],
], { size: 16 }))];
