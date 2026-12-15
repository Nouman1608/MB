/**
 * D-444 -- flashcards for Cambridge O Level Pakistan Studies 2059 (2026).
 *
 * One block per topic (D-535d: the eleven sections), in syllabus order. Card ids are `<topic number>-<n>`
 * (Paper 1 cards: `KQ<question>-<n>`, on the numbered Key Question; D-535d renamed the Paper 1 ids)
 * and are permanent (browser progress is keyed by them): add a new card with
 * the next unused n, never renumber.
 *
 *   src: '...'  The card restates that revision-notes page (found with
 *               scripts/flashcard-candidates.mjs 2059); origin 'revision-notes'.
 *
 * Written from Marlbridge's own 2059 revision notes and study guides (Paper 1
 * history and culture, The land of Pakistan, Natural resources). The Paper 1
 * pages describe each section's scope; dates and events are standard textbook
 * facts, worded as in the 0448 deck where the content is shared. Paper 2
 * sections 2.3 to 2.8 (power, agriculture, industry, trade, transport and
 * telecommunications, population and employment) were added on 2026-11-08,
 * written from the 2059 revision notes and study guides for those sections;
 * statistics on those cards are approximate and dated, as on the pages.
 * On 2026-12-13 every Paper 1 Key Question (KQ1 to KQ16) was brought to at
 * least five cards, the new cards written from the three Paper 1 section
 * revision notes, which are tagged to every Key Question.
 *
 * Not tiered. Plain text only (see types.ts).
 */
import type { Flashcard, FlashcardDeck } from './types.ts';

interface Spec { n: number; f: string; b: string; src?: string }

const sub = (topic: string, number: string, specs: Spec[]): Flashcard[] =>
  specs.map(({ n, f, b, src }) => ({
    id: `${number}-${n}`,
    topic,
    front: f,
    back: b,
    origin: src ? 'revision-notes' as const : 'authored' as const,
    ...(src ? { source: src } : {}),
  }));

interface KqSpec extends Spec { k: number }

/** Paper 1: the topic is the section; the card sits on one numbered Key Question (id 'KQ<k>-<n>'). */
const subKq = (topic: string, specs: KqSpec[]): Flashcard[] =>
  specs.map(({ n, k, f, b, src }) => ({
    id: `KQ${k}-${n}`,
    topic,
    subtopic: `key-question-${k}-2059`,
    front: f,
    back: b,
    origin: src ? 'revision-notes' as const : 'authored' as const,
    ...(src ? { source: src } : {}),
  }));

const LAND = 'o-level-pakistan-studies-land-revision-notes';
const NR = 'o-level-pakistan-studies-natural-resources-revision-notes';
const POW = 'o-level-pakistan-studies-power-revision-notes';
const AGR = 'o-level-pakistan-studies-agricultural-development-revision-notes';
const IND = 'o-level-pakistan-studies-industrial-development-revision-notes';
const TRD = 'o-level-pakistan-studies-trade-revision-notes';
const TRN = 'o-level-pakistan-studies-transport-and-telecommunications-revision-notes';
const POP = 'o-level-pakistan-studies-population-and-employment-revision-notes';
const CHB = 'cambridge-o-level-pakistan-studies-2059-cultural-historical-background-revision-notes';
const EMG = 'o-level-pakistan-studies-emergence-of-pakistan-1906-47-revision-notes';
const NAT = 'o-level-pakistan-studies-nationhood-1947-99-revision-notes';

