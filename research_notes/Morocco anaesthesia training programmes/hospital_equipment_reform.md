# Hospital, equipment and drug reality for anaesthesia in Moroccan public hospitals, and the 2022–2026 health reform (as of 27 Nov 2026)

Scope note: every item under "Cited Findings" comes from a page that was actually opened (WebFetch) in this session, unless it is marked "(search snippet only)". Items in "Gaps" are UNVERIFIED. Several primary sites (medias24.com, lematin.ma, snrtnews.com) returned HTTP 403 and could not be read; marchespublics.gov.ma tender search was not reachable through the tools used.

## Anaesthesia workstations and ventilators (brands, models, procurement)

### Takeaway
No opened source names the anaesthesia machine brands or models in Moroccan public hospitals. Neither published studies nor press name the machine fleet. The simulator team will need to ask Moroccan reviewers or search the tenders on marchespublics.gov.ma by hand. The one firm regulatory fact found is that importing used or refurbished devices has been banned since 2017, and donations are strictly controlled. That makes donated second-hand European machines less likely in the current fleet.

### Cited Findings
- The 2024 CHU Ibn Sina (Rabat) WHO-WFSA compliance study does not report machine brands, models or ventilator type. It lists only the difficult-airway kit by site: video laryngoscopes, fibroscopes, Airtraq, Fastrach and cricothyrotomy kits at some sites. Source: Harfaoui W et al., Cureus 2024;16(1):e51980, data from March to July 2021. — [PMC10853607](https://pmc.ncbi.nlm.nih.gov/articles/PMC10853607/)
- The 2025 synthesis of Moroccan anaesthesia safety (Harfaoui et al., Cureus 2025;17(8):e89508) does not mention ventilators, agent analysers or BIS. It says difficult-intubation equipment was available in all hospitals it surveyed. — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **Import ban:** importing and selling second-hand or refurbished medical devices has been banned since February 2017, with Customs Circular 5666-311 in April 2017. The legal basis is Law 84-12 on medical devices (art. 18) and Decree 2855-16. Used or refurbished devices can be registered only if they are on an approved list. The regulator is the AMMPS (Moroccan Agency for Medicines and Health Products). Source: Rio Times, 29 Jul 2026, citing Germany Trade & Invest. — [Rio Times](https://www.riotimesonline.com/morocco-bans-used-medical-devices-2026/)
- **Donation rules:** donated devices must be declared at least 30 days before shipment, and the administration can oppose them. They must meet standards equivalent to Moroccan ones, be sold in the country of origin and keep at least 25% of their shelf life. — [Rio Times](https://www.riotimesonline.com/morocco-bans-used-medical-devices-2026/)
- A Spanish supplier's case study lists anaesthesia machines among equipment it supplied to the Moroccan armed forces. This was a sale, not a donation, and no brand is given (search snippet only). — [Grupo AGEM](https://grupo-agem.com/en/case-study/health-equipment-armed-forces-morocco/)
- A 2020 China Development Bank donation to Morocco included 36 respirators. These were COVID ICU ventilators, not anaesthesia workstations (search snippet only). — [Bank of Africa IR](https://www.ir-bankofafrica.ma/en/our-news/donation-medical-equipment-china-development-bank-kingdom-morocco-combat-pandemic)
- **Tender portals:** CHU Mohammed VI Tanger and CHU Marrakech publish their own tender pages. In a search snippet, a CHU Tanger call (AAC 18/2025, deadline 29 Sep 2025) covered pharmaceutical products for the operating theatre in 26 lots, not machines. — [CHU Tanger tenders](https://chutangermohammed6.ma/consultations-et-appels-doffres/); [CHU Marrakech tenders](https://www.chumarrakech.ma/index.php/annonces/fournisseurs/appels-doffres)

### Inferences
- Because the used-device ban dates from 2017, machines bought from 2017 onwards should be new, CE-marked units registered with the AMMPS. Older donated or refurbished machines can only predate 2017.
- The fleet is probably mixed and has to be confirmed by reviewers. Practising Moroccan anaesthetists are the fastest way to get the real brand list for CHU, CHR and CHP theatres.

### Gaps
- UNVERIFIED: which brands dominate. Candidates are Dräger (Fabius, Primus, Atlan), GE Datex-Ohmeda (Aestiva, Avance, Carestation), Mindray (WATO, A-series), Penlon and Chinese makes such as Comen or Aeonmed. No opened source names any of them.
- UNVERIFIED: ventilator drive type in use (bellows vs piston vs turbine). Not found.
- The marchespublics.gov.ma tender records ("poste d'anesthésie", "station d'anesthésie", "appareil d'anesthésie") were not reachable. A manual search of the portal and of the CHU tender pages is the next step.

## Oxygen supply (pipeline, cylinders, concentrators, PSA plants) and N2O

### Takeaway
The only Moroccan evidence found is COVID-era press (search snippets): the ministry installed oxygen generators at provincial and regional hospitals, for example two at the CHP of Ouarzazate. CHU Ibn Zohr in Marrakech was described as having a 200 L/min generator, a reservoir and about 30 cylinders. No national inventory or reliability data was found.

### Cited Findings
- The Centre hospitalier provincial Sidi Hssain Bennaceur in Ouarzazate received two oxygen generators on the ministry's initiative, as part of COVID-19 equipment (search snippet only). — [L'Économiste](https://www.leconomiste.com/flash-infos/deux-generateurs-d-oxygene-pour-l-hopital-provincial-d-ouarzazate)
- **Errachidia:** a ministry-installed generator supplies the ICU of the regional hospital Moulay Ali Chérif. **Marrakech:** the regional directorate denied a death from lack of oxygen and said the hospital had a 200 L/min generator, a reservoir and about 30 cylinders (search snippet only). — [Bladi.net](https://www.bladi.net/maroc-manque-deja-d-oxygene,85264.html)
- **Regional comparison (not Morocco):** across 14 Arab countries that do not include Morocco, a reliable oxygen source was "always" available for 92.4% of 604 respondents. Source: Sadaqa et al., Patient Saf Surg 2026;20:18. — [PMC13126781](https://pmc.ncbi.nlm.nih.gov/articles/PMC13126781/)

### Inferences
- A realistic provincial-hospital scenario is a site PSA generator or oxygen concentrator plus a cylinder bank as backup, with no wall-pipeline redundancy. That makes "pipeline O2 failure → switch to the cylinder on the machine" a locally relevant drill. This is UNVERIFIED and needs reviewer confirmation.

### Gaps
- No national count of PSA plants, no data on their reliability or downtime, and no FiO2 or purity data. PSA oxygen is typically 90–96% O2, which matters if the simulator models gas composition. Not found.
- N2O networks: the SMAAR 2026 N2O-free report is already known and was not redone.

## Monitoring by hospital level (capnography, agent analysers, BIS, TOF, ultrasound)

### Takeaway
At the largest CHU (Ibn Sina, Rabat) in 2021, ECG, NIBP and SpO2 were used in 100% of cases and capnography in about 94%. There was no neuromuscular monitoring at all. National data from 1999 showed capnography almost absent in public hospitals. No data was found for regional or provincial hospitals, or for agent analysers or BIS.

### Cited Findings
- **CHU Ibn Sina, 2021 (n = 250 usable records):** ECG, blood pressure and SpO2 were used consistently. Capnography was not used in 6% of cases (n = 15) because it was absent; the Discussion gives 94% use (n = 235). There was "a total absence of neuromuscular monitoring". In recovery (SSPI), the main monitors were ECG, SpO2 and NIBP, and SSPI presence was 58.8%. — [PMC10853607](https://pmc.ncbi.nlm.nih.gov/articles/PMC10853607/)
- **Trend:** capnography was absent in 1999 and used in 94% of cases in 2021. SpO2 monitoring was 90% in 2010, and the ECG scope 65% in 1999. Neuromuscular monitoring is still a gap, and no TOF or BIS figures exist. — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **1999 national survey:** capnography was almost absent in public hospitals. Pulse oximetry was used in university and private hospitals, and ECG was constant in only 65% of cases (search snippet only). — [PubMed 11878117](https://pubmed.ncbi.nlm.nih.gov/11878117)
- **Regional comparison (no Moroccan centres):** pulse oximeter always available in 99.0%, waveform capnography in 61.9%, temperature monitoring in 25.5%. — [PMC13126781](https://pmc.ncbi.nlm.nih.gov/articles/PMC13126781/)

### Inferences
- The default "Moroccan CHU" monitoring set is ECG, NIBP, SpO2 and EtCO2, with no TOF and BIS unlikely. For provincial hospitals the simulator should offer a "no capnograph" or "capnograph broken" variant. That variant is plausible but not documented by any source found.

### Gaps
- No data by level (CHU vs CHR vs CHP) for agent analysers, BIS, TOF, ultrasound for regional blocks or invasive pressure.

## Drug availability and shortages, 2020–2026

### Takeaway
Repeated press reports from 2025 describe shortages of anaesthetic drugs in public hospitals. Propofol (Diprivan), curares, ephedrine and neostigmine (Prostigmine) were named in October 2025 for provincial and regional hospitals. At CHR Hassan II Agadir, surgery was delayed for more than a month in July and August 2025. Morphine stock-outs ran from October 2024 to at least April 2026. The cause cited is delayed hospital-pharmacy supply during the handover to the new Agence marocaine du médicament (law 10.22). Halothane had disappeared from CHU Ibn Sina by 2021.

### Cited Findings
- **Hespress (Arabic), 25 Oct 2025:** propofol (DIPRIVAN), curares, ephedrine and Prostigmine (neostigmine) were short in surgical departments of several provincial and regional hospitals. Hospital pharmacies had reported the shortages, and operations risked suspension. No official statement was reported. — [Hespress](https://www.hespress.com/1645484-1645484.html)
- **Le360, 12 Aug 2025:** a shortage of "produits anesthésiants" (not named) at CHR Hassan II Agadir (Souss-Massa) lasted more than a month, with delays of over six weeks for some procedures. An elderly patient with a fracture waited more than a month and was operated on 25 July when a new batch arrived. The regional directorate called it a "pénurie temporaire rapidement résolue"; internal sources disputed this. — [Le360](https://fr.le360.ma/societe/une-penurie-danesthesiants-perturbe-le-fonctionnement-de-lhopital-regional-dagadir_OLZIIQ5NHZAF7JZD3YDVJF47UI/)
- **Le360, 13 May 2025:** anaesthetic substances had become rare in many facilities because of "retards d'approvisionnement des pharmacies hospitalières". The article links shortages to the transfer of medicines management to the Agence marocaine des médicaments (law 10.22) without enough coordination with manufacturers and distributors. — [Le360](https://fr.le360.ma/societe/hyperactivite-cancers-anesthesie-la-penurie-de-medicaments-saggrave_B3TSDQ2HMBH3XLTB4IZNO2VLUU/)
- **Drug use at CHU Ibn Sina in 2021:** propofol 92%, fentanyl 92%, rocuronium 82%, sevoflurane 75.2%, ephedrine 8.4%, atropine 7%, crystalloids 91.2%, colloids 1.2%. — [PMC10853607](https://pmc.ncbi.nlm.nih.gov/articles/PMC10853607/)
- **Historical drug trends:** halothane was 70% in 1999, 62% in 2010 and absent by 2021. Thiopental was 75% in 1999 and has largely been replaced by propofol. In 2010, isoflurane was 20% and sevoflurane 11%. Locoregional anaesthesia rose from 15% (1999) to 32% (2010). — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **Morphine:** stock-out alerts date from October 2024. In August 2025 the AMMPS acknowledged a "partial" rupture. A Médias24 investigation dated 6 Apr 2026 describes the crisis as ongoing (search snippets only; the Médias24 page returned 403). — [Médias24](https://medias24.com/2026/04/06/sos-morphine-enquete-sur-un-drame-qui-condamne-les-plus-fragiles-a-souffrir-1654516/); [Vitavox](https://vitavox.ma/2025/08/28/penurie-de-morphine-au-maroc/)
- **General shortages:** about 1,200 medicines (19.3% of references) were out of stock in pharmacies in March 2024 (search snippet only). — [L-Post](https://lpost.be/2025/03/26/confronte-a-une-penurie-inquietante-de-medicaments-le-maroc-accelere-lenregistrement-des-traitements/)

### Inferences
- Realistic local scenarios include running a list with no propofol (fallback to thiopental or ketamine), no reversal agent (no neostigmine, sugammadex probably unavailable or unaffordable in public hospitals), no vasopressor beyond what is in stock, and restricted opioids. All of these come from real 2025 events.
- The simulator's agent library should feature sevoflurane (CHU standard), keep isoflurane and stop treating halothane as current practice. Halothane can stay only as an older or provincial variant, which is UNVERIFIED for provincial hospitals.

### Gaps
- UNVERIFIED and not found: dantrolene stock in public hospitals (the 2021 antidote survey is already known), sugammadex and remifentanil in the public sector, desflurane, Intralipid, and whether the liste nationale des médicaments essentiels includes them. The current list and AMMPS registration status were not opened.
- AMMPS price and registration data for anaesthetic drugs were not retrieved.

## Workforce distribution

### Takeaway
Sources disagree sharply on the number of anaesthesiologists, from fewer than 200 to 658 nationally, and the figure 196 recurs suspiciously. All agree on two points: the workforce is concentrated in Casablanca–Rabat (about 70%), and peripheral public hospitals are severely short, with nurses standing in for doctors. Meknès public hospitals are a documented collapse case.

### Cited Findings
- **Le360, 28 Apr 2025, citing a field study and the Fédération nationale des anesthésistes-réanimateurs:** fewer than 200 doctors hold the specialty diploma, about 1 per 100,000 inhabitants, and fewer in the public sector. About 70% practise between Casablanca and Rabat (about 3 per 100,000); elsewhere the ratio is about 0.4 per 100,000. The WHO/WFSA minimum is 6 per 100,000, with a target of 20 by 2030. Some hospitals use nurses "pour jouer le rôle du médecin". Law 34.13 (art. 6) allows nurse anaesthetists to act only under the direct supervision of a specialist. — [Le360](https://fr.le360.ma/societe/cherche-anesthesiste-reanimateur-desesperement_T74QL77PW5CR7E33EPNU2YMYTU/)
- **Harfaoui et al. 2025:** 658 physician anaesthesiologists nationwide, 196 public and 462 private (Table 3). The count was 300 in 1999 and 524 in 2010. Law 43-13 art. 6 requires the "effective presence" of an anaesthesiologist, but implementing decrees have not been published since 2016. The legal framework for nurse anaesthetists is described as inadequate. — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **Conflict on the law number:** Le360 cites "loi 34.13" while Harfaoui cites "loi 43-13". This is probably law 43-13 on the nursing professions and is UNVERIFIED.
- **Meknès, Le360 5 Jun 2025:** public anaesthesiologists in Meknès fell from 196 before COVID to 28–32. At the Mohammed V, Moulay Ismaïl and Sidi Saïd hospitals, a single anaesthesiologist often covers all operations. Causes cited are unreplaced retirements and moves to the private sector. — [Le360](https://fr.le360.ma/societe/meknes-les-blocs-operatoires-au-ralenti-faute-danesthesistes_KFO6MLMIC5BZNJK56IREEHF5O4/)
- **Possible data error:** "196" appears both as Meknès's pre-COVID count and as the national public-sector count in Harfaoui 2025. One of the two is likely a data error.
- **2024 carte sanitaire:** cited in search snippets as 546 public-sector médecins anesthésistes-réanimateurs, "four times less than WHO recommends". Not opened. — [L'Observateur](https://lobservateur.info/article/103764/maroc/socieacuteteacute/anesthesiereanimation-la-circulaire-de-la-discorde)
- **CHU Ibn Sina, 2021:** an anaesthesiologist was involved in 98% of anaesthetics. Continuing training for nurse anaesthetists was occasional for 55.2% and regular for only 10.5%. — [PMC10853607](https://pmc.ncbi.nlm.nih.gov/articles/PMC10853607/)
- **Hespress, Aug 2026:** reports earlier GST-TTA disputes with unions over staff mobility texts and late payment of on-call and guard allowances. — [Hespress](https://fr.hespress.com/483816-sante-trois-nouveaux-groupements-sanitaires-territoriaux-entrent-en-fonction.html)

### Inferences
- In provincial hospitals the learner who meets the machine is often an infirmier anesthésiste working alone or with remote supervision. The simulator's main Moroccan persona for CHP and CHR settings should be the nurse anaesthetist (ISPITS-trained), not only the resident.

### Gaps
- No opened source gives the number of nurse anaesthetists or the number of provincial hospitals without an anaesthesiologist. An older press figure of 700 physicians and 1,800 nurse anaesthetists appeared in a search snippet only and is UNVERIFIED. The SNRT pages on nurse anaesthetists returned 403.
- Emigration figures specific to anaesthesia were not found.

## Reform: loi-cadre 06-22, GST rollout, new CHUs, agencies

### Takeaway
Framework law 06.22 and law 08.22 created the Groupements Sanitaires Territoriaux (GST). The Tanger-Tétouan-Al Hoceïma pilot began operating in October 2025. It groups 1 CHU, 22 hospitals, 295 health centres and about 7,000 staff, with a unified regional information system. Eleven decrees adopted on 11 Dec 2025 set start dates for the other regions. Three GSTs started on 1 Aug 2026 (Rabat-Salé-Kénitra, Souss-Massa, Laâyoune-Sakia El Hamra), and two more were due in September 2026 (Casablanca-Settat, Fès-Meknès). Six regions were still pending as of August 2026. Training and research are statutory GST missions.

### Cited Findings
- **GST-TTA pilot:** first board meeting in July 2025, operating from October 2025. It groups 1 CHU, 22 hospitals, 295 health centres and nearly 7,000 health professionals, with a unified regional health information system. Generalisation is planned progressively during 2026 according to each region's readiness, with a "kit de lancement". Legal basis is loi-cadre 06.22 and law 08.22. Source: La Vie éco, 31 Dec 2025, quoting Minister Amine Tehraoui. — [La Vie éco](https://www.lavieeco.com/au-royaume/groupements-sanitaires-territoriaux-une-phase-pilote-concluante-cap-sur-la-generalisation)
- **Three GSTs began on 1 Aug 2026:** Rabat-Salé-Kénitra, Souss-Massa and Laâyoune-Sakia El Hamra. Casablanca-Settat and Fès-Meknès were due in September 2026, bringing the total to 6 of 12. Oriental, Béni Mellal-Khénifra, Marrakech-Safi, Drâa-Tafilalet, Guelmim-Oued Noun and Dakhla-Oued Eddahab were awaiting their directors general. Each GST is a public body with legal personality and financial autonomy. It covers regional hospital care, training and research, but excludes military hospitals. Source: Hespress, 2 Aug 2026. — [Hespress](https://fr.hespress.com/483816-sante-trois-nouveaux-groupements-sanitaires-territoriaux-entrent-en-fonction.html)
- **Eleven decrees:** adopted by the Conseil de gouvernement on 11 Dec 2025 to fix the effective start dates in the remaining regions, amid union anger. The King appointed the first GST directors general in April 2026 (search snippets only; Médias24 pages returned 403). — [Médias24](https://medias24.com/2025/12/12/onze-decrets-adoptes-pour-encadrer-la-generalisation-des-groupements-sanitaires-territoriaux-1594725/); [Médias24 Apr 2026](https://medias24.com/2026/04/09/sante-avec-la-nomination-des-premiers-patrons-des-groupements-sanitaires-le-roi-lance-la-regionalisation-du-systeme-1657445/)
- **Agence marocaine des médicaments (law 10.22):** the transfer of medicines management to the agency is linked in the press to supply delays in 2025. — [Le360](https://fr.le360.ma/societe/hyperactivite-cancers-anesthesie-la-penurie-de-medicaments-saggrave_B3TSDQ2HMBH3XLTB4IZNO2VLUU/)
- **Financing:** health receives 6–7% of the state budget against a WHO recommendation of 12%. Less than 2% of the health budget goes to training, and households pay 38% of health spending. The health budget was 30.7 bn MAD in 2024. Social-protection framework law 09.21 dates from 2021. — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **New hospitals:** 22 hospitals with 2,433 beds were created between 2022 and 2025, including the CHP Al Hoceïma (search snippet only; page returned 403). — [Médias24](https://medias24.com/2025/10/02/sante-plus-de-70-hopitaux-realises-ou-programmes-mais-une-capacite-encore-insuffisante-3-3/)

### Inferences
- Because GSTs own regional training, a free regional simulator that runs offline could be adopted region by region through each GST. TTA, which has been operating longest, is the natural first partner.
- If GST-level purchasing pools what was previously bought hospital by hospital, regional fleets may become more uniform over time (UNVERIFIED).

### Gaps
- Not opened: the Haute Autorité de Santé's status and its accreditation standards for theatres; the AMO generalisation figures; the digital health record (dossier médical partagé) rollout; and opening dates of new CHUs (Agadir, Laâyoune, Errachidia, Guelmim, the new Ibn Sina Rabat). All are UNVERIFIED.
- Whether the September 2026 GSTs (Casablanca-Settat, Fès-Meknès) actually started was not confirmed.

## Perioperative outcomes and safety data

### Takeaway
Moroccan outcome data are sparse and single-centre. At CHU Ibn Sina in 2021, intra-operative events occurred in 41.6% of anaesthetics (cardiovascular 17.2%) and postoperative complications in 12%, mostly PONV. A 2014–15 military-hospital registry in Meknès recorded a 1.64% incident rate and 0.28% perioperative mortality. No national perioperative mortality or anaesthesia-related maternal mortality figure was found.

### Cited Findings
- **CHU Ibn Sina, 2021:** intra-operative accidents 41.6% (n = 104; the abstract says 58.4% adverse events), postoperative complications 12% (mostly PONV), ICU transfer 18%, checklist use 89.6%. The site performs 30,054 surgical interventions and 25,379 deliveries a year across 2,347 beds. — [PMC10853607](https://pmc.ncbi.nlm.nih.gov/articles/PMC10853607/)
- **Hôpital militaire Moulay Ismail, Meknès (1 Sep 2014 – 12 Apr 2015):** 1,761 patients. Anaesthesia was general 40%, spinal 29%, local 25% and locoregional 6%. Incidents occurred in 1.64% (29 patients), mostly respiratory (34%) and cardiovascular (31%), and about 24% were attributed to human factors. There were 5 deaths (0.28%; the English abstract's "28%" is a typo). Source: Kechna et al., Pan Afr Med J 2016;24:178. — [PAMJ](https://www.panafrican-med-journal.com//content/article/24/178/full)
- **Main challenges named by the 2025 synthesis:** territorial disparities, staff shortage, financial and material constraints, insufficient continuing education and the absence of an adequate legislative framework. Morocco signed the Helsinki Declaration on patient safety in anaesthesiology in 2015. — [PMC12413301](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413301)
- **Hip fracture, Mohammed V Military Hospital (2018–2021):** in-hospital mortality 4%, 3-month 8.8%, 1-year 20.8%, with no significant difference between general and spinal anaesthesia (search snippet only). — [Zenodo](https://zenodo.org/records/15016363)

### Inferences
- Good scenario seeds from Moroccan data are respiratory and cardiovascular intra-operative events, high-volume obstetric anaesthesia (25,000 deliveries a year at one CHU) and spinal anaesthesia for orthopaedics.

### Gaps
- No opened source gives the national maternal mortality ratio, the share of maternal deaths related to anaesthesia, or a national perioperative mortality rate. The ENPSF 2018 and the maternal mortality survey reports were not opened, so these remain UNVERIFIED.
- Le Matin's 6 Aug 2025 article "Sécurité anesthésique au Maroc : avancées notables et défis persistants" returned 403 and could not be read. — [Le Matin](https://lematin.ma/societe/securite-anesthesique-au-maroc-avancees-notables-et-defis-persistants/295662)
