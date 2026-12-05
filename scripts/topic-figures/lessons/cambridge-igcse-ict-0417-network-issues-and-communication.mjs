import { fig, tableBody } from './_igcse-ict-helpers.mjs';
// The study guide for this page is igcse-ict-network-issues-and-communication; number follows its existing figures (07 to 12).
export const slug = 'igcse-ict-network-issues-and-communication';
export const figures = [fig({
  name: '13-authentication-methods', after: '## Other authentication methods',
  title: 'Other authentication methods',
  alt: 'A table of six authentication methods with how each works, an advantage and a disadvantage: zero login, biometrics, magnetic stripe, smart card, physical token and electronic token. Using two methods together, such as a password and a token, is two-factor authentication.',
  caption: 'Six authentication methods. Using two together, such as a password and a token, is two-factor authentication.',
}, () => tableBody([130, 290, 220, 220], ['Method', 'How it works', 'Advantage', 'Disadvantage'], [
  ['Zero login', 'The system recognises the user automatically, for example from their device, location, face or typing pattern, with no login step', 'Quick; nothing to remember', 'Behaviour is monitored, raising privacy concerns'],
  ['Biometrics', 'A unique body feature is checked: fingerprint, face, iris or retina, voice', 'Cannot be forgotten; hard to copy or share', 'Expensive equipment; injuries, lighting or illness can cause rejection; biometric data is sensitive if stolen'],
  ['Magnetic stripe', "Card is swiped; stripe holds the user's ID", 'Cheap and simple', 'Easily copied; damaged by magnets; lost cards can be misused'],
  ['Smart card', 'Card with a chip, often contactless; may need a PIN', 'More secure than a stripe; holds more data', 'Can be lost or stolen'],
  ['Physical token', "A small device generates a one-time passcode that is entered with the user's password or PIN", 'Code changes each time, so an intercepted code is useless', 'Token can be lost; costs money to issue'],
  ['Electronic token', 'An app on a phone generates or receives a one-time code', 'No extra device to carry', 'Phone lost, stolen or flat means no access'],
], { size: 14 }))];