export const DECK_CAMBRIDGE_O_LEVEL_PAKISTAN_STUDIES: FlashcardDeck = {
  boardSlug: 'cambridge',
  qualificationSlug: 'o-level',
  subjectSlug: 'pakistan-studies',
  // D-484: recorded on the owner's word (16 Nov 2026), accountable teacher for this course.
  deckReview: { reviewerSlug: 'azam-siddique', reviewedOn: '2026-11-16' },
  syllabusCode: '2059',
  syllabusSeries: '2026',
  author: 'marlbridge-academic-team',
  updated: '2026-12-13',
  cards: [
    // Paper 1 The History and Culture of Pakistan
    ...subKq('cultural-historical-background-2059', [
      { n: 1, k: 2, f: 'Why did the Mughal Empire decline after 1707?', b: 'Internal weakness (the costs and policies of Aurangzeb’s reign, weak successors, wars of succession) combined with external pressure (invasions such as Nadir Shah’s in 1739, and the expansion of the East India Company). Explain how they worked together.' },
      { n: 2, k: 1, f: 'What did Shah Waliullah (1703–62) contribute to Muslim revival?', b: 'He translated the Qur’an into Persian so more Muslims could read it, and called for Muslim unity around scripture.' },
      { n: 3, k: 1, f: 'Who was Syed Ahmad Barelvi?', b: 'A religious reformer who led the Jihad movement in the north-west against Sikh rule. He was killed at the Battle of Balakot in 1831.' },
      { n: 4, k: 1, f: 'What was the Faraizi movement?', b: 'A movement in Bengal led by Haji Shariatullah, calling Muslims back to their religious duties (faraiz) and defending Muslim peasants against landlords.' },
      { n: 5, k: 2, f: 'How did the East India Company gain control of Bengal?', b: 'Robert Clive defeated Nawab Siraj-ud-Daula at the Battle of Plassey (1757), and victory at Buxar (1764) gave the Company the right to collect revenue in Bengal.' },
      { n: 6, k: 3, f: 'What were the causes of the War of Independence of 1857?', b: 'The Doctrine of Lapse and other annexations, the greased cartridges, missionary activity, economic distress, and the loss of status of Indian rulers and soldiers.' },
      { n: 7, k: 3, f: 'What were the consequences of 1857?', b: 'The East India Company was replaced by direct Crown rule (1858), the last Mughal emperor, Bahadur Shah Zafar, was deposed and exiled, and Muslims were blamed disproportionately and excluded from government service and education.' },
      { n: 8, k: 4, f: 'What did Sir Syed Ahmad Khan (1817–98) contribute?', b: 'He founded the Muhammadan Anglo-Oriental school at Aligarh in 1875 (a college from 1877), promoted modern scientific education with Islamic values, wrote The Causes of the Indian Revolt, and advanced the Two Nation Theory.' },
      { n: 9, k: 4, f: 'What is the Two Nation Theory?', b: 'The idea that Hindus and Muslims are two distinct nations, with different religions, cultures, laws and histories, and therefore need separate political arrangements.' },
      { n: 10, k: 1, f: 'Why were the pre-1857 reform movements important to the Pakistan Movement?', b: 'They show that Muslim political and religious consciousness came before British policy, rather than simply being a reaction to it.' },
      { n: 11, k: 2, f: 'What was the Doctrine of Lapse, and which states were annexed under it?', b: 'A policy of Lord Dalhousie (1848–56): a dependent state without a natural male heir passed to the Company. Satara, Jhansi and Nagpur were annexed this way, angering Indian rulers.', src: CHB },
      { n: 12, k: 2, f: 'Exam trap: was Awadh annexed under the Doctrine of Lapse?', b: 'No. Awadh was annexed in 1856 for alleged misgovernment, not under the Doctrine of Lapse. The Punjab was annexed in 1849 after the Anglo-Sikh wars.', src: CHB },
      { n: 13, k: 2, f: 'Why was the East India Company able to expand its power in India?', b: 'Weak and divided Indian rulers, disciplined armies with modern weapons, the revenue of Bengal, subsidiary alliances, annexation under the Doctrine of Lapse or for “misgovernment”, and the defeat of the Sikhs.', src: CHB },
      { n: 14, k: 3, f: 'Where did the War of Independence begin, and how did it spread?', b: 'Sepoys mutinied at Meerut in May 1857, marched on Delhi and proclaimed Bahadur Shah Zafar their leader. Fighting spread to Lucknow, Kanpur, Jhansi and Awadh. Delhi was retaken in September 1857 and Lucknow in March 1858.', src: CHB },
      { n: 15, k: 3, f: 'Why did the War of Independence of 1857–58 fail?', b: 'Fighting was confined to the north and centre, many rulers (the Nizam of Hyderabad, the Sikh princes) stayed loyal, there was no single leader or plan, and the British had better weapons, discipline, the telegraph and loyal Sikh, Gurkha and Punjabi troops.', src: CHB },
      { n: 16, k: 3, f: 'What did Queen Victoria’s Proclamation of 1858 promise?', b: 'No further annexations of Indian states, no interference in Indian religion, and government posts open to Indians. It followed the Government of India Act 1858, under which the Governor-General became Viceroy.', src: CHB },
      { n: 17, k: 4, f: 'What was the Hindi-Urdu Controversy?', b: 'A Hindu campaign, beginning at Benares in 1867, to replace Urdu in the Persian script with Hindi in Devanagari as the official language. It led Sir Syed to state that Hindus and Muslims were separate nations.', src: CHB },
      { n: 18, k: 4, f: 'Why did Sir Syed advise Muslims to stay out of Congress?', b: 'Congress (founded 1885) wanted majority-rule elections, in which Hindus would outvote Muslims. He believed Muslims should instead protect their own interests and rebuild trust with the British.', src: CHB },
      { n: 19, k: 4, f: 'Exam trap: did Sir Syed Ahmad Khan demand a separate Muslim state?', b: 'No. He wanted Muslim interests protected within British India. Also do not confuse him with Syed Ahmad Barelvi, who led the Jihad Movement against the Sikhs.', src: CHB },
      { n: 20, k: 5, f: 'Why was Urdu chosen as Pakistan’s national language?', b: 'It was a symbol of Muslim identity in the Pakistan Movement, its Persian-Arabic script and vocabulary linked it to Islam, it had a rich literature, it was not the language of one province, and it was already a link language in West Pakistan.', src: CHB },
      { n: 21, k: 5, f: 'What are the advantages of Urdu as the national language?', b: 'It unites people from different provinces, gives Pakistan one national identity, and provides a common language for government, education and the media.', src: CHB },
      { n: 22, k: 5, f: 'What were the disadvantages of making Urdu the national language?', b: 'It was the first language of only a small proportion of people, Bengali speakers in East Pakistan resented it (protesters were killed in Dhaka in 1952), regional cultures felt undervalued, and English still dominated government.', src: CHB },
      { n: 23, k: 5, f: 'How has Sindhi been promoted since 1947?', b: 'Through the Sindhi Adabi Board, teaching in Sindh’s schools, celebration of the poetry of Shah Abdul Latif Bhitai, and the Sindh Language Bill of 1972, which made Sindhi official in Sindh alongside Urdu.', src: CHB },
      { n: 25, k: 1, f: 'Why did Shah Waliullah write to Ahmad Shah Abdali, and with what result?', b: 'He asked Abdali to defend Muslims against the Marathas. Abdali defeated them at the Battle of Panipat in 1761, weakening the Marathas, but then returned to Afghanistan, leaving a power vacuum.', src: CHB },
      { n: 24, k: 5, f: 'How have Pushto, Balochi and Punjabi been promoted since 1947?', b: 'Pushto: the Pushto Academy, University of Peshawar (1955). Balochi: the Balochi Academy, Quetta (1961). Punjabi, with the most speakers, is used in literature, film and broadcasting and taught at university, but has least official support.', src: CHB },
    ]),
    ...subKq('emergence-of-pakistan-2059', [
      { n: 1, k: 6, f: 'What was the Simla Deputation (1906)?', b: 'A group of Muslim leaders led by the Aga Khan who met the Viceroy, Lord Minto, in October 1906 to ask for separate electorates and safeguards for Muslims.' },
      { n: 2, k: 6, f: 'When and where was the All-India Muslim League founded?', b: 'In Dhaka, in December 1906, following the Simla Deputation. (Exam trap: 1906, not 1905.)' },
      { n: 3, k: 6, f: 'What did the Morley–Minto Reforms (1909) give Muslims?', b: 'Separate electorates, so Muslims voted for Muslim representatives.' },
      { n: 4, k: 6, f: 'What was the Lucknow Pact (1916)?', b: 'An agreement between Congress and the Muslim League in which Congress accepted separate electorates. It marked a brief period of cooperation.' },
      { n: 5, k: 7, f: 'What was the Khilafat Movement (1919–24)?', b: 'A campaign by Indian Muslims, led by the Ali brothers, to protect the Ottoman Caliphate after the First World War. It ended when Turkey abolished the Caliphate in 1924.' },
      { n: 6, k: 8, f: 'What did the Nehru Report (1928) propose, and how did the Muslim League respond?', b: 'Congress’s proposal replaced separate electorates with joint electorates and refused Muslim seat reservations in Bengal and the Punjab. Jinnah replied with his Fourteen Points (1929), restating separate electorates and safeguards.' },
      { n: 7, k: 10, f: 'Who proposed a separate Muslim state in 1930, and who coined the name “Pakistan”?', b: 'Allama Iqbal proposed a north-western Muslim state in his Allahabad Address (1930). Chaudhry Rahmat Ali coined the name “Pakistan” in 1933.' },
      { n: 8, k: 8, f: 'Why were the Congress ministries of 1937–39 important?', b: 'Their rule in the provinces convinced many Muslims that they would not be treated fairly in a Congress-led India. The League marked their resignation in 1939 as a Day of Deliverance.' },
      { n: 9, k: 9, f: 'What was the Lahore Resolution (23 March 1940)?', b: 'The Muslim League’s demand for independent states in the Muslim-majority areas of north-west and east India, later called the Pakistan Resolution.' },
      { n: 10, k: 9, f: 'What was the 3 June Plan (1947)?', b: 'Mountbatten’s plan for the partition of British India into two dominions, India and Pakistan. The Radcliffe Award drew the boundaries, and Pakistan became independent on 14 August 1947.' },
      { n: 11, k: 10, f: 'Why did Jinnah change from “ambassador of Hindu–Muslim unity” to leader of the demand for Pakistan?', b: 'Congress rule in the provinces and the failure of constitutional guarantees to protect Muslim interests convinced him that a separate state was necessary.' },
      { n: 12, k: 7, f: 'What was the Hijrat Movement (1920)?', b: 'As part of the Khilafat protest, many Muslims migrated from India to Afghanistan. Afghanistan then closed its border, and the migrants, who had sold or left their property, returned to economic hardship.', src: EMG },
      { n: 13, k: 7, f: 'Why did the Khilafat Movement fail?', b: 'Delegations to Britain were rejected (1920), the Hijrat brought hardship, the Moplah uprising (1921) damaged Hindu–Muslim trust, Gandhi suspended Non-Cooperation after Chauri Chaura (1922), and Turkey abolished the caliphate in 1924.', src: EMG },
      { n: 14, k: 7, f: 'Why did Muslims feel let down by Gandhi in 1922?', b: 'After violence at Chauri Chaura he called off the Non-Cooperation Movement, which the Khilafat leaders had joined. Muslims felt Congress had abandoned their cause and lost trust in it.', src: EMG },
      { n: 15, k: 7, f: 'What impact did the Khilafat Movement have on Indian Muslims?', b: 'It mobilised ordinary Muslims politically on a mass scale and produced new leaders, but it also left them distrustful of Congress, and the Hijrat caused economic hardship.', src: EMG },
      { n: 16, k: 8, f: 'Why was the Simon Commission (1927) boycotted?', b: 'All its members were British, with no Indian on it. Indian parties boycotted it, and Indians were challenged to write their own constitution, which led to the Nehru Report of 1928.', src: EMG },
      { n: 17, k: 8, f: 'What was the Communal Award (1932)?', b: 'A British decision, made after the three Round Table Conferences (1930–32) failed to agree on minorities, that kept separate electorates for Muslims and other minorities.', src: EMG },
      { n: 18, k: 8, f: 'What did the Government of India Act 1935 introduce, and what followed in 1937?', b: 'Provincial autonomy. In the 1937 provincial elections Congress won most provinces and the Muslim League did poorly. The planned all-India federation was never introduced.', src: EMG },
      { n: 19, k: 9, f: 'What did the Cripps Mission (1942) offer, and how was it received?', b: 'Dominion status for India after the Second World War. Both Congress and the Muslim League rejected it, and Congress launched the Quit India Movement in August 1942, after which its leaders were jailed.', src: EMG },
      { n: 20, k: 9, f: 'Why did the Simla Conference (1945) fail?', b: 'Wavell’s conference broke down over who should nominate the Muslim members of the proposed Executive Council: Jinnah insisted that only the Muslim League could nominate them.', src: EMG },
      { n: 21, k: 9, f: 'Why did the Cabinet Mission Plan (1946) fail?', b: 'It proposed a weak centre with three groups of provinces. The League accepted, but Nehru said Congress would not be bound by the grouping, so the League withdrew and called Direct Action Day (16 August 1946), followed by communal violence.', src: EMG },
      { n: 22, k: 10, f: 'What were Jinnah’s main contributions to the Pakistan Movement?', b: 'The Lucknow Pact (1916), the Fourteen Points (1929), leading the League again from the mid-1930s, the 1940 Resolution, the 1945–46 election victory, and negotiating with Cripps, Gandhi, Wavell, the Cabinet Mission and Mountbatten.', src: EMG },
      { n: 23, k: 10, f: 'How did Rahmat Ali’s idea differ from Iqbal’s?', b: 'Iqbal (1930) proposed a Muslim state in north-west India. Rahmat Ali, a Cambridge student, wanted complete separation in his pamphlet “Now or Never” (1933), but he had little political influence.', src: EMG },
      { n: 25, k: 6, f: 'Why were the Partition of Bengal (1905) and its reversal (1911) important to Muslims?', b: 'Curzon’s partition created a Muslim-majority province of East Bengal, which Muslims welcomed and Hindus protested against. Its reversal in 1911 made Muslims feel the British could not be relied on.', src: EMG },
      { n: 24, k: 10, f: 'Apart from the Allahabad Address, how did Allama Iqbal help the Pakistan Movement?', b: 'As a poet-philosopher he inspired Muslims with a sense of their identity, and he urged Jinnah to lead the Muslims. He died in 1938, before the Lahore Resolution.', src: EMG },
    ]),
    ...subKq('nationhood-1947-99-2059', [
      { n: 1, k: 11, f: 'What was the refugee problem Pakistan faced in 1947?', b: 'Several million people crossed the border amid terrible violence, needing food, shelter and work. A Ministry of Refugees and Rehabilitation set up camps and allocated evacuee property, but resources were far too small.' },
      { n: 2, k: 11, f: 'What was the problem of the division of assets in 1947?', b: 'Pakistan was allocated 17.5% of undivided India’s financial assets but at first received only a fraction. India withheld Rs. 550 million, released after a Government of India decision in January 1948.' },
      { n: 3, k: 11, f: 'How did the Kashmir dispute begin?', b: 'With the disputed accession of the princely state in 1947, which led to the first war with India (1947–48). A UN-brokered ceasefire in January 1949 left Kashmir divided.' },
      { n: 4, k: 12, f: 'What was the Objectives Resolution (1949)?', b: 'A resolution passed by the Constituent Assembly in March 1949, under Liaquat Ali Khan, setting out the principles of the future constitution, including that sovereignty belongs to Allah.' },
      { n: 5, k: 11, f: 'What was the Indus Waters Treaty (1960)?', b: 'An agreement with India, mediated by the World Bank: Pakistan received the western rivers (Indus, Jhelum, Chenab) and India the eastern rivers (Ravi, Beas, Sutlej).' },
      { n: 6, k: 12, f: 'What were Ayub Khan’s Basic Democracies?', b: 'A system of local councils introduced in 1959. The elected members also formed the electoral college that chose the president.' },
      { n: 7, k: 13, f: 'How did East Pakistan become Bangladesh in 1971?', b: 'The Awami League won a majority in the 1970 election, but power was not transferred. Military action in East Pakistan led to civil war and war with India, and East Pakistan became independent as Bangladesh in December 1971.' },
      { n: 8, k: 14, f: 'What were Zulfiqar Ali Bhutto’s main policies (1971–77)?', b: 'The 1973 Constitution, the Simla Agreement with India (1972), nationalisation of major industries and banks, and land reforms.' },
      { n: 9, k: 14, f: 'How did General Zia-ul-Haq come to power, and what was his main policy?', b: 'He overthrew Bhutto in a military coup in July 1977 and pursued Islamisation, including the Hudood Ordinances (1979).' },
      { n: 10, k: 15, f: 'What happened in Pakistan in May 1998 and October 1999?', b: 'May 1998: Pakistan carried out nuclear tests at Chagai, after India’s tests. October 1999: General Pervez Musharraf removed Prime Minister Nawaz Sharif in a military coup.' },
      { n: 11, k: 12, f: 'Compare the 1956, 1962 and 1973 Constitutions', b: '1956: Islamic Republic, parliamentary, Urdu and Bengali national languages. 1962: presidential, with Basic Democracies as the electoral college. 1973: parliamentary federal system, Islam the state religion, Muslim President and Prime Minister.', src: NAT },
      { n: 12, k: 12, f: 'What was One Unit?', b: 'The 1955 merger of the provinces of West Pakistan into a single province. It was resented in Sindh, Balochistan and the Frontier, and Yahya Khan ended it in 1970.', src: NAT },
      { n: 13, k: 12, f: 'What weakened political stability between 1951 and 1958?', b: 'Liaquat Ali Khan’s assassination (1951), Ghulam Muhammad’s dismissal of Nazimuddin (1953) and dissolution of the Constituent Assembly (1954), frequent changes of prime minister, and martial law in October 1958.', src: NAT },
      { n: 14, k: 13, f: 'Why did the language dispute alienate East Pakistan?', b: 'Bengali was the majority language, but Urdu was chosen as the national language. Protesters were killed in Dhaka in February 1952, and Bengali became a national language only in the 1956 Constitution.', src: NAT },
      { n: 15, k: 13, f: 'What political and economic grievances did East Pakistan have against the West?', b: 'Political domination by West Pakistan, economic disparity between the two wings, an army and civil service recruited mainly from the West, and slow relief after the 1970 cyclone.', src: NAT },
      { n: 16, k: 13, f: 'What did Sheikh Mujib’s Six Points (1966) demand?', b: 'Wide autonomy for East Pakistan: the federal government would keep only defence and foreign affairs, while the provinces would control taxation, their own foreign-exchange earnings and a militia, with safeguards against capital leaving the East.' },
      { n: 17, k: 13, f: 'When and how did the 1971 war in East Pakistan end?', b: 'With the surrender of Pakistani forces in Dhaka on 16 December 1971, after India intervened militarily in December. It ended the conflict that began with military action in East Pakistan in March 1971.', src: NAT },
      { n: 18, k: 14, f: 'Why was Zulfiqar Ali Bhutto removed from power in 1977?', b: 'The opposition accused him of rigging the March 1977 election, and mass protests followed. Resentment of his rule, including his use of the Federal Security Force, added to the crisis, and General Zia removed him in July 1977.', src: NAT },
      { n: 19, k: 14, f: 'Which Islamisation measures did Zia introduce besides the Hudood Ordinances?', b: 'Zakat and ushr (Islamic taxes on wealth and farm produce), the Federal Shariat Court, and Shariat Benches in the courts to judge whether laws agreed with Islam.', src: NAT },
      { n: 20, k: 14, f: 'What was the Lahore Islamic Summit (1974)?', b: 'A meeting of leaders of Muslim countries hosted by Zulfiqar Ali Bhutto in Lahore. It raised Pakistan’s standing in the Muslim world, and Pakistan recognised Bangladesh at the time of the summit.', src: NAT },
      { n: 21, k: 15, f: 'Which governments held power from 1988 to 1999, and how did each end?', b: 'Benazir Bhutto 1988–90 (dismissed); Nawaz Sharif 1990–93 (dismissed, restored, then resigned); Benazir Bhutto 1993–96 (dismissed by President Leghari); Nawaz Sharif 1997–99 (removed by General Musharraf).', src: NAT },
      { n: 22, k: 15, f: 'What was the Eighth Amendment, and why did it matter in the 1990s?', b: 'Introduced under Zia in 1985, it gave the president power to dismiss the National Assembly and the prime minister. It was used against elected governments in the 1990s until the Thirteenth Amendment (1997) removed it.', src: NAT },
      { n: 23, k: 15, f: 'What problems did Pakistan’s governments face throughout the 1990s?', b: 'Inflation, unemployment, corruption charges, tension with India over Kashmir, IMF pressure and devaluation of the rupee, and the threat of dismissal by the president.', src: NAT },
      { n: 24, k: 15, f: 'Apart from the nuclear tests, what marked Nawaz Sharif’s governments?', b: 'Privatisation of state industries, the BCCI collapse and loss of US aid in his first term, the Thirteenth Amendment (1997), and in 1999 the Lahore Declaration with India followed by the Kargil conflict.', src: NAT },
      { n: 25, k: 16, f: 'Which alliances did Pakistan join and leave between 1954 and 1989?', b: 'It joined SEATO (1954) and CENTO (1955) with the USA and UK, left SEATO in 1972 and CENTO in 1979, then joined the Non-Aligned Movement. It left the Commonwealth in 1972 and rejoined in 1989.', src: NAT },
      { n: 26, k: 16, f: 'What have been the main stages of Pakistan’s relations with India since 1947?', b: 'Wars in 1947–48, 1965 and 1971, with Kashmir the central dispute; the Simla Agreement (1972); nuclear rivalry; and the Lahore Declaration of 1999.', src: NAT },
      { n: 27, k: 16, f: 'What were the main issues in Pakistan’s relations with Afghanistan to 1999?', b: 'The Pakhtoonistan dispute over the frontier, then the Soviet invasion of 1979, which brought millions of refugees into Pakistan and large amounts of US aid.', src: NAT },
      { n: 28, k: 16, f: 'How would you describe Pakistan’s relations with China?', b: 'A close partnership, in contrast with Pakistan’s cool relations with the USSR during the Cold War. The Karakoram Highway linking the two countries is its best-known symbol.', src: NAT },
      { n: 30, k: 11, f: 'What happened to the princely states of Junagadh and Hyderabad in 1947–48?', b: 'Neither joined Pakistan. India occupied Junagadh in 1947 and annexed Hyderabad after military action in September 1948. Exam trap: do not describe Hyderabad’s accession as peaceful.', src: NAT },
      { n: 29, k: 16, f: 'How did Pakistan become a nuclear power?', b: 'Its nuclear programme began in 1972; India tested a nuclear device in 1974; Pakistan carried out its own tests in May 1998. Pakistan has stayed outside the Non-Proliferation Treaty (NPT).', src: NAT },
    ]),

    // Paper 2 The Environment of Pakistan
    ...sub('the-land-of-pakistan-2059', '2.1', [
      { n: 1, f: 'Which lines of latitude and longitude must you know for Pakistan?', b: 'Latitude 30°N and 36°N. Longitude 64°E, 70°E and 76°E. The Tropic of Cancer runs just south of Pakistan.', src: LAND },
      { n: 2, f: 'Which countries border Pakistan?', b: 'Iran to the west, Afghanistan to the north-west, China to the north-east and India to the east. The Arabian Sea lies to the south.' },
      { n: 3, f: 'Name the mountain ranges of northern and western Pakistan', b: 'North to north-east: the Hindu Kush, Karakoram and Himalaya. West: the Sulaiman Range and Safed Koh.', src: LAND },
      { n: 4, f: 'Name Pakistan’s main rivers and its three deserts', b: 'Rivers: the Indus and its tributaries Jhelum, Chenab, Ravi and Sutlej, plus the Kabul, Hab and Dasht. Deserts: Thar, Thal and Kharan.', src: LAND },
      { n: 5, f: 'What causes the summer monsoon in Pakistan?', b: 'In summer the land heats up strongly, creating low pressure over the subcontinent. Moist south-west winds blow in from the sea, bringing heavy rain, mainly from July to September.' },
      { n: 6, f: 'What are Pakistan’s four climate zones?', b: 'Arid, semi-arid, humid and highland.', src: LAND },
      { n: 7, f: 'How should you answer a question on the influence of climate?', b: 'Pair a physical pattern with its human effect. For example, highland areas have low temperatures, ice and snow that shape mountain life, while lowland areas face both drought and flooding depending on season.', src: LAND },
      { n: 8, f: 'How has topography influenced transport in northern Pakistan?', b: 'Named range (Karakoram or Himalaya) → steep, high-altitude terrain → road and rail building is difficult and costly → routes are concentrated along valleys and passes rather than spread evenly.', src: LAND },
      { n: 9, f: 'Do you need to know how Pakistan’s landforms were formed?', b: 'No. You need to identify and locate them and explain their influence on human activity, not their geological formation.', src: LAND },
      { n: 10, f: 'Name Pakistan’s main plateaux', b: 'The Balochistan Plateau in the west, and the Potwar Plateau and Salt Range in the north.', src: LAND },
    ]),
    ...sub('natural-resources-sustainability-2059', '2.2', [
      { n: 1, f: 'Name Pakistan’s three main dams and the rivers they are on', b: 'Tarbela (Indus), Mangla (Jhelum) and Warsak (Kabul River).', src: NR },
      { n: 2, f: 'Name two barrages on the Indus', b: 'For example the Sukkur, Guddu, Kotri or Taunsa barrages.' },
      { n: 3, f: 'What are the effects of deforestation?', b: 'Soil erosion, silting of rivers, dams and barrages, and flooding.', src: NR },
      { n: 4, f: 'How does deforestation affect Pakistan’s water resources?', b: 'Without tree cover, rain erodes soil from slopes. Sediment is carried into rivers and deposited behind dams such as Tarbela and Mangla (silting), reducing their storage capacity.', src: NR },
      { n: 5, f: 'What is the difference between a plantation and afforestation?', b: 'A plantation is new forest planted for commercial use, such as Changa Manga in the Indus Plain. Afforestation on mountain slopes and plateaux is planted mainly to prevent soil erosion and manage water flow.', src: NR },
      { n: 6, f: 'Where is rock salt mined in Pakistan, and what is limestone used for?', b: 'Rock salt: Khewra, in the Salt Range. Limestone: mainly for making cement.' },
      { n: 7, f: 'Where are Pakistan’s main fishing ports?', b: 'On the Sindh and Balochistan coasts, such as Karachi in Sindh and Gwadar, Pasni and Ormara in Balochistan.', src: NR },
      { n: 8, f: 'What structure works for “Explain a water supply problem and suggest a solution”?', b: 'Cause → effect → solution. For example: industrial pollution of rivers → less clean water for irrigation and drinking → stricter enforcement of waste-treatment rules and investment in water treatment.', src: NR },
      { n: 10, f: 'What do the Paper 2 command words state, describe, explain and suggest require?', b: 'State/name: a single fact. Describe: the pattern, without causes. Explain: reasons or consequences in a connected chain. Suggest: a plausible, justified proposal.', src: NR },
      { n: 11, f: 'What were the consequences of the Indus Waters Treaty (1960) for Pakistan’s water supply?', b: 'Pakistan kept the western rivers but lost the eastern ones to India, so it built Mangla and Tarbela dams and link canals to carry western river water to areas once fed by the eastern rivers.' },
      { n: 12, f: 'Exam trap: what must an answer on fishing improvements also include?', b: 'The problems facing the industry and its sustainability, because the syllabus pairs improvements with problems.', src: NR },
      { n: 9, f: 'What does an “evaluate” question on mineral extraction require?', b: 'A named benefit (such as export revenue or an industrial input) weighed against a named environmental cost, not benefits listed in isolation.', src: NR },
    ]),
    ...sub('power-2059', '2.3', [
      { n: 1, f: 'How is coal extracted by open cast, adit and shaft mining?', b: 'Open cast: overburden is stripped and a near-surface seam dug from a pit (Thar). Adit: a near-horizontal tunnel driven into a hillside where a seam outcrops (Balochistan hills). Shaft: a vertical shaft to deep seams, with horizontal galleries.', src: POW },
      { n: 2, f: 'How are oil and gas found and extracted?', b: 'Seismic surveys locate folded rock (anticlines) where oil and gas are trapped under impermeable cap rock. A rig drills a well and the fuel rises under pressure or is pumped.', src: POW },
      { n: 3, f: 'Why is most Thar coal burned in power stations next to the mine?', b: 'It is low-grade lignite with high moisture and ash and a low heat value, so hauling it long distances is uneconomic. Electricity is sent out by transmission line instead. Steel and cement use imported higher-grade coal.', src: POW },
      { n: 4, f: 'How does gas reach places away from the pipeline network, and what are the limits?', b: 'As LPG in cylinders delivered by road. Limits: higher cost per unit than piped gas, shortages in winter when demand peaks, slow delivery on poor roads, and safety risks from leaks.', src: POW },
      { n: 5, f: 'Why does Pakistan import large amounts of oil?', b: 'Transport, power stations and industry all use oil, but domestic fields (Potwar Plateau, Badin area) are small and old, meeting only around a fifth or less of demand (early-to-mid 2020s, approximate).' },
      { n: 6, f: 'How does imported refined fuel reach northern Punjab?', b: 'By tanker to Karachi or Port Qasim, then through the White Oil Pipeline to Mahmood Kot near Multan, then by rail tank wagons or road tankers to depots.', src: POW },
      { n: 7, f: 'What physical and human conditions favour a multi-purpose hydel scheme?', b: 'Physical: narrow gorge, strong impermeable rock, large reliable river flow, wide valley upstream to store water. Human: capital, engineering skill, demand for power and irrigation water, few people to resettle.' },
      { n: 8, f: 'Why is electricity supply unreliable in many parts of Pakistan?', b: 'Demand has outgrown supply, imported fuel is costly, hydel output falls in winter, transmission losses and unpaid bills (circular debt) are high, and remote areas are far from the grid, causing load-shedding.' },
      { n: 9, f: 'Exam trap: is hydel output steady all year?', b: 'No. In winter snowmelt stops and rainfall is low, so river flow and hydel output drop sharply.', src: POW },
    ]),
    ...sub('agricultural-development-2059', '2.4', [
      { n: 1, f: 'What is the difference between kharif and rabi crops?', b: 'Kharif crops (cotton, rice, sugar cane, maize, millet) are sown in spring or early summer and harvested in autumn. Rabi crops (wheat, gram, oilseeds) are sown in winter and harvested in spring.', src: AGR },
      { n: 2, f: 'Where are Pakistan’s four main crops grown?', b: 'Cotton: Vehari, Bahawalnagar, Sanghar. Rice: the Kallar tract (Sheikhupura, Narowal) for basmati, and Larkana. Sugar cane: Rahim Yar Khan, Mardan, Badin. Wheat: across the Punjab and Sindh plains, plus barani land around Chakwal.', src: AGR },
      { n: 3, f: 'What is barani farming?', b: 'Farming on rain-fed land without irrigation, such as wheat on the Potwar Plateau, where yields rise and fall with winter rainfall.', src: AGR },
      { n: 4, f: 'How does karez irrigation work, and why have many karez dried up?', b: 'A karez is an underground tunnel carrying groundwater from the foot of the hills to an oasis by gravity, losing little to evaporation. Many have dried up because nearby tubewells lowered the water table.', src: AGR },
      { n: 5, f: 'What do a barrage and a link canal do?', b: 'A barrage raises the river level so water can be diverted into canals. A link canal carries water from one river to another, for example from the western rivers to areas once fed by the eastern rivers.', src: AGR },
      { n: 6, f: 'What causes waterlogging and salinity?', b: 'Seepage from unlined canals and over-irrigation raise the water table. In hot weather water rises by capillary action and evaporates, leaving salt on the surface.', src: AGR },
      { n: 7, f: 'How can land damaged by waterlogging and salinity be restored?', b: 'Tubewells (as in the SCARP schemes) pump the water table down; drains such as the Left Bank Outfall Drain remove saline water; fields are flushed and gypsum added; salt-tolerant crops are planted.', src: AGR },
      { n: 8, f: 'What is transhumance?', b: 'The seasonal movement of herders and their sheep and goats to high mountain pastures in summer and down to valleys or plains in winter.', src: AGR },
      { n: 9, f: 'How has government tried to raise farm output, and with what limits?', b: 'Land reforms (1959, 1972, 1977), high-yielding seeds, research and extension, credit from the Zarai Taraqiati Bank, and subsidised inputs. Limits: reforms evaded, benefits mainly to large farmers, chemical overuse, falling groundwater.', src: AGR },
    ]),
    ...sub('industrial-development-2059', '2.5', [
      { n: 1, f: 'Define raw material, processed, refined, manufactured and value-added', b: 'Raw material: natural substance used to make a product. Processed: changed in form (cotton ginned). Refined: purified (crude oil to petrol). Manufactured: made into a finished product. Value-added: increase in value at each stage.', src: IND },
      { n: 2, f: 'What are primary, secondary and tertiary industry?', b: 'Primary extracts natural resources (farming, fishing, mining, forestry). Secondary processes and manufactures goods. Tertiary provides services such as transport, banking, health and tourism.', src: IND },
      { n: 3, f: 'Why are sugar mills built close to the cane fields?', b: 'Cut cane is bulky and loses its sugar within a day or two, so it must be crushed quickly, for example in Rahim Yar Khan, Jhang, Mardan or Badin.', src: IND },
      { n: 4, f: 'Why are fertiliser plants near Daharki and Sadiqabad?', b: 'Urea is made from natural gas, which is both the raw material and the fuel, so plants are on or near the gas fields and pipelines of upper Sindh and southern Punjab.', src: IND },
      { n: 5, f: 'Why was Pakistan Steel Mills built at Pipri, near Port Qasim?', b: 'Its iron ore and coking coal are mostly imported and are bulky, so a port site avoids costly inland transport. The mill has been largely idle since about 2015.', src: IND },
      { n: 6, f: 'What is the difference between the formal and informal sectors?', b: 'The formal sector is registered and taxed, with regular paid jobs (textile mills, refineries). The informal sector is unregistered and untaxed, with casual work (roadside repairs, home stitching, street food).', src: IND },
      { n: 7, f: 'What are the characteristics of an export processing zone?', b: 'A fenced, secure site with ready-built sheds, reliable power and water, duty-free import of inputs and machinery, quick customs clearance and most output exported. Examples: Karachi, Sialkot, Risalpur.', src: IND },
      { n: 8, f: 'Which city is the centre of Pakistan’s sports goods and surgical instruments industries?', b: 'Sialkot, because of skills built up over generations, export firms, and its own dry port and airport. Most output is exported.', src: IND },
      { n: 9, f: 'What limits the growth of tourism in Pakistan?', b: 'Poor road access and landslides, seasonal demand, security perceptions, limited hotels and services, and damage to fragile mountain environments.', src: IND },
    ]),
    ...sub('trade-2059', '2.6', [
      { n: 1, f: 'What is the difference between GDP and GNP?', b: 'GDP is the value of all goods and services produced within a country in a year. GNP is GDP plus income earned abroad by the country’s residents and firms, minus income paid to foreign owners.', src: TRD },
      { n: 2, f: 'What is the balance of trade?', b: 'The value of goods exported minus the value of goods imported. Pakistan usually has a deficit because imports cost more than exports earn.', src: TRD },
      { n: 3, f: 'What are Pakistan’s main exports and imports?', b: 'Exports: textile group (knitwear, bed linen, garments, cloth, yarn) a little over half, then rice, leather, surgical instruments, sports goods, fruit and fish. Imports: petroleum and LNG, machinery, palm oil, chemicals, iron and steel.', src: TRD },
      { n: 4, f: 'How big was Pakistan’s goods trade in 2023–24 (approximate)?', b: 'Exports about US$31 billion, imports about US$55 billion, a deficit of roughly US$24 billion. Remittances were about US$30 billion.', src: TRD },
      { n: 5, f: 'Which partners supply and buy Pakistan’s main goods?', b: 'USA: largest single export market (home textiles, garments). China: largest import source (machinery, electronics, chemicals). Gulf states: oil and LNG. Indonesia and Malaysia: palm oil. UK and EU: garments, bed linen, leather.', src: TRD },
      { n: 6, f: 'What is GSP+ and how does it help Pakistan?', b: 'A European Union scheme, used by Pakistan since 2014, that removes tariffs on most exports from qualifying developing countries, conditional on applying human-rights and labour conventions.', src: TRD },
      { n: 7, f: 'How does a fall in the rupee affect trade?', b: 'Exports become cheaper for foreign buyers, but imported fuel, machinery and inputs cost more in rupees, raising costs and inflation.', src: TRD },
      { n: 8, f: 'Exam trap: are remittances exports?', b: 'No. They are transfers sent home by people working abroad. They help the balance of payments, not the balance of trade.', src: TRD },
    ]),
    ...sub('transport-and-telecommunications-2059', '2.7', [
      { n: 1, f: 'Describe the pattern of Pakistan’s transport networks', b: 'Dense and grid-like in northern and central Punjab; linear along both banks of the Indus in Sindh and along valleys in the north; sparse in Balochistan, the Thar desert and the high mountains, where air links matter most.', src: TRN },
      { n: 2, f: 'Which border crossings and passes link Pakistan with its neighbours?', b: 'China: Karakoram Highway over the Khunjerab Pass (closed in deep winter). Afghanistan: Torkham via the Khyber Pass, and Chaman. Iran: Taftan. India: Wagah near Lahore.', src: TRN },
      { n: 3, f: 'Which railways cross Pakistan’s borders?', b: 'Quetta–Taftan–Zahedan to Iran, and Wagah–Attari to India (services suspended since 2019). The line through the Khojak Tunnel ends at Chaman on the Afghan border.', src: TRN },
      { n: 4, f: 'Name Pakistan’s three seaports and what distinguishes each', b: 'Keamari: the original Karachi Port on the natural harbour. Port Qasim: east of Karachi, built to take bulk cargo and relieve congestion. Gwadar: deep-water port in Balochistan at the southern end of CPEC.', src: TRN },
      { n: 5, f: 'What is a dry port, and why have many been built?', b: 'An inland terminal linked to a seaport by rail or road where goods clear customs and are containerised. Built because industry is inland: saves time, cuts theft and port congestion. Examples: Lahore, Sialkot, Faisalabad, Sost.', src: TRN },
      { n: 6, f: 'Compare road, rail and air transport in Pakistan', b: 'Road: flexible, door-to-door, carries most freight, but congested and accident-prone. Rail: cheapest for bulk over long distance, but slow and ageing. Air: fastest and vital for remote northern towns, but costly with small loads.', src: TRN },
      { n: 7, f: 'Why are telecommunications important for Pakistan’s development?', b: 'Distance learning (open and virtual universities, TV lessons), email and internet for exporters, mobile banking and e-commerce, freelancing and call centres, and price and weather information for farmers.', src: TRN },
      { n: 8, f: 'What problems limit telecommunications in parts of Pakistan?', b: 'Costly masts and cables in mountains and deserts, scattered low-income users, power cuts, low literacy, damage from floods and earthquakes, and occasional shutdowns.', src: TRN },
    ]),
    ...sub('population-and-employment-2059', '2.8', [
      { n: 1, f: 'What was Pakistan’s population in the 2023 census, and how fast was it growing?', b: 'About 241.5 million, growing at about 2.55% a year between 2017 and 2023 (Pakistan Bureau of Statistics).', src: POP },
      { n: 2, f: 'What is natural increase?', b: 'The birth rate minus the death rate, usually per 1,000 people per year.', src: POP },
      { n: 3, f: 'What does Pakistan’s population pyramid show?', b: 'A broad base from high birth rates, a large youth bulge moving into working age, and a narrow top with few people over 65. The very bottom is beginning to narrow as birth rates fall.' },
      { n: 4, f: 'Give social, educational and economic reasons for rapid population growth', b: 'Social: early marriage, son preference. Educational: low female literacy and limited family-planning awareness. Economic: children work and support parents in old age. Medical: falling child death rates.' },
      { n: 5, f: 'What is the difference between distribution and density of population?', b: 'Distribution is the pattern of where people live. Density is the number of people per square kilometre. Punjab is the most populous province; Balochistan has the lowest density, about 43 per km² (2023).', src: POP },
      { n: 6, f: 'What is a katchi abadi?', b: 'An unplanned shanty settlement in a Pakistani city, often without legal title, clean water, drainage or electricity.', src: POP },
      { n: 7, f: 'What is the difference between unemployment and underemployment?', b: 'Unemployment: having no work while seeking it. Underemployment: having some work but less, or less productive, than one could, such as a labourer hired only at harvest. Both lower GNP and GDP.', src: POP },
      { n: 8, f: 'How is Pakistan’s workforce divided between sectors?', b: 'About 37% agriculture, 25% industry and 38% services (Labour Force Survey 2020–21). The primary share is slowly falling as farming mechanises and people move to urban jobs.', src: POP },
      { n: 9, f: 'Why does the syllabus stress education for females in rural areas?', b: 'Rural women have the lowest literacy. Educated women tend to marry later and have fewer children, and their skills raise family income and national output.' },
    ]),
  ],
};
