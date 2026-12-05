import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-copyright';
export const figures = [fig({
  name: '01-protection-methods', after: '## Methods producers use to prevent copyright being broken',
  title: 'Methods that prevent software copying',
  alt: 'A table of ten protection methods with a one-sentence description of each: licence agreement, product key, online activation, registration, dongle, original media, holograms, encryption, DRM and subscription account.',
  caption: 'Ten ways software producers protect copyright, each in one sentence.',
}, () => tableBody([210, 650], ['Method', 'One-sentence description'], [
  ['Licence agreement', 'Terms the user must accept before installation, limiting how many devices can use it'],
  ['Product key', 'Unique code entered during installation; the software will not install or run without it'],
  ['Online activation', "Key checked by the producer's server and tied to a device; a used key is refused elsewhere"],
  ['Registration', 'User records their details with the producer, linking the copy to a named owner'],
  ['Dongle', 'Hardware device that must be plugged in for the program to run'],
  ['Original media', 'The original disc must be in the drive while the program runs'],
  ['Holograms', 'Hard-to-copy labels showing the packaging is genuine'],
  ['Encryption', 'Program code is encrypted and needs a decryption key to run'],
  ['DRM', 'Digital rights management restricts copying, sharing or playing of files'],
  ['Subscription account', 'Program works only while the user is signed in to a paid account'],
], { size: 16 }))];
