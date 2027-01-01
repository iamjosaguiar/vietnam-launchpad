import { bestEsimVietnamGuide } from '@/data/bestEsimGuide';
import { howLongGuide, livingInVietnamGuide } from '@/data/guidesSeo';

export interface Guide {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  date: string;
  lastUpdated: string;
  readTime: string;
  category: string;
  ctaTitle: string;
  ctaBody: string;
  ctaLink: string;
  ctaLinkText: string;
  ctaSecondaryLink?: string;
  ctaSecondaryText?: string;
  content: string;
  faqs?: { q: string; a: string }[];
  /** Page title body, without the brand. The brand is added once when the title fits in 60 characters. Defaults to the title. */
  metaTitle?: string;
  /** Exact meta description. Defaults to the excerpt. */
  metaDescription?: string;
  /** Last breadcrumb label. Defaults to the title. */
  breadcrumbName?: string;
  /** Set to false to hide the inline call to action blocks inside the article. */
  inlineCtas?: boolean;
}

const guidesData: Record<string, Guide> = {
  'cost-of-living': {
    slug: 'cost-of-living',
    title: 'Cost of Living in Vietnam 2026',
    metaTitle: 'Cost of Living in Vietnam 2026',
    subtitle: 'From budget nomad to comfortable family life: real numbers, real context',
    excerpt: 'A realistic breakdown of monthly costs in Ho Chi Minh City, Hanoi, and Da Nang, covering rent, food, transport, healthcare, and everything in between.',
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-24',
    readTime: '12 min read',
    category: 'Finance & Money',
    ctaTitle: 'Planning Your Move to Vietnam?',
    ctaBody: 'Our consultants can walk you through realistic budgets, visa options, and what to expect in your first 90 days.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services/consultation',
    ctaSecondaryText: 'View 1:1 Expert Session',
    content: `## The Short Answer

Vietnam remains one of Southeast Asia's most affordable countries for expats, but "affordable" means different things depending on how you live. Here is a realistic snapshot across three lifestyle levels:

| Lifestyle | HCMC | Hanoi | Da Nang |
|---|---|---|---|
| Budget | $800-1,200/mo | $750-1,100/mo | $650-950/mo |
| Comfortable | $1,500-2,500/mo | $1,400-2,200/mo | $1,200-2,000/mo |
| Expat Premium | $3,000-5,000+/mo | $2,800-4,500+/mo | $2,500-4,000+/mo |

These figures are for a single person. Add 60-80% for a couple, more again for children.

---

## Accommodation

Rent is the single biggest variable in any expat budget.

### Ho Chi Minh City

**District 1:** $600-1,200/mo for a furnished 1-bedroom. Most central, most convenient, most expensive. Premium high-rises can reach $2,000+.

**Thao Dien / District 2:** $700-1,500/mo. Quieter, greener, preferred by families and long-term expats. Walking distance to international schools.

**Binh Thanh:** $400-700/mo. Local neighbourhood with good value. A growing favourite with digital nomads and younger expats.

**District 7 / Phu My Hung:** $600-1,200/mo. Planned, clean infrastructure. Very popular with Korean and Japanese expats.

### Hanoi

**Tay Ho (West Lake):** $700-1,500/mo. The classic expat enclave. Villas, lake views, Western cafes.

**Ba Dinh / Hoan Kiem:** $500-1,000/mo. Central, historic, walkable.

**Cau Giay / My Dinh:** $400-800/mo. More local, practical, popular with those working in tech.

### Da Nang

The most affordable of the three cities. A well-appointed 2-bedroom apartment near the beach runs $500-900/mo. The expat community is smaller but growing fast.

### Short Stays

Nightly rentals and serviced apartments cost more than a monthly lease, so allow for that in your first weeks while you look. If you are planning to stay in an apartment Airbnb, note that apartment short stays become legal nationally only from 1 July 2027, under rules that are still being set. Ho Chi Minh City already allows registered tourist apartments. See our post on [Airbnb legal status](/blog/vietnam-airbnb-apartment-rental-law-2027) for the detail.

---

## Food and Drink

### Eating Local

Vietnam's street food is world-class and genuinely cheap:

| Item | Cost (VND) | Cost (USD approx.) |
|---|---|---|
| Bowl of pho | 40,000-80,000 | $1.50-3.00 |
| Banh mi | 25,000-40,000 | $1.00-1.50 |
| Com tam (broken rice plate) | 40,000-70,000 | $1.50-2.75 |
| Local restaurant meal | 80,000-150,000 | $3.00-6.00 |
| Vietnamese coffee | 20,000-40,000 | $0.75-1.50 |
| Local beer | 15,000-30,000 | $0.60-1.20 |

**Budget food cost eating mostly local: $150-250/month**

### Western Food and Imported Goods

Vietnam applies heavy import duties on many Western products. This is where costs spike:

- Imported cheese: 2-4x home country price
- Western cereal: 3x price
- Quality wine: $15-35 minimum per bottle
- Latte at a coffee shop: 65,000-90,000 VND ($2.50-3.50)
- Western restaurant meal: 200,000-450,000 VND ($8-18)

**Mixed food budget (70% local, 30% Western): $300-500/month**

**Mostly Western diet: $600-900/month**

---

## Transport

### Ride-Hailing (Most Expats Start Here)

Grab dominates Vietnam's ride-hailing market:

- Short Grab car ride (3km): 40,000-60,000 VND ($1.50-2.50)
- Cross-city ride: 100,000-200,000 VND ($4-8)
- Monthly budget for active social life: $50-120/mo

### Owning a Motorbike

The most common expat choice for daily transport:

- Buy a used motorbike: $500-2,000 (Honda Wave, SH, Air Blade)
- Insurance: ~$20/year
- Petrol: $10-25/month
- Maintenance: $10-30/month average

> You legally need a Vietnamese driver's license or International Driving Permit to ride. See our [Driver's License Conversion service](/services/drivers-license) for how to get properly licensed.

### Owning a Car

Vietnam's total taxes on cars are steep: combined import duty, special consumption tax, VAT, and registration fees can add 50-100%+ on top of the base vehicle price, depending on engine size and country of origin:

- Entry-level new car: $20,000-35,000
- Parking in HCMC: $50-150/month

Most city-based expats skip car ownership entirely.

---

## Healthcare

Vietnam has excellent private hospitals in HCMC and Hanoi. Without insurance, costs add up fast:

- GP consultation (private): $30-60
- Specialist: $50-100
- Emergency visit with basic tests: $200-500
- 3-day inpatient stay: $2,000-6,000

Health insurance is strongly recommended. Regional plans run $600-1,200/year; international plans $1,500-3,000+. See our full [Healthcare and Insurance Guide](/guides/healthcare).

---

## Utilities and Internet

| Item | Monthly Cost |
|---|---|
| Electricity | $30-150 (AC-dependent) |
| Water | $5-15 |
| Fiber internet (100+ Mbps) | $10-20 |
| Mobile data (unlimited 4G) | $5-15 |
| Streaming services | $5-15 |

The mobile-data row is a local prepaid plan after a Vietnamese SIM is registered. It is not the cost of staying online on the flight in.

{{holafly:cost}}

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

> Electricity is the big variable. Running AC around the clock in HCMC's heat can push bills to $120-150+ for a one-bedroom. Most expats learn to manage this quickly.

---

## Entertainment and Lifestyle

| Activity | Cost |
|---|---|
| Gym membership | $25-80/month |
| Yoga / fitness classes | $50-150/month unlimited |
| Cinema ticket | $4-8 |
| Cocktail at a bar | $5-12 |
| Night out | $20-60 |

Vietnam's cafe culture is among the world's best: working from cafes costs almost nothing. A coffee and hours of wifi: $2-4.

---

## Complete Monthly Budget Examples

### The Budget Digital Nomad (HCMC)

| Item | Cost |
|---|---|
| Room in shared apartment | $350 |
| Food (mostly local) | $200 |
| Grab + occasional transport | $60 |
| Mobile and internet | $15 |
| Entertainment | $75 |
| Healthcare (basic insurance) | $60 |
| **Total** | **~$760** |

### The Comfortable Professional (HCMC)

| Item | Cost |
|---|---|
| 1BR apartment (Thao Dien) | $900 |
| Food (mixed local/Western) | $400 |
| Transport (Grab + motorbike) | $100 |
| Utilities | $80 |
| Healthcare insurance (regional) | $100 |
| Gym and social life | $200 |
| Subscriptions and misc | $100 |
| **Total** | **~$1,880** |

### The Expat Family (HCMC, 2 adults + 1 child)

| Item | Cost |
|---|---|
| 2BR apartment (Thao Dien) | $1,400 |
| Food and groceries | $700 |
| International school fees | $1,200-2,000 |
| Transport (x2) | $200 |
| Utilities | $150 |
| Healthcare (family plan) | $250 |
| Activities and social | $300 |
| **Total** | **~$4,200-5,000** |

---

## City vs City: Which Is Cheapest?

| Category | HCMC | Hanoi | Da Nang |
|---|---|---|---|
| Rent | $$ | $$ | $ |
| Food | $ | $ | $ |
| Nightlife | $$$ | $$ | $ |
| International schools | $$$ | $$$ | $$ |
| Healthcare access | $$$ | $$$ | $ |

**Da Nang** is the most affordable and has improved dramatically in infrastructure. The trade-off is fewer international healthcare options and a smaller expat social scene.

**Hanoi** is slightly cheaper than HCMC overall, has a distinct culture (more traditional, more formal), and colder winters.

**HCMC** is the commercial hub: highest salaries, best healthcare, widest international school choices, most international atmosphere.

---

## What Drives Costs Up Unexpectedly

1. **Air conditioning**: electricity bills spike fast through summer months
2. **Imported food habits**: easy to spend an extra $400-500/month without noticing
3. **Visa runs**: quarterly flights to Cambodia or Thailand add $200-400/year if on a tourist visa
4. **International school fees**. The single biggest cost for families: $1,500-2,500/month per child at top schools
5. **Home country obligations**: mortgage, storage, or tax obligations at home do not disappear when you move

---

## Tax Considerations

If you are earning income while in Vietnam and spend 183+ days per year here, you become a Vietnamese tax resident subject to personal income tax at 5-35% on worldwide income. This is a significant consideration for remote workers and freelancers.

See our full [Vietnam Tax Guide for Expats](/guides/taxes).`,
  },

  'taxes': {
    slug: 'taxes',
    title: 'Vietnam Personal Income Tax 2027: Complete Guide for Expats',
    metaTitle: 'Vietnam Personal Income Tax 2027',
    subtitle: "The 183-day rule, progressive rates, the new PIT law, and what US and UK expats need to know",
    excerpt: "Vietnam's biggest personal income tax reforms since 2012 now apply in full: five brackets, higher deductions, and finalisation deadlines expats need to know for 2027.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-12-29',
    readTime: '14 min read',
    category: 'Finance & Money',
    ctaTitle: 'Tax Questions About Vietnam?',
    ctaBody: "Vietnam's PIT reforms have changed the rules for many expats. Our consultants can clarify your specific situation and help you stay compliant.",
    ctaLink: '/contact',
    ctaLinkText: 'Book a Tax Consultation',
    ctaSecondaryLink: '/services/consultation',
    ctaSecondaryText: 'View 1:1 Expert Session',
    content: `## The Essential Overview

Vietnam taxes its residents on worldwide income at progressive rates of 5% to 35%. Non-residents pay a flat 20% on Vietnam-sourced income only. The critical threshold is **183 days**: cross it in any calendar year and you become a tax resident.

**Law No. 109/2025/QH15** brought Vietnam's most significant personal income tax reforms since 2012. The law took effect on 1 July 2026, with the new salary and wage rules applying to the whole 2026 tax year, and the implementing rules are now settled: Decree 253/2026/ND-CP and Circular 87/2026/TT-BTC on dependants. If you have been relying on older guides, much of what they say is now outdated.

---

## Tax Residency: The 183-Day Rule

You are a Vietnamese tax resident if you spend **183 days or more** in Vietnam within:

- A single calendar year (January 1 to December 31), **OR**
- Any consecutive 12-month period starting from your first entry date

Days do not need to be consecutive. Brief exits do not reset the clock.

### Non-Residents

If you spend fewer than 183 days in a year:

- Only income **sourced from Vietnam** is taxed
- Flat rate: **20%**
- No personal tax return required (employer withholds at source)

### Tax Residents

If you spend 183+ days:

- **Worldwide income** is subject to Vietnamese PIT
- Progressive rates apply (see below)
- Annual tax return required

---

## Tax Rates for Residents

Article 9 of Law 109/2025/QH15 replaced the old seven brackets with five, applied to monthly employment income after deductions:

| Monthly Taxable Income (VND) | Rate |
|---|---|
| Up to 10,000,000 | 5% |
| Over 10,000,000 to 30,000,000 | 10% |
| Over 30,000,000 to 60,000,000 | 20% |
| Over 60,000,000 to 100,000,000 | 30% |
| Over 100,000,000 | 35% |

> These are **progressive brackets**: you pay the lower rate on the portion of income falling in each band, not the top rate on everything.

### What Changed

Law No. 109/2025/QH15, in force from 1 July 2026 with salary rules applying to the whole 2026 tax year, introduced:

- **Five brackets instead of seven**, with the 35% rate now starting over VND 100 million a month
- **Raised deductions**: VND 15.5 million a month personal and VND 6.2 million per dependant (Resolution 110/2025/UBTVQH15, from 1 January 2026)
- **New medical and tuition deductions** (see below)
- **Clearer rules for remote and digital income**: better sourcing guidance for income paid by overseas employers
- **High-tech sector incentives**: preferential treatment for qualifying technology professionals

---

## Deductions That Reduce Taxable Income

### Personal Deduction

Every tax resident receives a personal deduction of **VND 15.5 million per month** (Resolution 110/2025/UBTVQH15, applying from 1 January 2026), up from VND 11 million.

### Dependant Deductions

Each qualifying dependant (children under 18, dependent parents, disabled relatives) reduces your monthly taxable income by **VND 6.2 million**. Under Circular 87/2026/TT-BTC, a dependant's own income cap is VND 3 million a month. Decree 253/2026/ND-CP, Article 48(2)(a), requires dependants to be registered, with supporting documents submitted, **before 31 December** of the tax year to count for that year, so the safe date to finish is **30 December**. For 2026, register by 30 December 2026 if you have not already.

### Medical and Tuition Deductions

The new law also allows deductions for qualifying medical expenses (up to VND 23 million a year) and tuition (up to VND 24 million a year). These are generally claimed when you self-finalise, so keep invoices.

### Social Insurance Contributions

Mandatory contributions to Vietnamese social, health, and unemployment insurance are deductible if you are employed by a Vietnamese entity.

---

## How Employment Income Is Taxed

### Working for a Vietnamese Employer

Your employer withholds PIT monthly and remits it to the tax authority. You receive net income. Annual reconciliation is required by March 31 (employer) and April 30 (individual).

### Working Remotely for a Foreign Employer

This is where it becomes complex:

**If you are a tax resident** (183+ days), you must declare and pay Vietnamese PIT on your worldwide employment income. The overseas employer does not withhold. You are responsible for self-assessment.

**If you are a non-resident** (under 183 days), income for work performed outside Vietnam is generally not Vietnam-sourced. However, if you are physically performing the work from Vietnam, the General Department of Taxation may argue the income is Vietnam-sourced.

> The practical reality: most remote workers who carefully manage their days under 183 face very low enforcement risk. But this gray area is shrinking as Vietnam develops its international tax information exchange agreements.

---

## Non-Employment Income

### Business Income

Profits of a Vietnamese-registered company are subject to **Corporate Income Tax at 20%**. Dividends paid to foreign shareholders are then subject to a **5% withholding tax**.

### Investment Income

| Income Type | Rate |
|---|---|
| Dividends | 5% |
| Bank interest | 5% |
| Securities gains (per transaction) | 0.1% of sale value |
| Real estate transfer | 2% of sale value |

### Pension Income

Most overseas pension income of a Vietnamese tax resident is included in worldwide income. Whether it is actually taxable in Vietnam depends on your tax residency status and whether a tax treaty between Vietnam and your home country allocates that income to the source or residence country.

---

## Tax Treaties

Vietnam has double tax treaties in force with more than 80 countries and territories, including the UK, Australia, Germany, France, Japan, South Korea, and most EU nations.

**The United States is the notable exception.** Vietnam and the US signed an income tax treaty on 7 July 2015 and Vietnam ratified it, but the US Senate never has, so the treaty is not in force. There are no treaty withholding reductions and no residency tie-breaker for Americans in Vietnam; relief from double tax rests on the US foreign tax credit and foreign earned income exclusion.

Treaty provisions commonly:

- Prevent double taxation of the same income
- Allocate taxing rights between countries
- Reduce withholding tax rates on dividends and interest

**Important:** A tax treaty does not mean you pay zero tax, it means you do not pay the full rate in both countries. You typically claim a foreign tax credit in your home country for taxes already paid in Vietnam.

---

## US Expats: Additional Obligations

Americans do not escape the IRS by living abroad.

**Filing requirement:** US citizens and green card holders must file a US tax return regardless of residency, if income exceeds the annual filing threshold.

**Foreign Earned Income Exclusion (FEIE):** Qualifying US expats can exclude up to $132,900 of foreign earned income from US tax for 2026 (indexed annually).

**Foreign Tax Credit (FTC):** Alternatively, claim a dollar-for-dollar credit for Vietnamese taxes paid against your US liability.

**FBAR:** If your Vietnamese bank accounts exceed $10,000 at any point in the year, file an FBAR (FinCEN 114) by April 15 (auto-extended to October 15).

**FATCA Form 8938:** Report foreign financial accounts exceeding $200,000 at year-end (or $300,000 at any point).

> US expat taxes in Vietnam are genuinely complex. Most Americans here work with a specialist US expat tax firm in addition to managing their Vietnamese PIT obligations.

---

## UK Expats: Key Considerations

UK residents are taxed on worldwide income. If you leave the UK and become non-UK resident under the Statutory Residence Test (SRT), your foreign income is generally not taxable in the UK.

Key points:

- The SRT has specific day-count rules. Get formal advice on breaking UK residency before assuming you are no longer subject to UK tax
- UK-source pension income may remain taxable in the UK depending on treaty provisions
- ISA income is UK tax-free, but Vietnam may tax it if you are a Vietnamese tax resident

---

## Filing Deadlines

| Obligation | Deadline |
|---|---|
| Employer PIT withholding declaration | Quarterly, by the last day of the month after the quarter (since 1 July 2026) |
| Annual employer PIT reconciliation | March 31 |
| Individual annual PIT return | April 30 |
| Self-employed quarterly PIT | 30th of month after quarter end |

---

## How to Get a Tax Code

Foreign individuals earning income in Vietnam need a personal Tax Identification Number (Ma So Thue / MST).

**Process:**

1. Apply at the local Tax Department or through your employer
2. Provide passport, Vietnamese visa or TRC, and basic personal details
3. Processing time: 5-10 working days

Once issued, all Vietnam-sourced income must be declared under this code.

---

## Common Mistakes Expats Make

1. **Assuming e-visa status removes tax obligations**: Tax residency depends on days spent, not visa type
2. **Ignoring the worldwide income rule**: Tax residents must declare all income globally, not just Vietnamese income
3. **Missing self-assessment obligations**: Remote workers paid by foreign employers must file themselves; no one withholds for them
4. **Not tracking days carefully**: The 183-day threshold is unforgiving; keep a travel log
5. **Forgetting home country obligations**: Paying Vietnamese PIT does not automatically reduce what you owe at home`,
  },

  'healthcare': {
    slug: 'healthcare',
    title: 'Healthcare and Insurance in Vietnam: Complete Expat Guide 2027',
    metaTitle: 'Healthcare and Insurance in Vietnam',
    subtitle: 'Public vs private hospitals, insurance tiers, what to expect, and how to avoid being caught without cover',
    excerpt: "Vietnam has excellent private hospitals in its major cities, but healthcare costs escalate quickly without the right insurance. This guide covers every option available to expats in 2027.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-04-01',
    readTime: '11 min read',
    category: 'Health & Wellbeing',
    ctaTitle: 'Questions About Your Vietnam Setup?',
    ctaBody: 'Whether it is visa, tax, or general relocation questions, our consultants cover the full picture of expat life in Vietnam.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Consultation',
    ctaSecondaryLink: '/services/consultation',
    ctaSecondaryText: 'View 1:1 Expert Session',
    content: `## The Bottom Line First

Vietnam's private healthcare system in HCMC and Hanoi is genuinely good: modern facilities, internationally trained doctors, reasonable costs by Western standards. But without insurance, a serious illness or accident can cost $5,000-50,000+. **Do not arrive without cover.**

---

## Understanding the Healthcare Landscape

### Public Healthcare

Vietnam's public hospitals are technically accessible to foreigners but have significant limitations:

- Staff rarely speak English
- Facility quality varies enormously
- Waiting times can be long
- Administrative processes are conducted entirely in Vietnamese

**Cost:** Very low. Consultations can be as little as $3-7 at public facilities. But this comes with the limitations above.

### Private Hospitals (Local Tier)

Mid-tier private hospitals exist in all major cities. Better facilities than public, some English-speaking staff, more predictable care quality.

**Cost:** Moderate. Consultation $20-50.

### International Hospitals

The gold standard for expats. Concentrated in HCMC and Hanoi.

**Ho Chi Minh City:**
- FV Hospital (French-Vietnamese): the most comprehensive, excellent emergency department
- Victoria Healthcare: multiple clinics, strong GP access
- Family Medical Practice: reliable GP network across multiple locations
- Raffles Medical: Singapore-standard care

**Hanoi:**
- Hanoi French Hospital
- VINMEC International Hospital (multiple locations nationally)
- Family Medical Practice Hanoi
- SOS International

**Da Nang:**
- Limited international options, a real consideration for families choosing between cities
- VINMEC Da Nang has improved facilities
- Danang Hospital has an international wing

---

## Healthcare Costs Without Insurance

| Procedure | Cost Range |
|---|---|
| GP consultation (private international) | $40-80 |
| Specialist consultation | $60-120 |
| Basic blood panel | $30-80 |
| X-ray | $30-70 |
| Emergency visit + basic tests | $200-500 |
| Appendicitis (3-day stay) | $3,000-6,000 |
| Normal childbirth | $2,500-6,000 |
| Major surgery | $15,000-60,000+ |
| Dental cleaning | $30-60 |
| Root canal | $100-300 |

---

## Insurance Options Explained

### Vietnam Social Health Insurance (BHYT)

- **Who it covers:** Employees at Vietnamese-registered companies
- **Employee cost:** ~1.5% of salary (employer contributes ~3%)
- **Coverage:** Public hospital access only
- **Verdict:** Not sufficient as standalone cover for most expats

### Regional Plans (Best Value for Asia-Based Expats)

Insurance plans covering Asia-Pacific. Good value if you plan to stay in Asia:

**Approximate cost:**
- Individual: $500-1,200/year
- Family: $1,500-3,000/year

**Coverage typically includes:**
- Inpatient care at private hospitals
- Outpatient (usually as add-on)
- Emergency evacuation within Asia
- Treatment in most Asian countries

**Does not typically include:** Treatment in the USA, UK, or EU.

**Verdict:** Excellent value for long-term residents who are comfortable accessing healthcare within Asia.

### International Plans (Full Global Coverage)

For expats who travel widely or want home-country treatment access:

**Approximate cost:**
- Individual: $1,500-3,500/year
- Family: $4,000-8,000+/year

**Coverage typically includes:**
- Worldwide (sometimes excluding USA to reduce premiums)
- Inpatient and outpatient
- Dental (add-on)
- Maternity (add-on, with waiting period)
- Emergency medical evacuation globally

**Verdict:** Worth it if you travel frequently, have pre-existing conditions best treated at home, or are risk-averse.

---

## Key Terms You Need to Understand

**Direct Billing:** The insurer pays the hospital directly: you do not pay upfront and claim back. Major international hospitals in HCMC and Hanoi have direct billing with most top insurers. **Always confirm before treatment.**

**Deductible / Excess:** The amount you pay out-of-pocket before insurance covers the remainder. Higher deductible = lower premium.

**Pre-existing Conditions:** Most insurers exclude or charge extra for existing health conditions. Disclose accurately: fraudulent non-disclosure can void all claims.

**Waiting Periods:** Maternity typically carries a 10-12 month waiting period. Buy before you plan to need it.

**Evacuation Cover:** Medical evacuation from Vietnam can cost $50,000-100,000+. This cover is non-negotiable.

---

## What to Look for When Choosing a Plan

1. **Does it cover your preferred hospital?** Confirm direct billing at FV Hospital, Family Medical Practice, or whichever facility you would use
2. **Geographic scope**: Asia-only vs. global (and whether USA is included)
3. **Inpatient vs. outpatient**: cheaper plans only cover hospitalization; outpatient adds routine GP visits
4. **Dental add-on**: worth having given Vietnam's quality and low prices
5. **Maternity**: if relevant, buy before trying to conceive
6. **24/7 support and online claims**: matters when you actually need to use it

---

## Dental Care in Vietnam: A Genuine Advantage

Vietnamese dental care is high quality and substantially cheaper than Western prices:

| Treatment | Vietnam | Western Countries |
|---|---|---|
| Full clean and scale | $30-60 | $100-250 |
| Tooth extraction | $20-60 | $100-400 |
| Root canal | $100-300 | $800-2,000 |
| Ceramic crown | $150-400 | $1,000-2,500 |
| Dental implant | $600-1,200 | $3,000-6,000 |
| Invisalign / aligners | $1,500-3,000 | $5,000-10,000+ |

Quality at established clinics is genuinely good. Look for internationally trained dentists, get a full written treatment plan with costs before proceeding.

---

## Mental Health Resources

An underserved topic for expats. Vietnam has limited English-language mental health options compared to Western countries:

- Online therapy platforms (BetterHelp, Talkspace) work well with Vietnam's fast internet
- English-speaking counselors do exist in HCMC. Expat Facebook groups are the best source of recommendations
- VINMEC and some international hospitals have psychiatry departments
- Adjustment difficulties, anxiety, and culture shock are common for new arrivals. Seek help early rather than late

Most international insurance plans now include some mental health cover. Check the annual limits (typically $2,000-5,000).

---

## Air Quality and Long-Term Health

A real consideration, particularly for Hanoi:

- Hanoi consistently ranks among the most polluted cities in Southeast Asia during winter months (October-January), according to IQAir's annual World Air Quality Reports
- HCMC is significantly better but still elevated compared to Western cities
- Air purifiers in apartments are widely recommended and available
- This is an important factor for anyone with respiratory conditions, asthma, or young children

---

## Vaccinations Before You Arrive

Standard recommendations for Vietnam include:

- Hepatitis A and B
- Typhoid
- Japanese Encephalitis (if spending time in rural areas)
- Rabies (if working with animals or in rural settings)
- Standard adult boosters: Tetanus, MMR, COVID-19 (follow current guidelines)

Vietnam has seasonal dengue fever (no widely available vaccine, managed through mosquito avoidance).

---

## Practical Steps When You Arrive

1. Sort insurance **before you arrive**. Do not land uncovered
2. Register with a GP clinic in your **first week**. Establish a relationship before you are sick
3. Save your nearest international hospital emergency number in your phone (FV Hospital HCMC: 028 5411 3333)
4. Carry your insurance card or have digital policy details accessible
5. Know your nearest emergency facility before you need it`,
  },

  'digital-nomads': {
    slug: 'digital-nomads',
    title: 'Digital Nomad in Vietnam 2027: The Honest Visa, Tax and Lifestyle Guide',
    metaTitle: 'Digital Nomad in Vietnam 2027',
    subtitle: 'Vietnam still has no official digital nomad visa. Here is what is actually available, what is legal, and how to make it work.',
    excerpt: "Vietnam is one of Asia's top digital nomad destinations, but the legal situation is more nuanced than most guides admit. A clear-eyed breakdown of your real options.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-23',
    readTime: '13 min read',
    category: 'Visas & Residency',
    ctaTitle: 'Want to Stay in Vietnam Long-Term?',
    ctaBody: "If you're ready to move beyond the 90-day cycle, we can help structure a proper long-term visa or residency through investment, work, or business setup.",
    ctaLink: '/contact',
    ctaLinkText: 'Talk to an Expert',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore TRC Options',
    content: `## The Reality Check

Vietnam consistently ranks among Asia's top digital nomad destinations: low costs, excellent internet, great food, vibrant culture. But there is a common misconception: Vietnam does **not** have an official digital nomad visa, and the legal status of remote work is genuinely murky.

This guide cuts through the noise and tells you what is actually available, what is legal, and how most people navigate the situation in practice.

**Update, 23 November 2026:** New law passed 21 November 2026 (Resolution 59/2026/QH16), effective 1 January 2027. It directs a controlled pilot of visa and residence rules for foreigners working remotely, but no rules have been published and there is still no digital nomad visa to apply for. Current visa rules still apply. [Read our update on the 2027 visa changes](/blog/vietnam-visa-changes-2027).

---

## Your Visa Options

### The E-Visa (Most Common)

Vietnam's e-visa is the standard entry document for most nationalities:

- **Eligible:** all countries and territories
- **Duration:** Up to 90 days
- **Entry:** Single or multiple entry
- **Government fee:** US$25 single entry, US$50 multiple entry
- **Processing:** The Immigration Department says 3 working days after you pay
- **Renewability:** Cannot extend. You must exit and re-enter

For nomads staying under 90 days at a time, this is the cleanest option. Apply through the official Vietnam immigration portal.

The limitation: you must exit every 90 days. For some this is fine (a quick trip to Cambodia or Thailand). For others, it becomes expensive and disruptive over time.

### The Business Visa (DN)

- **Duration:** 90 days, single or multiple entry
- **Requires:** Invitation letter from a Vietnamese company or official body
- **Advantage:** Can potentially be extended in-country
- **Who uses it:** Expats with an existing Vietnamese business contact

Not accessible for solo nomads without local connections.

### The Investment Visa (DT)

Available to those who actively invest in a Vietnamese company:

- **Requirements:** Active investment in a Vietnamese-registered entity
- **Duration:** 1-5 years depending on investment amount
- **Path to:** TRC (Temporary Residence Card)

For serious long-termers who want to establish a proper business base. Not a nomad option, but worth knowing about if your plans evolve.

### The Special Visa Exemption Card (SVEC)

A significant new option introduced by Decree No. 221/2025/ND-CP in August 2025:

- **Validity:** 5 years
- **Entry:** Multiple entry
- **Stay per visit:** Up to 90 days
- **Advantage:** No repeated visa applications for 5 years

The application process and eligibility criteria are still being fully operationalized. Check current official guidance before planning around this.

### The Golden Visa (Proposed)

As of April 2026, Vietnam's Golden Visa remains a proposal. The Tourism Advisory Board recommended it in April 2025. There is no legislation, no application process, and no confirmed timeline. Do not plan around this.

Resolution 59/2026/QH16 (passed 21 November 2026, effective 1 January 2027) directs a controlled visa pilot for foreigners working remotely. That is not a Golden Visa, and the pilot rules have not been published. See our [2027 visa changes update](/blog/vietnam-visa-changes-2027).

---

## The Legal Status of Remote Work

This is where most guides get vague. Here is the honest breakdown.

### What the Rules Actually Say

**Working remotely for a foreign employer, paid by a foreign entity, on an e-visa:** This exists in a legal gray area. Vietnamese immigration law does not explicitly authorize it. There is no known case of a foreigner being deported or penalized for working remotely for a non-Vietnamese employer on an e-visa.

The government appears to tolerate it, and there is a clear economic interest in attracting high-earning remote workers to the country.

**Working for a Vietnamese company on an e-visa:** Requires a valid work permit. No gray area here.

**Earning income from Vietnamese clients while on an e-visa:** Technically taxable and may require business registration, even if payments are made to an overseas account.

### The Practical Reality

Thousands of digital nomads work remotely from Vietnam on e-visas every year without issue. However:

- The legal gray area is real and may tighten as the government develops its position
- The bigger practical risk is on the banking and home-country tax side rather than Vietnamese immigration enforcement
- If you are earning Vietnam-sourced income, you technically have obligations here

**Honest advice:** If you are working for a non-Vietnamese employer and staying under 183 days per year, the practical risk is very low. If you want to build a long-term base, structure it properly.

---

## The 183-Day Tax Threshold

The most important number for any nomad in Vietnam:

- **Under 183 days/year:** Non-resident. Only Vietnam-sourced income is taxed (flat 20%). If you earn from foreign clients, realistic Vietnamese tax exposure is near zero.
- **183+ days/year:** Tax resident. Vietnam taxes **worldwide income** at progressive rates of 5-35%.

Many nomads deliberately manage their time to stay under 183 days per calendar year. This is legal when done transparently. It is understanding the rules, not evading them.

Track your entry and exit dates from the first day. Vietnamese immigration records all border crossings electronically.

**Do not forget your home country taxes.** Staying under 183 days in Vietnam does not automatically make you a non-resident in your home country. Understand your global tax position.

Full details in our [Vietnam Tax Guide for Expats](/guides/taxes).

---

## Best Cities for Digital Nomads

### Ho Chi Minh City (Saigon)

Vietnam's commercial capital. The most international, most connected, most socially active.

**Pros:** Fast internet everywhere, hundreds of cafes and co-working spaces, best food variety, strong and active expat community, easy international flights, best healthcare access.

**Cons:** Traffic is intense, air quality moderate, more expensive than other Vietnamese cities.

**Best neighbourhoods:** Binh Thanh (creative, affordable), District 1 (central, convenient), Thao Dien (quieter, greener, popular for longer stays).

### Da Nang

The rising star. Smaller, more relaxed, beach access, growing infrastructure.

**Pros:** Beach 10 minutes from the center, substantially cheaper than HCMC, less traffic, good weather most of the year, growing nomad community.

**Cons:** Smaller social scene, fewer international healthcare options, typhoon risk September-November.

**Best neighbourhoods:** My Khe beach area, An Thuong (known locally as the "foreigners' street").

### Hanoi

Vietnam's capital. More traditional, more cultural, more bureaucratic.

**Pros:** Richer history and culture, slightly cheaper than HCMC overall, excellent food scene.

**Cons:** Worst air quality of the three (especially October-March), colder winters, less international in feel.

**Best neighbourhoods:** Tay Ho (West Lake), Ba Dinh.

---

## Internet Quality

Vietnam's internet is one of its underrated strengths:

- Fiber to the home: widely available at 200-500 Mbps for $10-20/month
- Mobile data (4G): fast and cheap at $5-15/month for unlimited plans
- Providers: Viettel, VNPT, FPT Telecom (all reliable)
- Cafe wifi: universally available and usually fast
- VPN: recommended (some services are blocked, and it is standard practice among expats)

{{holafly:nomad}}

---

## Co-Working Spaces

**HCMC:**
- Toong (multiple locations, reliable, professional)
- Dreamplex (premium, community-focused, regular events)
- Kafnu (high-end, sleek, central)

**Da Nang:**
- Toong Da Nang
- The Nest (casual, beach-adjacent)

**Cost:** $80-200/month for full-time hot desk; $150-350/month for dedicated desk with meeting room access.

Many cafes in Vietnam are built for people to work from. A $2 coffee buys you hours of wifi, power, and air conditioning.

---

## Practical Setup Checklist

When you arrive:

- Get a local SIM at the airport (Viettel is recommended for coverage; ~200,000 VND / $8 with data)
- Set up a monthly data plan (~150,000-200,000 VND/month for unlimited 4G)
- Download Grab (transport and food delivery)
- Set up a VPN before arrival (some services are blocked without one)
- Arrange accommodation with confirmed fast wifi before landing
- Start tracking your entry date for the 183-day count

---

## Banking and Money

Without a work permit and long-term visa, opening a Vietnamese bank account is difficult. What nomads actually do:

- **Wise:** Best for international transfers. Holds VND. Works at all ATMs. Most popular tool among expats.
- **Revolut:** Similar to Wise. Better for EUR/GBP-based users.
- **Charles Schwab Investor Checking (USA):** Refunds all ATM fees globally. The gold standard for American nomads.
- **Cash from ATMs:** Agribank and BIDV have lower fees. ATMs charge 30,000-60,000 VND per foreign-card withdrawal.

---

## Community and Social Life

- **Facebook Groups:** "Expats in Ho Chi Minh City", "Da Nang Expats", "Digital Nomads Vietnam". Join before you arrive
- **Meetup.com:** Regular nomad and expat meetups in HCMC and Da Nang
- **InterNations:** More formal professional network
- **Bumble BFF:** Works in Vietnam for non-romantic social connections

The language barrier is real but improving. Basic Vietnamese phrases are appreciated and genuinely open doors with locals.`,
  },

  'renting': {
    slug: 'renting',
    title: 'Renting an Apartment in Vietnam: Complete Expat Guide 2027',
    metaTitle: 'Renting an Apartment in Vietnam',
    subtitle: 'Finding your place, avoiding scams, negotiating leases, and what to watch out for in every major city',
    excerpt: "Vietnam's rental market has no shortage of apartments, but finding the right one at the right price takes local knowledge. This guide covers everything from search to signing.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-24',
    readTime: '11 min read',
    category: 'Housing & Real Estate',
    ctaTitle: 'Getting Established in Vietnam?',
    ctaBody: "Once you have found your apartment, the next step is sorting your long-term visa or residency status. We can handle that side completely.",
    ctaLink: '/contact',
    ctaLinkText: 'Talk to Us About Your Visa',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore TRC Options',
    content: `## Before You Search

**Rent short-term first.** Stay in a hotel, a serviced apartment or an Airbnb for your first 2-4 weeks before committing to a long-term lease. Many expats regret signing a lease based purely on online research. The neighbourhood you thought you wanted is often not the one you end up loving.

If you book an Airbnb in an apartment building, check where it stands. Apartment short stays are currently restricted under the 2023 Housing Law and Decree 339/2026/ND-CP, except registered tourist apartments in Ho Chi Minh City. From 1 July 2027 they become legal nationally, subject to each building's security and order rules. Wherever you stay, your host must declare your temporary residence to the police. Ask them to confirm it has been done.

---

## Short Stays and the Law

Short stays in apartments are in a transition period.

- **Now:** the 2023 Housing Law bans using an apartment for non-residential purposes, and Decree 339/2026/ND-CP, in force since 26 August 2026, sets fines for it. Renting an apartment out for people to live in is allowed.
- **Ho Chi Minh City:** Decision 19/2026/QD-UBND, in force since 25 April 2026, allows tourist apartment rental if the apartment is registered as a tourist accommodation establishment.
- **From 1 July 2027:** the amended Housing Law allows apartments to be rented for accommodation nationally, subject to security and order conditions under the apartment management regulation. The detailed rules have not yet been published.

Building rules (noi quy) bind tenants and guests as well as owners. In Ho Chi Minh City, Decision 19/2026 requires operators to make tenants follow them. If building management turns away short-stay guests, the building's rules apply to you, so take it up with your host and keep a backup option. Before you book, ask the host whether the building allows short stays.

For the full position, including current fines and what changes in 2027, see [is Airbnb legal in Vietnam](/blog/vietnam-airbnb-apartment-rental-law-2027).

---

## Where to Search

**Online:**

- **Batdongsan.com.vn**: Vietnam's main property platform. In Vietnamese but Google Translate handles it well.
- **Nhatot.com**: More user-friendly for foreigners. Good selection.
- **Facebook Marketplace / expat Facebook groups**: "Expats in HCMC Apartments", "Hanoi Housing for Expats". Often the best source of quality listings shared within the community.

**On the Ground:**

- Walk target neighbourhoods and look for signs: "Phong Cho Thue" (Room for Rent), "Nha Cho Thue" (House for Rent)
- Ask local cafes and guesthouses for leads
- Connect with other expats who often know of apartments through word of mouth before they are publicly listed

**Real Estate Agents:**

Agents are common in Vietnam and are typically free for the tenant (paid by the landlord on successful lease). Quality varies significantly. Get agent recommendations from the expat community rather than using unknown walk-in agents.

For an agency option, we recommend [Nest Living: apartments for rent in Hanoi, Ho Chi Minh City and Da Nang](https://nestliving.vn).

---

## Neighbourhood Guides

### Ho Chi Minh City

**District 1 (Ben Nghe / Pham Ngu Lao):** The most central, most convenient, most expensive. Good for short stays or if walkability is your priority. Noisy and more touristy than residential.

**Binh Thanh:** Adjacent to District 1 but more local in feel. Growing creative scene. Popular with younger expats and digital nomads. Good value relative to proximity to the center.

**Thao Dien (District 2 / Thu Duc City):** The family expat hub. Green, quieter, excellent cafe culture, walking distance to international schools. Slightly elevated prices but widely considered the most liveable for longer-term stays.

**District 7 / Phu My Hung:** Planned, clean, good infrastructure. Popular with Korean and Japanese expats. More suburban atmosphere.

### Hanoi

**Tay Ho (West Lake):** The traditional expat enclave. Villas, lake views, Western restaurants and cafes, good international school access. Most expensive area outside central districts.

**Hoan Kiem / Ba Dinh:** Central and historic. Charming but noisy. Better suited to shorter stays.

**Cau Giay / My Dinh:** More modern and practical. Popular with those working in tech or government-adjacent sectors.

### Da Nang

**My Khe Beach Area:** Walking distance to the beach. The main tourist and expat zone.

**An Thuong:** Often called the "foreign neighbourhood." Concentrated expat cafes, restaurants, and housing. Strong community feel.

**Son Tra Peninsula:** More residential and scenic but a longer commute to the city center.

---

## What to Expect to Pay

### Ho Chi Minh City

| Type | Neighbourhood | Monthly |
|---|---|---|
| Studio / 1BR | District 1 | $400-700 |
| Studio / 1BR | Binh Thanh | $300-550 |
| 1BR modern apartment | Thao Dien | $600-1,000 |
| 2BR modern apartment | Thao Dien | $900-1,500 |
| 3BR villa | Thao Dien | $1,500-4,000 |

### Hanoi

| Type | Neighbourhood | Monthly |
|---|---|---|
| 1BR apartment | Tay Ho | $500-900 |
| 2BR apartment | Tay Ho | $800-1,500 |
| Villa | Tay Ho | $1,200-3,500 |
| 1BR apartment | Cau Giay | $400-700 |

### Da Nang

| Type | Monthly |
|---|---|
| 1BR apartment | $250-500 |
| 2BR apartment | $400-800 |
| Beach view apartment | $500-900 |

---

## The Lease Agreement

This is where many expats get into trouble. Vietnam has weak tenant protection laws compared to most Western countries.

The building's rules (noi quy) also bind you as a tenant. In Ho Chi Minh City, Decision 19/2026/QD-UBND requires operators to make tenants follow the building rules, so ask to see them before you sign.

### What a Good Lease Includes

- Full names and passport numbers of both parties
- Complete property address including unit number
- Lease term (typically 6 or 12 months)
- Monthly rent (specify currency: VND or USD; most expat leases are in USD)
- Payment schedule (monthly or quarterly)
- Security deposit amount (typically 1-2 months rent)
- What is included: utilities, internet, parking, cleaning service
- Rent increase terms (if any) during the fixed term
- Early termination clause: notice period and penalty
- Maintenance responsibilities: who pays for what

### Red Flags to Watch For

- **No written contract**: always insist on one, even with a seemingly trustworthy landlord. In Ho Chi Minh City, Decision 19/2026/QD-UBND allows written or electronic rental contracts and does not require them to be notarised.
- **Utilities unspecified**: get electricity terms in writing (see below)
- **No move-in condition documentation**: document everything with photos before signing
- **Very short notice period**: you want at least 30 days from either side

### Language

Many leases are in Vietnamese only. Either have a trusted Vietnamese speaker review it, or request a bilingual version. The **Vietnamese text is legally binding**: in any dispute, the Vietnamese version takes precedence in Vietnamese courts.

### After You Sign: Temporary Residence Declaration

Once you move in, your temporary residence at the new address must be declared to the police. For foreigners, the landlord or accommodation provider makes the declaration, not you. An electronic declaration must be made immediately on your arrival. A paper declaration goes to the ward or commune police within 12 hours, or 24 hours in remote areas. Ask your landlord to confirm it has been done and keep a record, because you will need it for a TRC application.

See the registration section of our [first week guide](/guides/first-week) for how it works.

---

## Common Scams and How to Avoid Them

### The Inflated Electricity Bill

The most common issue. Vietnam's official electricity rate is 3,000-4,000 VND/kWh. If you are being charged 5,000-7,000 VND/kWh, you are being overcharged.

**Fix this in the lease:** Specify that the electricity rate equals the official EVN (national utility) published rate.

### The Deposit Dispute

Landlord claims damage at move-out to retain the security deposit.

**Protection:** Take timestamped photos and video of every room, wall, and appliance at move-in. Email them to yourself (creates a tamper-proof timestamp). Do the walkthrough with the landlord present where possible.

### The Bait-and-Switch Listing

Advertised at an attractive price, then "just rented" when you call, followed by a pitch for a more expensive property. Walk away.

### The Absentee Landlord

Property is managed by an agent with no authority to approve repairs. Maintenance requests disappear. Ask before signing who your actual contact is for day-to-day issues.

---

## Utilities: What You Need to Know

**Electricity:** Vietnam's state utility (EVN) sets published rates. Running AC constantly in HCMC's heat can push bills to $80-150/month for a one-bedroom. Clarify in writing who pays and at what rate.

**Water:** Generally very cheap ($5-15/month). Usually included in rent.

**Internet:** Getting your own fiber line is recommended (FPT, VNPT, or Viettel: $10-20/month for 200+ Mbps) rather than relying on landlord-provided wifi, which may be slow or shared with other units.

---

## Furnished vs. Unfurnished

Most expat apartments are furnished, ready to move in. Before signing:

- Test the AC (critical in HCMC's heat)
- Check the hot water heater
- Assess the mattress quality
- Verify the washing machine works

Unfurnished apartments have cheaper rent but require you to buy or rent furniture. Only worth it if you are committing to 2+ years.

---

## Getting Your Deposit Back

When moving out:

1. Give notice as specified in your lease (typically 30-60 days)
2. Arrange a walkthrough with the landlord before your departure date
3. Address any agreed cleaning or minor repairs beforehand
4. Get deposit return confirmed in writing with a specific date
5. Your move-in photos are your best protection if there is a dispute

Vietnamese law requires deposit return within a certain period, but enforcement is weak. A positive landlord relationship throughout the tenancy is your best practical guarantee.`,
  },

  'banking': {
    slug: 'banking',
    title: 'Banking in Vietnam for Foreigners 2027: A Practical Guide',
    metaTitle: 'Banking in Vietnam for Foreigners 2027',
    subtitle: 'Opening accounts, sending money home, what banks will and will not do for expats, and the best alternatives',
    excerpt: "Opening a Vietnamese bank account as a foreigner is possible but requires the right documentation. Here's exactly what you need, which banks work best for expats, and the best alternatives if a local account is out of reach.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-04-01',
    readTime: '10 min read',
    category: 'Finance & Money',
    ctaTitle: 'Getting Set Up for the Long Term?',
    ctaBody: 'A TRC or work permit unlocks proper banking access and a lot more. We handle the paperwork and make sure everything goes through correctly.',
    ctaLink: '/contact',
    ctaLinkText: 'Talk to Us',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore TRC Options',
    content: `## Can Foreigners Open a Vietnamese Bank Account?

**Yes, but requirements vary by bank and by your visa status.**

In general:

- **Easiest:** Foreigners with a TRC (Temporary Residence Card) or valid work permit
- **Possible:** Foreigners with a long-stay visa (business visa, investor visa)
- **Difficult:** Foreigners on tourist visas or e-visas
- **Nearly impossible:** Tourists with no long-term documentation

Some banks have become more foreigner-friendly in recent years; others have added bureaucratic hurdles. The situation changes frequently and varies by branch.

---

## Required Documents

1. Passport (original and photocopy)
2. Valid Vietnamese visa (original and photocopy)
3. TRC or Work Permit (if you have one, significantly increases your chances)
4. Proof of address in Vietnam (utility bill, lease agreement, or hotel registration)
5. Initial deposit (typically 500,000-2,000,000 VND / $20-80)
6. Tax identification number (MST), increasingly required by larger banks

> Branch staff interpretation varies significantly. Going to a foreigner-friendly branch in an expat-dense area (Thao Dien in HCMC, Tay Ho in Hanoi) consistently produces better outcomes than smaller local branches.

---

## Best Banks for Expats

### VPBank

Widely considered the most foreigner-friendly by the expat community:

- English-speaking staff at major branches
- Accepts e-visa holders at some branches (branch-dependent, worth calling ahead)
- Good mobile app with English interface
- Relatively smooth international transfer process

### Techcombank

- Modern app with a good user experience
- English-language interface available
- Requires TRC or work permit at most branches
- Popular among expats employed by local or foreign companies

### BIDV

- State-owned and reliable
- Wide branch and ATM network nationally
- More bureaucratic than private banks
- Works well for those with full documentation

### Vietcombank

- Largest bank in Vietnam, most ATMs nationwide
- More bureaucratic than private banks
- Better suited to long-term residents with complete documentation

### HSBC Vietnam

- International standards and process
- Global account linking possible if you already bank with HSBC internationally
- Higher minimum balance requirements
- Easiest for those with an existing HSBC relationship

---

## What You Can Do with a Vietnamese Account

- Receive VND salary payments
- Pay rent and utilities by transfer
- Access ATMs nationwide at zero fee (own bank) or minimal fee (other banks)
- Pay via local QR apps (ZaloPay, VNPAY, MoMo)
- Send money internationally (with documentation of income source)
- Receive international transfers

---

## International Money Transfers

### Sending Money Out of Vietnam

Requires documentation of the legal source of funds. Employment income supported by tax receipts is straightforward. Large undocumented transfers may be blocked. Banks typically require tax payment receipts for transfers above certain thresholds.

### Receiving Money into Vietnam

Generally smoother. Large incoming transfers may require a brief explanation of source. Works well for remote workers receiving salary from abroad.

### Best Transfer Tools

| Service | Best For | Fee | Speed |
|---|---|---|---|
| Wise (formerly TransferWise) | Mid-size transfers ($500-10,000) | 0.5-2% | 1-3 days |
| Revolut | Small, frequent transfers | Low | Same day |
| Bank wire | Large formal transfers | $20-50 flat | 1-5 days |
| Western Union | Cash pickup option | Higher | Varies |

**Wise is the most popular tool among expats in Vietnam**: transparent fees, good exchange rates, VND is a supported currency.

---

## If You Cannot Open a Vietnamese Account

Many shorter-term expats and digital nomads never open a local account and function perfectly well without one.

### Wise Multi-Currency Account

- Hold VND, USD, EUR, GBP, and others in one place
- Debit card works at all Vietnamese ATMs and contactless merchants
- Best exchange rates available to individual users
- No Vietnamese bank account required
- The most widely recommended tool in the expat community

### Revolut

- Similar to Wise
- Better for Europeans (EUR/GBP-based)
- Works at all ATMs in Vietnam

### International Cards with Low Fees

- **Charles Schwab Investor Checking (USA):** Refunds all ATM fees worldwide. The gold standard for American travelers and expats.
- **Starling Bank (UK):** No foreign transaction fees, easy ATM access
- **Monzo (UK):** Works well internationally, popular with UK expats

### Cash (VND)

Still widely used in Vietnam, particularly for markets, street food, smaller shops, and landlord rent payments. Getting sufficient VND from ATMs is easy. The fee per withdrawal is your only cost.

---

## ATMs: What to Know

- **Most ATMs available:** Vietcombank, BIDV, Agribank (distributed across all cities)
- **Withdrawal limits:** Typically 2,000,000-5,000,000 VND per transaction ($80-200). Multiple transactions in one session generally work.
- **Fees for foreign cards:** 30,000-60,000 VND ($1.20-2.50) per withdrawal, plus whatever your own bank charges
- **Skimming risk:** Use ATMs inside bank branches or at hotel lobbies rather than standalone street ATMs where possible

---

## Mobile Payment Apps

Vietnam has a fast-evolving mobile payment ecosystem:

- **MoMo:** Most popular Vietnamese e-wallet. Increasingly accessible to foreigners with a Vietnamese phone number and basic ID.
- **ZaloPay:** Integrated with Zalo (Vietnam's equivalent of WhatsApp)
- **VNPAY:** QR-based payment accepted at most supermarkets, restaurants, and larger shops
- **GrabPay:** Integrated with the Grab app (simplest for paying rides and food delivery)

These apps increasingly accept Visa and Mastercard, meaning basic functionality does not require a local bank account.

---

## Getting Paid as a Freelancer or Remote Worker

The cleanest setup for remote workers:

1. Invoice and receive payment through a home-country business entity (sole trader, LLC, limited company)
2. Receive into a home-country or Wise account
3. Transfer to Vietnam as needed for living expenses
4. Maintain clear records of all transfers in and out

This is not tax advice. Speak with an accountant familiar with both your home country obligations and Vietnamese requirements. See our [Vietnam Tax Guide](/guides/taxes).

---

## Where This Is Headed

Vietnam's banking sector is rapidly digitizing. Cashless payment is increasingly standard in cities: QR codes are accepted at most shops, restaurants, and markets. The practical situation for expats improves year by year, particularly for those with TRCs or work permits. For nomads and shorter-term visitors, Wise and Revolut fill the gap effectively and most do not feel the absence of a local account.`,
  },

  'international-schools': {
    slug: 'international-schools',
    title: 'International Schools in Vietnam 2027: The Complete Guide for Expat Families',
    metaTitle: 'International Schools in Vietnam 2027',
    subtitle: 'Costs, curricula, top schools in HCMC and Hanoi, application timelines, and how to choose',
    excerpt: "Vietnam's international school sector has expanded significantly in recent years. Fees range from $10,000 to $38,000 per year. This guide covers every option so you can plan your family's move accurately.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-04-01',
    readTime: '13 min read',
    category: 'Family & Education',
    ctaTitle: 'Planning a Family Move to Vietnam?',
    ctaBody: 'School fees are the biggest variable in a family budget. Our consultants can walk you through school options, visa requirements for children, and the full family setup.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Family Consultation',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore TRC Options',
    content: `## The Education Landscape

Vietnam offers three pathways for expat children: public schools (Vietnamese curriculum, free), private bilingual schools (mid-range fees, mixed curriculum), and international schools (full English-medium, internationally recognised curricula). Most expat families with children choose international schools for continuity, language, and university pathway considerations.

The number of international schools in Vietnam has grown significantly over the past decade, driven by both the growing expat population and affluent Vietnamese families seeking global education standards.

---

## Education Pathways Compared

| Type | Language | Annual Cost | Best For |
|---|---|---|---|
| Public school | Vietnamese | Free (since Sept 2025) | Long-term residents, Vietnamese-speaking children |
| Private bilingual | English + Vietnamese | $3,000-8,000 | Budget-conscious families, bilingual development |
| International school | Primarily English | $10,000-38,000 | Most expat families |

### Public Schools: Free But Challenging

From September 2025, public school tuition in Vietnam is officially free, including for foreign children with valid visas. However:

- Almost all instruction is in Vietnamese
- Foreign children typically need 2-3 years of intensive Vietnamese study before joining mainstream classes
- This works well for families committing to 5+ years in Vietnam and wanting deep cultural integration
- Not practical for most expat families on shorter assignments

### Bilingual Private Schools

A growing middle ground. English-medium core subjects with Vietnamese integration:

- Much lower fees than international schools
- Less internationally recognised curriculum
- Can work well for primary-age children who will continue education in Vietnam

---

## International School Curricula

### International Baccalaureate (IB)

The most universally recognised pathway. Three programs:
- PYP (Primary Years Programme): Ages 3-12
- MYP (Middle Years Programme): Ages 11-16
- DP (Diploma Programme): Ages 16-19 (the globally recognised university entry qualification)

**Good for:** Families who may move between countries, students targeting universities globally.

### British Curriculum (IGCSE / A-Levels)

The pathway most familiar to UK, Australian, and international families. Strong in Vietnam with several British international schools.

**Good for:** Families planning to return to UK, Australia, or attend UK-standard universities.

### American Curriculum (AP / SAT)

Follows the US K-12 system, culminating in Advanced Placement exams. Best preparation for US university applications.

**Good for:** American families or those targeting US universities.

### Canadian and Singapore-Cambridge

Both offer strong academic reputations. Singapore-Cambridge is particularly respected across Asian universities.

---

## Top Schools in Ho Chi Minh City

HCMC has the widest selection of international schools in Vietnam. The following are consistently cited as the strongest:

### ISHCMC (International School Ho Chi Minh City)
- Curriculum: IB (PYP, MYP, DP)
- Approx. annual fees: $25,000-35,000
- Location: District 2 / Thao Dien
- Notes: Established, strong IB results, large expat community

### BIS HCMC (British International School)
- Curriculum: British (Early Years through A-Level)
- Approx. annual fees: $20,000-32,000
- Location: District 2 and District 7 campuses
- Notes: Part of the Nord Anglia group, strong extracurricular programme

### SSIS (Saigon South International School)
- Curriculum: US curriculum (AP)
- Approx. annual fees: $18,000-28,000
- Location: District 7 / Phu My Hung
- Notes: Strong US college placement record

### Canadian International School
- Curriculum: Canadian / IB
- Approx. annual fees: $22,000-35,000
- Location: Binh Thanh
- Notes: Strong bilingual (English/French) programme option

### ACST (Australian International School)
- Curriculum: Australian curriculum
- Approx. annual fees: $15,000-25,000
- Location: District 2
- Notes: Smaller and more community-feel than larger schools

> Annual fee ranges are approximate for 2025-26 and cover tuition only. Add registration fees (typically $1,000-3,000 one-off), capital levy, and activities fees.

---

## Top Schools in Hanoi

### Hanoi International School (HIS)
- Curriculum: IB
- Approx. annual fees: $20,000-30,000
- Location: Tay Ho

### British International School Hanoi (BIS)
- Curriculum: British
- Approx. annual fees: $18,000-28,000
- Location: Long Bien

### Lycee Francais Alexandre Yersin
- Curriculum: French National (Baccalaureat)
- Fees: Lower than most international schools
- Notes: Best option for French-speaking families

### UNIS Hanoi (United Nations International School)
- Curriculum: IB
- Approx. annual fees: $25,000-35,000
- Notes: Strong global community, competitive entry

---

## Da Nang: Limited But Growing

Da Nang has fewer international school options than HCMC or Hanoi. This is a real consideration for families choosing between cities.

- **Da Nang International School:** IB curriculum, fees approximately $12,000-20,000/year
- **Horizon International School:** British curriculum, more affordable fees
- **Babylon International School:** Smaller, preschool through primary

Families in Da Nang with secondary-age children sometimes choose to board in Hanoi or HCMC, or relocate.

---

## The Real Cost of International School

Headline tuition fees are not the full picture:

| Cost Item | Typical Range |
|---|---|
| Annual tuition | $15,000-35,000 |
| One-time registration fee | $1,000-3,000 |
| Annual capital levy | $500-2,000 |
| Uniforms | $200-500 |
| Lunch programme | $800-1,500/year |
| School bus | $1,000-2,500/year |
| School trips and activities | $500-2,000/year |
| **True annual cost** | **$18,000-45,000+** |

For a family with two school-age children at a top international school in HCMC, total annual school costs (fees plus extras) can exceed $40,000-90,000 depending on the schools chosen, typically the largest single item in an expat family budget.

---

## Applying to International Schools

### Timeline

- **Top schools in HCMC and Hanoi have waiting lists**, particularly at desirable entry years (Nursery, Year 1, Year 7, Year 10)
- Apply **6-12 months** before your intended start date
- Many schools require an assessment or interview as part of the admissions process
- Some schools hold places for late-notice corporate relocations. Ask admissions about this

### What to Prepare

- Copies of last 2 years of school reports
- Passport copies for child and parents
- Proof of family visa/residency status (or planned status)
- Completed application form and application fee ($100-300)
- Teacher reference letters (some schools require)

### Entry Assessments

Most schools assess English language ability and academic readiness. Non-English-speaking children may be placed in English as an Additional Language (EAL) support programmes.

---

## Kindergartens and Nurseries

For younger children (ages 1-5), options are more varied and generally more affordable:

- International nurseries and kindergartens: $500-2,000/month
- Vietnamese private preschools with some English: $200-600/month
- Many expat families use a combination of local nanny and playgroup

Popular international nursery brands in HCMC: Little Dreamers, Saigon Star, Maple Bear Canadian Preschool.

---

## University Pathways

Students completing IB Diploma or A-Levels in Vietnam are generally competitive applicants for:

- UK universities (IB or A-Levels both accepted)
- Australian universities (IB accepted)
- US universities (IB or AP; additional SAT/ACT recommended)
- Asian universities in Singapore, Hong Kong, Japan (IB widely recognised)

Vietnam has several international university campuses (RMIT Vietnam, BUV: British University Vietnam) for students who want to stay.

---

## Key Questions to Ask Schools

1. What is your EAL (English as an Additional Language) support programme?
2. What is the student-teacher ratio?
3. What university placement results did your last DP cohort achieve?
4. What is the expat vs. local student ratio?
5. What provisions exist for mid-year entry?
6. Are there scholarship or financial assistance programmes?`,
  },

  'retirement': {
    slug: 'retirement',
    title: 'Retiring in Vietnam 2027: The Honest Guide',
    metaTitle: 'Retiring in Vietnam 2027',
    subtitle: "There's no retirement visa. Here's what long-term retirees actually do instead.",
    excerpt: "Vietnam doesn't have a retirement visa, and that surprises nearly everyone who researches it. This guide covers your real long-term stay options, the true cost of retirement, and what life as a retired expat in Vietnam looks like.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-23',
    readTime: '11 min read',
    category: 'Visas & Residency',
    ctaTitle: "Planning Long-Term Stay in Vietnam?",
    ctaBody: "Whether it's an investment TRC, business visa, or another route, we'll find the cleanest long-term solution for your situation.",
    ctaLink: '/contact',
    ctaLinkText: 'Book a Consultation',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore TRC Options',
    content: `## The First Surprise: No Retirement Visa

Unlike Thailand (Retirement Visa), the Philippines (SRRV), or Malaysia (MM2H), Vietnam does not have a visa category based on retirement, age, or pension income. This surprises nearly everyone who researches it.

There is no Vietnamese immigration law provision that says "you are retired, therefore you may stay." This means retirees in Vietnam use the same visa pathways as everyone else, and you need to understand which ones work for your situation.

---

## Long-Term Stay Options for Retirees

### Option 1: The E-Visa Cycle (Most Common for Early Retirees)

Many retirees, particularly those under 65 and in good health, simply live on a rolling e-visa:

- E-visa valid up to 90 days, US$50 for multiple entry
- Exit and re-enter every 90 days (typically a quick trip to Cambodia, Thailand, or Malaysia)
- Very low administrative burden
- Annual cost of visa runs: $400-1,000 (flights + accommodation for border crossing)

**Pros:** Simple, flexible, no bureaucracy
**Cons:** Quarterly disruption, cannot open a bank account easily, no permanent base feeling

**Practical reality:** Thousands of retirees do this for years without issue. As long as you are not working for Vietnamese employers or earning Vietnam-sourced income, it works.

### Option 2: Investment Visa + TRC

The most secure long-term option for retirees with capital:

- Invest in a Vietnamese company or approved investment vehicle
- Qualify for an Investment Visa (DT) leading to TRC
- TRC valid 1-5 years depending on investment amount, renewable
- Gives you the right to open bank accounts, own property, and live without visa runs

**Investment thresholds for TRC:**
- 3 billion VND (~$120,000): TRC up to 2 years
- 50 billion VND (~$2,000,000): TRC up to 5 years

See our [TRC Application service](/services/trc-application) for the full process.

**Pros:** Stability, banking access, property ownership eligibility, no visa runs
**Cons:** Capital required, ongoing compliance for the business entity

### Option 3: Marriage-Based TRC

If you are married to a Vietnamese citizen, you can obtain a TRC through your marriage. Valid up to 3 years and renewable.

**Pros:** Very stable, long-term, full integration
**Cons:** Only applicable if you are married to a Vietnamese national

See our [Marriage Registration and TRC service](/services/marriage-registration).

### Option 4: The Proposed Golden Visa

In April 2025, Vietnam's Tourism Advisory Board proposed a "Golden Visa" specifically intended to attract long-term resident investors and retirees. As of April 2026, this remains a proposal: no legislation, no timeline, no application process.

Resolution 59/2026/QH16 (passed 21 November 2026, effective 1 January 2027) directs controlled visa pilots for remote workers and for medical, rehabilitation and long-stay wellness visitors. That is not a Golden Visa, and the pilot rules have not been published. See our [2027 visa changes update](/blog/vietnam-visa-changes-2027).

Monitor this development but do not plan around it yet.

### Option 5: Special Visa Exemption Card (SVEC)

Introduced August 2025 (Decree 221/2025/ND-CP):
- 5-year validity, multiple entry
- Up to 90 days per visit
- Reduces administrative burden compared to regular visa renewals
- Eligibility requirements still being operationalised

---

## The Cost of Retirement in Vietnam

Vietnam is one of the most affordable retirement destinations in Asia. What a comfortable retirement actually costs:

### Comfortable Individual Retirement Budget

| Item | Monthly Cost |
|---|---|
| 1BR or 2BR apartment (HCMC or Hanoi) | $700-1,200 |
| Food and dining (good mix) | $400-600 |
| Transport (Grab + occasional car) | $100-150 |
| Utilities | $80-120 |
| Healthcare insurance (international) | $150-300 |
| Entertainment, travel, social | $300-500 |
| Miscellaneous | $100-200 |
| **Total** | **$1,830-3,070/month** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

**A comfortable single-person retirement in Vietnam costs approximately $1,500-2,500/month**, significantly less than in Western countries, Thailand, or Singapore.

For couples, the cost does not double. Shared accommodation and many shared costs mean roughly $2,500-4,000/month for two.

---

## Healthcare: The Critical Variable

For retirees, healthcare is the most important planning consideration.

**The Vietnamese system:**
- Excellent private international hospitals in HCMC and Hanoi
- Limited options in Da Nang, Nha Trang, Hoi An
- No public healthcare access in practice for most foreigners
- Medical evacuation capability from major cities if needed

**Insurance for retirees:**
- Age significantly affects premium. Expect higher costs as you age.
- Pre-existing conditions are often excluded or carry waiting periods
- Get cover **before** you turn 60-65 if possible; much harder and more expensive to obtain later
- International plans: $3,000-8,000+/year for 60+ age group depending on health
- Some retirees self-insure for routine care and maintain evacuation cover only

**The practical approach most retirees use:**
- Keep comprehensive international insurance until mid-60s
- Maintain evacuation-only cover thereafter for catastrophic events
- Pay out of pocket for routine and dental care (genuinely cheap by Western standards)

See our full [Healthcare and Insurance Guide](/guides/healthcare).

---

## Pension and Tax Considerations

### Your Pension in Vietnam

Most overseas pension income is not Vietnam-sourced. If you spend fewer than 183 days per year in Vietnam, you are a non-resident and your foreign pension income is generally not taxable in Vietnam.

If you spend 183+ days, you become a Vietnamese tax resident and your worldwide income (including pension) is potentially taxable. **Check your home country's tax treaty with Vietnam**. Many treaties specifically allocate pension taxation rights to the country of source (where you paid in), not the country of residence.

### Home Country Tax Obligations

Retiring abroad does not automatically remove home country tax obligations:

- **UK:** If you become non-UK resident (test the Statutory Residence Test carefully), your overseas income is generally UK tax-free. State pension may still be taxable in UK.
- **USA:** Americans are taxed on worldwide income regardless of residency. Foreign Earned Income Exclusion does not apply to pension income. Check treaty provisions.
- **Australia:** Generally taxed on worldwide income until Australian residency is formally broken.

Tax planning before leaving is important. Speak with a tax specialist in your home country as well as someone familiar with Vietnam.

---

## Where Retirees Actually Live

While HCMC and Hanoi are the main expat hubs, many retirees deliberately choose smaller cities for lower costs, slower pace, and better quality of life:

### Hoi An

The most popular choice for lifestyle-focused retirees. Ancient town character, beaches nearby, small but established expat community, good restaurants and cafes.

**Pros:** Beautiful, calm, strong expat community
**Cons:** Very limited international healthcare, small airport (Danang airport 30 minutes away), floods in rainy season

### Da Lat

Vietnam's highland city. Cool year-round temperatures (15-25°C), beautiful scenery, slower pace.

**Pros:** Best weather in Vietnam (no oppressive heat), beautiful, very affordable
**Cons:** Isolated, minimal international services, very limited healthcare, small expat community

### Nha Trang

Coastal city with beach lifestyle. Popular with Russian and Korean retirees.

**Pros:** Beaches, lower cost than HCMC, good weather
**Cons:** Touristy, limited cultural depth, healthcare limited

### Phu Quoc Island

Island life in the south. Growing rapidly with Vingroup investment.

**Pros:** Beach lifestyle, special economic zone (some foreigners can purchase 99-year leaseholds)
**Cons:** Remote, limited healthcare, growing but still developing infrastructure

---

## The Social Picture

Vietnam has a warm and welcoming culture for older foreign residents. Key points for retired expats:

- **Language:** Learning basic Vietnamese is highly worthwhile. Many Vietnamese people of all ages appreciate the effort even if they speak some English.
- **Social networks:** Expat Facebook groups, InterNations, and local expat clubs exist in all major cities. Smaller cities have smaller but tighter-knit communities.
- **Dating and relationships:** Many single male retirees find Vietnam welcoming for forming new relationships. Vietnamese family culture is generally hospitable to foreign spouses and partners.
- **Activities:** Golf, yoga, cooking classes, language exchange, cycling. All are popular with retired expats. Vietnam's travel geography is extraordinary: easy day trips and weekend trips throughout the country.

---

## A Realistic Summary

Vietnam is a genuinely excellent retirement destination for the right person. The affordable cost of living, warm climate, excellent food, beautiful scenery, and friendly people make up for the bureaucratic complexity of long-term stay.

The lack of a retirement visa is a real inconvenience, not a dealbreaker. Most retirees either do the e-visa cycle (low effort, quarterly exits), go the investment TRC route (cost and complexity but stability), or marry Vietnamese partners.

The main genuine concerns are healthcare access as you age, the tax implications of 183+ days, and the challenge of building meaningful social connections in a country where you do not speak the language.`,
  },

  'working-in-vietnam': {
    slug: 'working-in-vietnam',
    title: 'Working in Vietnam as a Foreigner: Work Permits and Legal Requirements',
    metaTitle: 'Working in Vietnam: Legal Right to Work',
    subtitle: 'Who needs a work permit, who is exempt, how the employer-sponsored process works, and how tax affects your pay',
    excerpt: 'Working legally in Vietnam needs a work permit or an exemption. Who needs one, who is exempt, how the employer applies and which documents you need.',
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-12-03',
    readTime: '12 min read',
    category: 'Work & Business',
    ctaTitle: 'Already Have a Job Offer in Vietnam?',
    ctaBody: "We prepare and file work permits, exemption certificates and TRC applications for people who already have a job offer or qualify for an exemption. We don't offer job placement or recruitment.",
    ctaLink: '/services/work-permit',
    ctaLinkText: 'View Work Permit Service',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a Free Consultation',
    content: `> **About this guide:** This guide is about the legal right to work in Vietnam, not about finding a job. We don't offer job placement or recruitment. If you already have a job offer, we can help with the work permit, TRC and visa paperwork.

## The Legal Foundation

Working in Vietnam legally requires a **work permit (Giay Phep Lao Dong)**. This applies to almost all foreign nationals employed by a Vietnamese entity or operating a business in Vietnam.

The key things to understand:
- The **employer** applies for the work permit, not the employee
- Work permits are tied to a specific employer and position
- Once you have a work permit, you can apply for a TRC (Temporary Residence Card)
- Working without a permit exposes both you and your employer to fines and visa cancellation

> See our [Work Permit service](/services/work-permit) for the full process and documentation requirements.

---

## Who Needs a Work Permit (and Who Doesn't)

### Work Permit Required

- Employed by a Vietnamese company or foreign-invested enterprise operating in Vietnam
- Providing services under a commercial contract
- Running a business with a Vietnamese-registered entity

### Work Permit Exemptions

Certain categories are exempt from the standard work permit requirement. Most of them need an **Exemption Certificate** or a notice from your employer:

- Owners or capital-contributing members of an LLC who have contributed at least VND 3 billion (notice only)
- Chairs or members of the Board of Directors of a joint-stock company who have contributed at least VND 3 billion (notice only)
- Foreign nationals married to a Vietnamese citizen and living in Vietnam
- Short-term visitors on assignments of up to 90 cumulative days in a calendar year (if a Vietnamese employer hires and pays you, you need a work permit)
- Intra-company transfers in the 11 service sectors Vietnam committed to under its WTO schedule
- Certain foreign workers in the education sector, such as teachers in approved joint programmes and holders of a doctorate or professor title
- Other groups such as ODA project consultants, journalists accredited by the Ministry of Foreign Affairs, volunteers, and some students and trainees with an internship agreement or job offer in Vietnam

**Owners and board members file a notice, not a certificate.** Under Article 10, clause 4 of Decree 393/2026/ND-CP, your company tells the authority at least 3 working days before you start work. You do not apply for an exemption certificate.

**What changes on 5 December 2026:** Decree 393/2026/ND-CP replaces Decree 219/2025/ND-CP and lists 18 cases exempt from a work permit. It also covers holders of a special visa exemption card, strategic technology experts and their relatives, and people recruited under the national AI talent programme. Until that date, the current rules apply.

Exemption rules and paperwork change often, so confirm your case with a licensed professional before you start.

---

## Common Sponsorship Categories for Foreign Workers

Work permits are issued for a specific employer and position, so the sector you work in shapes the documents and qualifications your employer will need to show. The categories below are background on where foreign workers are commonly sponsored. They are not a list of vacancies.

### English Language Teaching

The largest category of expat employment in Vietnam.

**Requirements:**
- For language centres: a college degree (cao đẳng) or higher in any subject and a suitable teaching certificate, such as a TEFL, TESOL or CELTA (Circular 21/2018/TT-BGDĐT Article 18)
- Native-speaker teachers and other foreign teachers meet different standards under Circular 21 Article 18.5 and Article 18.6
- Criminal record certificate (apostilled), issued no more than 6 months before the work permit is filed (Decree 393/2026/ND-CP Article 19.4)
- International schools and universities may set higher requirements

**Typical sponsoring employers:** Language centres, international schools and universities. Private tutoring has no sponsoring employer behind it.

**Salary range:**
- Language centres: $1,500 to $2,500/month (with accommodation often included)
- International schools: $2,000 to $4,000/month + benefits
- Private tutoring: $20 to $50/hour depending on level and location

> For the full legal requirements, including rules for non-native speakers and UK citizens, see our [Teaching English in Vietnam guide](/guides/teaching-english-vietnam).

---

### Technology and IT

**Roles commonly held by expats:**
- Senior software engineers and architects
- Product managers (especially with global company experience)
- Startup founders
- Remote engineers working for foreign companies

**Salary range:**
- Senior developer at a Vietnamese company: $2,000 to $5,000/month
- Product/engineering manager: $3,000 to $7,000/month
- Remote workers for foreign companies: dependent on employer's pay scale

---

### Finance, Banking, and Professional Services

A smaller number of senior foreign professionals are sponsored in this sector, mostly by international banks, private equity and venture capital firms in HCMC, and the Big 4 accounting firms.

- Legal: Typically requires a Vietnam law degree or special government permission to practise Vietnamese law; most expat lawyers work in international law firms advising on cross-border matters

**Salary range:** Highly variable. Senior positions at international firms: $5,000 to $15,000+/month with packages.

---

### Hospitality and Tourism

Foreign workers in hospitality are mostly sponsored for management roles:

- Hotel and resort management, particularly at luxury properties
- Restaurant management and chefs
- Tour operations and travel management

**Salary range:** Varies widely. Hotel GM roles at 5-star properties: $5,000 to $15,000/month with accommodation. Restaurant roles: $1,500 to $3,000/month.

---

### Education (Beyond English Teaching)

International schools also sponsor foreign nationals in roles beyond classroom English teaching:

- Curriculum coordinators and vice principals
- PE, Music, Art, Science teachers
- School counsellors and psychologists
- IT and learning technology staff

**Salary range:** $2,500 to $5,000/month depending on role and school, often with housing allowance and relocation package.

---

## Starting Your Own Business

Many expats choose to operate their own business rather than seek employment. Vietnam allows 100% foreign-owned companies (typically as a Limited Liability Company).

Popular business types among expats:
- Consulting (management, IT, education, legal)
- Import/export (see [EFTA-Vietnam FTA guide](/guides/efta-vietnam-free-trade-agreement) for the latest European market access context)
- Restaurants and cafes
- Online businesses (e-commerce, content, software)
- Property management

> See our [Company Registration service](/services/company-setup) for the full setup process. Typical timeframe is 2-4 months.

---

## Salary and Compensation

### Tax and Net Pay Calculation

Vietnam's progressive PIT system means high salaries face significant tax. For a monthly gross of $4,000 (approximately 100 million VND):

- Gross: 100,000,000 VND
- Less: Personal deduction (post-reform 2026 amount)
- Less: Dependents (if applicable)
- Progressive tax: approximately 25-30% effective rate on income in this range

The result: a $4,000 gross salary in Vietnam is not the same as $4,000 in hand. Negotiate gross vs. net carefully with employers.

### Benefits to Negotiate

Standard expat packages in Vietnam typically include some combination of:
- Housing allowance ($500-1,500/month)
- Annual return flight home (1-2 per year)
- Health insurance for employee and family
- School fees contribution for children
- Relocation allowance
- Annual bonus (1-3 months salary)

Corporate package quality has declined over the years as Vietnam matures as a market, but senior roles at multinationals still carry strong packages.

---

## The Work Permit Process

### Key Documents Required

**For the employer:**
- Business registration certificate
- Proof the role requires a foreign expert

**For the employee:**
- Passport (valid 12+ months remaining)
- Degree certificate (apostilled and notarised)
- Professional experience documentation matching the expert categories in Decree 393/2026/ND-CP Article 4.3: a university degree or equivalent and at least 2 years' relevant experience (Article 4.3(a)), or at least 5 years' relevant experience (Article 4.3(e))
- Health certificate (from a recognised medical facility)
- Criminal record check (apostilled, typically from your home country)
- 2 recent passport photos
- CV in Vietnamese or with certified translation

### Processing Time

Under Decree 393/2026/ND-CP, in force from 5 December 2026, your employer files the application at least 10 working days and no more than 60 days before your expected start date (Article 23.1). The authority then has **10 working days** from a complete dossier to issue the permit. If it refuses, it must reply in writing within 3 working days (Article 23.3). An exemption certificate takes **5 working days** from a complete dossier (Article 10.3).

The official government fee for a work permit is VND 600,000 for an application filed in person or by post, and VND 0 for one filed online.

### Duration and Renewal

Work permits are issued for up to **2 years** and are renewable. Your employer files the renewal at least 10 working days and no more than 90 days before the permit expires (Article 29.1). Renewal requires updated documentation, and the authority has **5 working days** from a complete dossier to renew the permit (Article 29.3).

---

## Common Challenges

1. **Document apostille requirements**: Many expats underestimate the time needed to get documents properly apostilled in their home country. Allow 4-8 weeks for this.
2. **Experience documentation**: Vietnam requires proof of professional experience. Employment contracts, reference letters, and payslips from previous employers all help.
3. **Job change complications**: Work permits are tied to a specific employer. Changing jobs requires cancelling the old permit and applying for a new one.
4. **Freelancing**: There is no work permit category for freelancers. Operating as a sole trader working for Vietnamese clients requires a registered business.`,
  },

  'first-week': {
    slug: 'first-week',
    title: 'Your First Week in Vietnam: The Practical Expat Setup Guide',
    metaTitle: 'Your First Week in Vietnam',
    subtitle: 'SIM cards, police registration, bank accounts, transport, and everything else to sort in your first 7 days',
    excerpt: "The first week in Vietnam sets the tone for your whole experience. This step-by-step guide covers everything you need to do in order, so nothing slips through the cracks.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-24',
    readTime: '9 min read',
    category: 'Daily Life',
    ctaTitle: 'Just Arrived in Vietnam?',
    ctaBody: "Getting your visa, TRC, or work permit sorted should be your first formal step. Our team is based in HCMC and can usually meet within 48 hours.",
    ctaLink: '/contact',
    ctaLinkText: 'Book a Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `## Before You Land

A few things to have sorted before you get off the plane:

- **Visa confirmed and printed**: have a printed copy of your e-visa approval or embassy visa. Immigration officers may ask for it.
- **VPN installed and tested**: some apps and websites are restricted in Vietnam. ExpressVPN and NordVPN both work well. Install before you arrive or you may not be able to download the VPN app from within Vietnam.
- **Accommodation booked** for at least your first 2 weeks. Do not commit to a long-term lease until you have experienced the city.
- **Travel insurance active**: if you do not yet have long-term health insurance, at minimum have travel insurance for the journey.
- **Offline Google Maps downloaded**: download your city's map for offline use before arriving.

---

## Day 1: The Airport

### Getting into the City

**Ho Chi Minh City (Tan Son Nhat Airport, SGN):**
- Grab app: Easiest, cheapest, transparent pricing. Get a SIM card in arrivals first (see below), then order a Grab from the designated ride-hailing zone outside.
- Metered taxi: Use Vinasun or Mai Linh (reliable meters). Avoid unlicensed taxis near the arrivals exit.
- Distance to District 1: 7-10km, approximately 30-45 minutes. Grab cost: 100,000-180,000 VND ($4-7).

**Hanoi (Noi Bai Airport, HAN):**
- Grab: Book from the app. Designated pickup area outside Terminal 2.
- Airport bus (86): 45,000 VND to the Old Quarter. Slow but cheap.
- Distance to Old Quarter: 35km, 40-60 minutes. Grab cost: 200,000-300,000 VND ($8-12).

### Get a SIM Card at the Airport

Do this before you leave the arrivals hall. All three major carriers (Viettel, Vinaphone, Mobifone) have counters in arrivals.

- **Viettel:** Best coverage nationwide and internationally. Recommended.
- **Cost:** Approximately 200,000 VND ($8) for a SIM with a data bundle
- **Monthly top-up for unlimited 4G:** 150,000-200,000 VND ($6-8)
- What you need: Passport

Having mobile data immediately means Grab works, Google Maps works, and you can contact your accommodation if needed.

{{holafly:airport}}

---

## Day 1-3: Accommodation and Orientation

### Your Temporary Base

Stay somewhere flexible for the first 2 weeks: a reputable hotel, a serviced apartment or an Airbnb. Use this time to explore different neighbourhoods before committing to a long-term lease.

If you choose an Airbnb in an apartment building, know its legal status. Apartment short stays are restricted until 1 July 2027, except registered tourist apartments in Ho Chi Minh City. Our post on [apartment Airbnb rules](/blog/vietnam-airbnb-apartment-rental-law-2027) explains the detail. Wherever you stay, your host must declare your temporary residence to the police. See below.

Check our [Renting in Vietnam guide](/guides/renting) for neighbourhood breakdowns.

### Police Registration (Temporary Residence Declaration)

Every foreigner staying in Vietnam must have their temporary residence (tạm trú) declared to the police. The accommodation provider or host makes the declaration, not you.

- **Electronic declaration:** must be made **immediately on your arrival**, under Circular 87/2026/TT-BCA of the Ministry of Public Security. This also covers stays booked through digital accommodation platforms.
- **Paper declaration:** must be made to the ward or commune police **within 12 hours** of your arrival, or 24 hours in remote areas, under Article 33 of Law 47/2014/QH13 on the entry, exit, transit and residence of foreigners.
- **Hotels** handle the declaration as part of check-in.
- **Landlords and Airbnb hosts** have the same duty. If you are staying in a private apartment, ask your host to confirm it has been done.

The declaration matters beyond your first week. It becomes particularly relevant when applying for work permits or TRCs.

---

## Day 2-5: Essential Apps and Accounts

### Must-Have Apps

Download and set up these in your first few days:

| App | What It Does |
|---|---|
| **Grab** | Rides, food delivery, GrabCar, GrabBike, GrabFood |
| **Zalo** | Vietnam's WhatsApp. Essential for communicating with landlords, staff, local contacts |
| **Google Translate** | Camera translate mode is invaluable for menus, signs, documents |
| **Google Maps** | Download your city offline |
| **VinID / MoMo** | Mobile payments (useful once you have a local phone number) |
| **Wise** | International money management (see below) |

### Set Up Your Money Situation

If you do not have a Vietnamese bank account yet (or cannot get one on a tourist visa):

1. **Activate Wise** with your home currency account (this handles transfers well)
2. **Bring a low-fee international debit card**: Charles Schwab (USA), Starling or Monzo (UK), Revolut (EU)
3. **Withdraw VND from ATMs**: BIDV and Agribank have lower foreign card fees
4. **Change a small amount of USD cash** at a reputable exchange counter for initial petty cash

See our [Banking for Foreigners guide](/guides/banking) for full details.

---

## Day 3-7: Healthcare and Safety Baseline

### Register with a Doctor

Do not wait until you are sick to find a doctor. In your first week:

1. Identify your nearest international clinic or GP
2. Register as a patient (many allow online registration)
3. Ensure your health insurance details are saved on your phone

In HCMC: Family Medical Practice has multiple locations and a good reputation for expat GP care. FV Hospital is the best emergency option.

In Hanoi: Family Medical Practice Hanoi, SOS International Clinic.

### Insurance Check

If you arrived without long-term health insurance, this is urgent. Do not leave this until week 3. Even a basic regional plan takes a few days to activate.

See our [Healthcare and Insurance guide](/guides/healthcare).

### Food and Water Safety

- **Do not drink tap water** in Vietnam. Bottled water or filtered water only.
- **Street food is generally safe** and often delicious: high turnover means fresh ingredients. Busy stalls are safer than quiet ones.
- **Ice:** In tourist areas and modern restaurants, ice is made from filtered water and is safe. In very local settings, exercise more caution.
- **Shellfish and raw vegetables** at roadside stalls are the most common cause of stomach issues for new arrivals. Ease in rather than going all-in on day 1.

---

## Week 1: Transport

### Getting Around

**Grab:** Your primary transport option for the first few weeks. Transparent pricing, no haggling, GPS tracked.

**Walking:** More viable than it looks on the surface. Crossing streets requires confidence. Walk assertively at a steady pace. Traffic flows around you. Do not wait for a gap that never comes.

**Motorbike:** If you plan to ride, get your driver's license sorted early. See our [Driver's License Conversion service](/services/drivers-license). Do not ride illegally: police checkpoints specifically target foreigners riding without correct documentation.

### The Traffic Reality

Vietnam's traffic is intense, particularly in HCMC. This is the number one culture shock for most new arrivals. Tips:

- Download Grab before you need it (it works immediately with a foreign card)
- Crossing the road on foot: move slowly and predictably. Traffic will flow around you.
- Helmet is legally required and non-negotiable on motorbikes
- Peak hours (7-9am, 5-7pm) are genuinely chaotic: plan around them for the first week

---

## Week 1 Checklist Summary

- [ ] Get a local SIM card at the airport (Viettel)
- [ ] Download and activate Grab
- [ ] Download Zalo and add any local contacts
- [ ] Download Google Maps offline for your city
- [ ] Set up a VPN
- [ ] Confirm your police registration has been made (your hotel, apartment landlord or Airbnb host does this)
- [ ] Set up Wise or confirm your international card works at Vietnamese ATMs
- [ ] Identify and register with a GP clinic
- [ ] Confirm health insurance is active
- [ ] Identify your nearest international hospital and save their number
- [ ] Start exploring neighbourhoods to find where you want to rent long-term
- [ ] Start your 183-day count from arrival date

---

## After Week 1: What's Next

The first week is about practical setup. Week 2-4 shifts to:

- Finding a long-term apartment (see our [Renting Guide](/guides/renting))
- Starting your visa or work permit process (if employed or planning business)
- Opening a bank account (if eligible)
- Building social connections: join expat groups, attend meetups
- Getting more serious about Vietnamese language (even 30 minutes a day makes a difference)`,
  },

  'buying-property': {
    slug: 'buying-property',
    title: 'Buying Property in Vietnam as a Foreigner 2027: The Complete Guide',
    metaTitle: 'Buying Property in Vietnam 2027',
    subtitle: "50-year leaseholds, 30% quotas, Pink Books, and what the 2024 laws and the 2027 amendment mean for foreign buyers",
    excerpt: "Foreigners can legally buy property in Vietnam, but the rules are specific and the pitfalls are real. This guide covers the legal framework, the buying process, costs, and what has changed under the 2024 laws.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-11-24',
    readTime: '12 min read',
    category: 'Housing & Real Estate',
    ctaTitle: 'Buying Property in Vietnam?',
    ctaBody: "Our property registration service handles the foreign ownership registration process from start to finish, ensuring your title is properly secured.",
    ctaLink: '/services/property-registration',
    ctaLinkText: 'View Property Registration Service',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a Consultation',
    faqs: [
      { q: 'What is the difference between a Red Book and Pink Book in Vietnam?', a: 'Both are official Vietnamese property ownership certificates. The Red Book (So Do) was the older format used primarily for land use rights certificates, issued mainly before 2009. The Pink Book (So Hong, officially called the Certificate of Land Use Rights, House Ownership and Assets Attached to Land) is the unified document introduced in 2009 that covers both land use rights and house/structure ownership on a single certificate. For foreign buyers purchasing apartments, you will receive a Pink Book. Red Books are rarely issued for new transactions today. Most legacy Red Books are gradually being converted to Pink Books.' },
      { q: 'What documents are required for property registration in Vietnam?', a: 'For foreign buyers, the key documents for property registration are: (1) your passport and valid Vietnamese visa or TRC, (2) the signed Sale and Purchase Agreement (SPA) with the developer or seller, (3) proof of payment or payment receipts, (4) the developer\'s project approval documents and foreign ownership quota confirmation, (5) a completed registration application form. Your agent or legal representative will compile these and submit to the local Land Registration Office (Van phong dang ky dat dai). We handle the full process.' },
      { q: 'What is the Vietnam property registration process for foreigners?', a: 'The property registration process for foreigners has 5 main steps: (1) complete the Sale and Purchase Agreement and make full payment; (2) developer submits application to the Land Registration Office on your behalf; (3) authorities review and verify the application including foreign ownership quota; (4) the Pink Book (ownership certificate) is issued, typically 45-90 days after application; (5) you receive the original Pink Book confirming your ownership. We assist with due diligence and the full registration process.' },
      { q: 'What are Vietnam property registration fees for foreigners?', a: 'Key fees for foreign property registration include: registration fee (0.5% of property value), notarisation fee (0.1-0.3% of value, capped), personal income tax on any capital gain if buying from an individual (2% of sale price paid by seller), VAT on new developer sales (10%), and land use fees if applicable. Total costs including agent fees and legal fees typically run 3-7% of the purchase price on top of the agreed price.' },
      { q: 'How long does property registration take in Vietnam for foreigners?', a: 'The timeline from completed payment to receiving your Pink Book is typically 45-90 days. This includes the Land Registration Office review (30-60 days) plus preparation time. For off-plan purchases, the Pink Book is issued only after construction completes and the building receives its certificate of completion. This can be years after signing.' },
    ],
    content: `## Can Foreigners Own Property in Vietnam?

**Yes, but not in the Western sense of full freehold ownership.**

Vietnam's constitution defines all land as collectively owned by the Vietnamese people and administered by the state. No one (Vietnamese or foreign) can own land outright. What everyone in Vietnam actually holds is a **land use right** documented in a certificate commonly called the "Pink Book" (Sổ Hồng).

Foreigners can legally hold residential properties (apartments and houses) on a **50-year leasehold**, renewable for a further 50 years.

**Changes from 1 July 2027:** The amended Housing Law, passed by the National Assembly on 21 November 2026, takes effect on 1 July 2027. Press reports of the passed law say that from that date foreigners will be limited to apartments, and that a foreign owner's certificate will not be attached to land use rights. The gazetted text has not yet been published, so neither point is confirmed, and the transition rules for foreigners who already own houses are not yet known. The current rules in this guide apply until 1 July 2027.

---

## The Current Legal Framework

Two laws govern foreign property ownership. Both took effect on 1 August 2024, after Law 43/2024/QH15 brought forward the start date of the Housing Law 2023, the Land Law 2024 and the Real Estate Business Law 2023:

- **Housing Law 2023** (Law No. 27/2023/QH15): Governs residential housing rights for foreign individuals and organisations
- **Land Law 2024** (Law No. 31/2024/QH15): Governs land use rights, lease terms, and overseas Vietnamese rights

These laws clarified and in some cases expanded foreign ownership rights compared to the previous framework.

**The amended Housing Law:** On 21 November 2026 the National Assembly passed an amended Housing Law. It takes effect on 1 July 2027. Until then, the Housing Law 2023 applies as described in this guide. The gazetted text of the amendment has not yet been published.

---

## What Foreigners Can and Cannot Buy

### What You CAN Purchase

- Apartments (condominiums) in **approved commercial residential developments**
- Individual houses (landed property) in **approved housing development projects**. From 1 July 2027, the amended Housing Law is reported to limit foreigners to apartments. This is not yet confirmed in the gazetted text.

### What You CANNOT Purchase

- Agricultural land
- Land designated for defence or security purposes
- Properties in areas designated as restricted to foreigners (near military installations, etc.)
- Properties in "pure" residential areas that are not part of commercial developments

---

## The Foreign Ownership Quota

**The 30% Rule:** Foreign nationals collectively cannot own more than 30% of the total units in any single apartment building (or 30% of any single section within a multi-block building).

**For landed property:** Foreign nationals cannot collectively own more than 250 houses per administrative unit (ward/commune with a population of 10,000 or more). This is the current rule. The amended Housing Law is reported to limit foreigners to apartments from 1 July 2027, which is not yet confirmed in the gazetted text, and transition rules for existing owners are not yet known.

**Practical implication:** In popular expat developments, the foreign quota fills quickly. Always check the current foreign quota availability before signing any purchase agreement.

---

## The Lease Term: 50 Years

From the date the Pink Book is issued:
- **Initial term:** 50 years
- **Renewal:** Single extension possible, up to another 50 years
- **How to renew:** Apply to the provincial People's Committee at least 3 months before expiry
- **Renewal is not automatic**: conditions must still be met at renewal time

When you sell the property within the lease term, the remaining years transfer to the buyer.

---

## Eligibility to Purchase

Foreign nationals can purchase Vietnamese residential property if they:

1. Have a valid visa to enter Vietnam (does not need to be a long-term visa)
2. Are not subject to any restrictions under Vietnamese immigration law
3. Are purchasing in an eligible development

**Note:** You do **not** need a TRC or work permit to buy property as a foreigner. This is a common misconception. Even a tourist visa is technically sufficient.

---

## The Buying Process

### Step 1: Find an Eligible Property

Not all developments are eligible for foreign purchase. Confirm:
- The development is a commercial residential project (not pure residential allocation)
- The foreign quota is not yet exhausted
- The developer or management company can provide documentation confirming foreign eligibility

Work with a reputable property agent who knows which buildings have available foreign quota.

### Step 2: Letter of Intent and Deposit

Once you identify a property:
- Sign a Letter of Intent (LOI) or Deposit Agreement
- Pay an initial deposit (typically 5-10% of purchase price)
- The deposit agreement should confirm: price, timeline, conditions, refund terms

### Step 3: Purchase Agreement (Hop Dong Mua Ban)

The formal sale and purchase agreement (SPA) is typically notarised. Key contents:
- Full property description and legal status
- Total purchase price and payment schedule
- Handover date and conditions
- Penalties for default by either party
- Representations about foreign quota availability

**Important:** Have the Vietnamese-language agreement reviewed by a Vietnamese lawyer before signing. The Vietnamese text governs.

### Step 4: Due Diligence

Before final payment, verify:
- Title search confirming clean title (no mortgages, disputes, or encumbrances)
- Foreign quota confirmation (management company certificate)
- Planning status of the building and surrounding area
- Developer's financial status (particularly important for off-plan purchases)

### Step 5: Final Payment and Transfer

Pay the remaining purchase price according to the agreed schedule. For resale properties, this is typically a single payment. For new developments, staged payments linked to construction milestones are common.

### Step 6: Pink Book Registration

After final payment, apply for the Pink Book (Sổ Hồng), the land use rights certificate in your name.

This is the critical step. Without a properly registered Pink Book, your ownership is not fully secured. Our [Property Registration service](/services/property-registration) handles this process completely.

---

## Costs of Buying Property

| Cost Item | Rate |
|---|---|
| VAT (new developments only) | 10% of value |
| Registration fee | 0.5% of declared value |
| Notarisation fee | Approximately 0.1-0.3% of value |
| Real estate agent commission | 1-3% (typically paid by seller) |
| Legal due diligence | $500-2,000 depending on complexity |
| Property registration service | Varies |

For a $200,000 apartment purchase (new development):
- VAT: $20,000
- Registration: $1,000
- Notarisation: ~$300
- Total transaction costs: approximately $22,000-25,000

For resale (no VAT), costs are significantly lower.

---

## Off-Plan vs. Resale

### Off-Plan (New Development)

**Pros:** Lower entry price, newer building, can choose finishes
**Cons:** Developer risk, completion delays common in Vietnam, VAT applies, may wait 1-3 years for keys

**Key risk:** Vietnamese property development has a history of delayed and stalled projects. Do thorough developer due diligence. Check completion rates for their previous projects.

### Resale

**Pros:** What you see is what you get, no VAT, faster transaction
**Cons:** Higher entry price, Pink Book must be clean, older stock

---

## Short-Term Rental Considerations

If you are buying an apartment to rent out on short stays (Airbnb and similar):

**Until 1 July 2027:** The Housing Law 2023 bans using an apartment for non-residential purposes. Under Decree 339/2026/ND-CP, in force since 26 August 2026, the fine is VND 100 to 130 million for individuals and VND 200 to 260 million for organisations, and the owner is required to use the apartment for living again.

**Ho Chi Minh City:** Decision 19/2026/QD-UBND, issued on 11 April 2026 and in force since 25 April 2026, replaced Decision 26/2025. It allows tourist apartment rental if the apartment is registered as a tourist accommodation establishment and the operator meets its tax, residence declaration and fire safety duties.

**Nationally from 1 July 2027:** The amended Housing Law allows apartments to be rented for accommodation, subject to security and order conditions under the apartment management regulation. The detailed eligibility criteria are not yet set out in a published decree.

Before you buy for short-stay income, check the building's management regulation and the approved design and function of the building, and ask building management whether short stays are allowed.

**Renting for living:** Renting an apartment out for people to live in is allowed, for any term. Foreign owners must give written notice to the housing authority before leasing and pay tax on the rental income (Housing Law 2023, Article 21). Which authority now receives that notice is not yet confirmed, because the district level of government was abolished in the 2025 reform.

**Tax on rental income:** The VAT and personal income tax threshold for household and individual business revenue is VND 1 billion a year. Up to that amount, no VAT or personal income tax is due. Above it, e-invoices are required. Check how this applies to your rental income before you buy, or talk to our [tax filing](/services/tax-filing) team.

For the full picture, see our post on [Vietnam's 2027 apartment rental law](/blog/vietnam-airbnb-apartment-rental-law-2027).

---

## Overseas Vietnamese (Viet Kieu)

Overseas Vietnamese nationals have significantly broader property rights than foreign nationals, including:
- No quota restriction
- Longer lease terms
- Greater range of property types eligible

If you have Vietnamese citizenship or are of Vietnamese origin, seek specific advice on your status and rights.

---

## Common Mistakes Foreign Buyers Make

1. **Not verifying foreign quota** before signing: quota may be exhausted in desirable buildings
2. **Relying on agent assurances without independent verification**: agent incentives may not align with yours
3. **Not getting the Pink Book registered**: some buyers pay in full but never complete registration
4. **Buying off-plan from small developers**: higher risk of project delays or collapse
5. **Not understanding the 50-year term implications** for resale value over time`,
  },

  'moving-with-family': {
    slug: 'moving-with-family',
    title: 'Moving to Vietnam with Family: The Complete Guide for 2027',
    metaTitle: 'Moving to Vietnam with Family',
    subtitle: "Schools, childcare, bringing pets, family health insurance, and making it work with children",
    excerpt: "Moving internationally with a family adds layers of complexity to every decision. This guide addresses the specific questions families ask: schools, pets, childcare, family health cover, and child-friendly neighborhoods.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-04-01',
    readTime: '10 min read',
    category: 'Family & Education',
    ctaTitle: 'Planning a Family Relocation to Vietnam?',
    ctaBody: "Family relocations have more moving parts: visa types for each family member, school applications, health insurance for all. Our consultants handle the full picture.",
    ctaLink: '/contact',
    ctaLinkText: 'Book a Family Consultation',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Explore Long-Term Visa Options',
    content: `## Planning Timeline for Families

Moving internationally with children requires longer lead time than a solo move. Start planning at least **6-12 months** before your target move date.

**12 months out:**
- Research and shortlist international schools
- Submit school applications (most top schools have waiting lists)
- Research family health insurance options

**6 months out:**
- Confirm school placement
- Begin visa applications
- Sort family health insurance
- Research neighborhoods near chosen school

**3 months out:**
- Arrange accommodation (short-term at first)
- Begin pet import process if bringing animals
- Sort international moving logistics

**1 month out:**
- Confirm all visas
- Set up Wise or international banking
- Download offline maps, Grab, Zalo

{{holafly:family}}

---

## Visas for the Whole Family

Each family member needs their own visa. Children are not automatically covered by a parent's visa.

**Children's visas:**
- Children can obtain the same e-visa as adults
- If one parent has a TRC, children may be able to get dependent status (check current rules)
- For school enrollment, a valid visa is required

**Spouse visas:**
- If one partner has a work permit and TRC, the spouse can often obtain a dependent visa
- Independent TRC routes (investment, marriage to Vietnamese) provide more stability

For a family requiring long-term status, the investment TRC route often makes most sense: one application that covers the primary applicant and then supports family members.

See our [TRC service](/services/trc-application) for full details.

---

## Choosing Schools

This decision typically drives all other family logistics: neighborhood, accommodation, transport.

Key considerations:
- Which curriculum matches your child's current education and future university plans
- Waiting list timelines for your preferred entry year
- Geographic location relative to where you want to live
- School bus availability if the school is not walkable

See our comprehensive [International Schools Guide](/guides/international-schools) for full details on top schools in HCMC, Hanoi, and Da Nang, with fee ranges.

---

## Childcare and Nurseries (Under 3)

For children not yet in primary school:

**International nurseries:**
- Cost: $500-2,000/month
- Popular brands: Maple Bear Canadian Preschool, Little Dreamers, ABC Montessori
- Quality is generally good at established centres

**Nanny / Domestic Helper:**
- Very common among expat families in Vietnam
- A live-out nanny runs $300-600/month in HCMC
- Live-in arrangements are less common but available at similar rates
- Finding recommendations: expat Facebook groups, school noticeboards
- Tax and legal implications of employing domestic staff (get advice)

**Local Vietnamese preschools:**
- Very affordable ($150-400/month)
- Vietnamese-medium instruction
- Good option for families committing long-term who want Vietnamese language immersion from a young age

---

## Child-Friendly Neighborhoods

### Ho Chi Minh City

**Thao Dien (District 2):** The primary choice for expat families. Concentration of international schools, expat cafes, parks, playgrounds. Walking community feel. Best access to ISHCMC, BIS HCMC, ACST. Slightly premium rent but widely considered worth it for family quality of life.

**District 7 / Phu My Hung:** Clean, planned, good infrastructure, slightly less vibrant but more spacious. Access to SSIS and other schools. Popular with Korean and Japanese families.

### Hanoi

**Tay Ho (West Lake):** The family expat hub. Schools nearby, parks, lake walks, international supermarkets.

---

## Family Health Insurance

Health insurance for a family in Vietnam costs more than individual cover, but Vietnam's competitive medical costs mean overall healthcare spending is still far below Western norms.

**Approximate family plan costs:**
- Regional plan (2 adults + 1 child): $2,000-5,000/year
- International plan (2 adults + 1 child): $5,000-10,000/year

**Key considerations for families:**
- **Maternity cover:** If you are planning to have children in Vietnam, you need a maternity rider with at least 10 months of waiting period before conception. Buy before you start trying.
- **Paediatric care:** Confirm which hospitals your plan covers for children. FV Hospital and Hanh Phuc International (maternity/paediatrics focused) in HCMC are top-rated.
- **Dental:** Often available as a family add-on. Worth having for children.

See our [Healthcare and Insurance Guide](/guides/healthcare).

---

## Bringing Pets to Vietnam

Vietnam allows pets to be imported but the process requires advance planning.

### Documents Required

- Valid rabies vaccination certificate (no older than 12 months, no newer than 30 days before travel)
- Microchip (ISO 11784/11785 standard)
- Health certificate issued by a licensed vet within 10 days of travel
- Import permit from Vietnam's Department of Animal Health (DAH). Apply at least 2-3 months in advance
- Airline approval (pet transport policies vary by airline)

### Process

1. Obtain import permit from Vietnam's DAH (online application)
2. Vaccinate and microchip your pet if not already done
3. Get vet health certificate close to travel date
4. Arrange airline cargo or cabin transport (dogs: cargo only above a certain size; cats can often travel in cabin)
5. Quarantine: Vietnam does not require quarantine for pets from most countries, provided documentation is complete

### Costs

Import permit: Free to apply.
Vet certificates and inspections: $100-300.
Airline transport: $100-500+ depending on size and route.
Possible inspection fee on arrival.

### Once in Vietnam

Veterinary care in HCMC and Hanoi is good and affordable. Recommended clinics in HCMC: Saigon Pet Clinic, Pet Klinik. In Hanoi: Hanoi Small Animal Hospital.

---

## Adjusting Children to Vietnam

### Language

Children adapt to new languages far more quickly than adults. Most expat children in international schools pick up conversational Vietnamese within 1-2 years through social immersion outside of school, even if their formal instruction is in English.

Enrolling children in Vietnamese language classes from an early age is worthwhile for those staying more than 2 years.

### Cultural Adjustment

Vietnam is a very family-oriented culture. Children are generally welcomed warmly everywhere: in restaurants, markets, and public spaces. This makes family life genuinely easy in ways that can surprise new arrivals.

The main adjustments for children:
- Traffic noise and intensity (particularly in HCMC)
- Heat and humidity (allow time to acclimatise)
- Different food: Vietnamese food is generally not spicy and many children adapt quickly
- Air quality in Hanoi (invest in air purifiers for the home)

### Schools and Social Integration

International schools have well-developed processes for welcoming new students. Most have a "buddy system" for new arrivals. The expat community turns over regularly, so schools are experienced at integrating new children quickly.

The biggest social challenge is often for secondary-age children who leave established friend groups at home. Encourage early involvement in after-school sports and activities, which is where most lasting friendships form.`,
  },

  'ho-chi-minh-city': {
    slug: 'ho-chi-minh-city',
    title: "Ho Chi Minh City (Saigon) Expat Guide 2027",
    metaTitle: 'Ho Chi Minh City Expat Guide 2027',
    subtitle: "Vietnam's commercial capital: neighborhoods, costs, transport, schools, healthcare, and expat community",
    excerpt: "HCMC is where most expats land and where the majority stay. This guide covers everything about living in Vietnam's most dynamic city, from the best neighborhoods to the real cost of life here.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2027-01-01',
    readTime: '14 min read',
    category: 'City Guides',
    ctaTitle: 'Planning to Move to Ho Chi Minh City?',
    ctaBody: 'We are based in HCMC and handle visa, residency, and business setup for expats across the city. Most consultations happen within 48 hours.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## Why Expats Choose HCMC

Ho Chi Minh City (still widely called Saigon) is Vietnam's commercial, financial, and cultural engine. With a population of over 9 million in the city proper and 13 million in the greater metro area, it is the place where most of Vietnam's international business happens.

For expats, HCMC offers the most complete package in Vietnam: the widest range of international schools, the best private hospitals, the most diverse food and entertainment scene, the strongest job market, and the most direct international flight connections.

The trade-offs are real: traffic, heat, noise, and cost of living higher than the rest of Vietnam. But most expats who spend time in both HCMC and Hanoi ultimately settle in Saigon.

---

## The City Structure

HCMC is enormous and its administrative structure is complex. Key areas for expats:

**Central areas (old Districts 1, 3, 4):** The traditional city centre. Highest density, most conveniences, most traffic.

**East (old District 2, now Thu Duc City, including Thao Dien, An Phu, Binh An):** The primary expat residential area. Green, lower density, best schools nearby.

**South (District 7, Phu My Hung):** Planned satellite zone. Clean, modern, popular with Korean and Japanese expats.

**North (Binh Thanh, Phu Nhuan):** Mixed areas with good value and improving infrastructure.

---

## Neighborhoods in Detail

### District 1 (Ben Nghe, Ben Thanh, Pham Ngu Lao)

The beating heart of the old city. Landmark 81 (the tallest building), the Opera House, Nguyen Hue walking street, Ben Thanh Market.

**For expats:** Best for short-term stays. Walkable, convenient, lots of restaurants and cafes. Noisy, touristy, not ideal for families. Premium rent for the convenience.

**Rent:** 1BR: $500-900/month. High-rise 1BR: $800-1,500/month.

### Thao Dien (Thu Duc City, formerly District 2)

The primary expat family neighbourhood. Low-rise streets, villas and modern apartments mixed, good cafe scene, walkable to international schools, riverside parks.

**For expats:** The gold standard for family life. Strong community: you will meet other expats easily. Access to ISHCMC, BIS HCMC, ACST within walking or short taxi distance.

**Rent:** 1BR: $600-1,000/month. 2BR: $900-1,500/month. 3BR villa: $1,800-4,000/month.

**Notable spots:** The Deck (riverside bar), Thao Dien village market, dozens of expat cafes.

### An Khanh / Binh An (Thu Duc City)

Adjacent to Thao Dien. Newer, slightly more local feel, slightly cheaper. Good for couples or young professionals who want proximity to the expat scene without premium Thao Dien prices.

### Binh Thanh

Directly connected to District 1 via the Saigon Bridge. More local atmosphere, growing creative scene. Popular with younger expats, digital nomads, and those who want urban energy without D1 prices.

**Rent:** 1BR: $350-600/month.

### District 7 / Phu My Hung

Developed by Taiwanese investors as a planned international-standard zone. Extremely clean streets, wide roads, good supermarkets (Crescent Mall, SC VivoCity), lower traffic density.

Very popular with Korean and Japanese expats. SSIS international school is here.

**Rent:** 1BR: $500-900/month. 2BR: $800-1,400/month.

---

## Cost of Living Summary

| Item | Monthly Cost |
|---|---|
| 1BR apartment (Thao Dien, good standard) | $800-1,200 |
| Food (mixed local/Western diet) | $300-500 |
| Transport (Grab + motorbike) | $80-150 |
| Utilities (with AC) | $80-130 |
| Healthcare insurance (individual, regional) | $80-150 |
| Gym + social activities | $150-300 |
| **Comfortable single expat total** | **~$1,600-2,500/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

For a full breakdown across lifestyle levels, see our [Cost of Living Guide](/guides/cost-of-living).

## Getting Connected

{{holafly:city}}

---

## Transport

### Getting Around

HCMC has no metro system operational for most of the city (Metro Line 1 from Ben Thanh to Suoi Tien opened in December 2024, limited coverage so far).

**Grab:** Dominant and excellent. GrabCar, GrabBike, GrabFood all widely used. Essential app.

**Motorbike:** Most expats in HCMC eventually get a motorbike for daily convenience. Traffic moves faster on two wheels. Legal riding requires the correct license. See our [Driver's License service](/services/drivers-license).

**Taxi:** Vinasun and Mai Linh metered taxis are reliable. Avoid unlicensed taxis, particularly around tourist areas.

**Traffic reality:** HCMC traffic is genuinely intense. Peak hours (7-9am, 5-7:30pm) can make a 5km journey take 45 minutes by car. Motorbike riders navigate faster. Most expats adapt after 1-2 months.

---

## Healthcare

HCMC has the best private international healthcare in Vietnam. No other city comes close.

**Best hospitals:**
- FV Hospital (District 7): Most comprehensive. International standards. Excellent emergency department.
- Victoria Healthcare (multiple clinics): Strong GP and specialist access.
- Family Medical Practice (multiple locations): Reliable expat GP network, good for routine care.
- Raffles Medical (District 1): Singapore-standard outpatient clinic.

See our full [Healthcare and Insurance Guide](/guides/healthcare).

---

## International Schools

HCMC has Vietnam's widest and deepest selection of international schools across all major curricula.

Top schools: ISHCMC (IB), BIS HCMC (British), SSIS (American), Canadian International School, ACST (Australian).

Fees range from $15,000-35,000+/year. Apply 6-12 months in advance for the best schools.

See our [International Schools Guide](/guides/international-schools) for full details.

---

## Food and Dining

HCMC's food scene is extraordinary: arguably the best street food city in Southeast Asia, plus a world-class restaurant scene.

**Vietnamese food to know:**
- Pho: Beef noodle soup. Breakfast staple.
- Banh mi: Vietnamese baguette sandwiches. Under $1.50 each and genuinely world-class.
- Com tam: Broken rice with pork chop, egg, and pickled vegetables. The city's comfort food.
- Banh xeo: Sizzling crepe with shrimp and pork.
- Bun bo Hue: Spicier beef noodle soup from Central Vietnam.

**Western food:** HCMC has excellent French, Italian, Japanese, Korean, Indian, and international restaurants. Thao Dien and District 1 are the epicentres.

**Coffee culture:** Vietnam has some of the world's best coffee. Egg coffee, ca phe sua da (iced milk coffee), cà phê cốt dừa (coconut coffee). Budget $1-3 per cup at local cafes; $3-5 at Western-style coffee shops.

---

## Expat Community and Social Life

HCMC has one of Asia's most active and welcoming expat communities.

**Online:** "Expats in Ho Chi Minh City" Facebook group is the primary hub. Buy/sell/rent, recommendations, events, questions all active daily.

**Professional:** InterNations HCMC holds regular events. AmCham (American Chamber of Commerce), BritCham, and EuroCham all host networking events.

**Sport:** Hash House Harriers (running/drinking club), expat football leagues, tennis clubs, CrossFit gyms, yoga studios. Sport is how most long-term expats build their friend circle.

**Nightlife:** HCMC has a genuine nightlife scene. Bui Vien street (backpacker area, not recommended for long-term expats), Lam Son Square in District 1, Thao Dien village bars for the more settled crowd.

---

## Pros and Cons of HCMC

### Pros
- Most complete expat infrastructure in Vietnam (schools, hospitals, services)
- Best job market and business opportunities
- Extraordinary food scene at every price point
- Strong and active expat community
- Best international flight connections
- Year-round warm weather (if you like heat)
- Fast internet everywhere

### Cons
- Traffic is genuinely intense (time investment to get anywhere)
- Air quality is moderate (better than Hanoi, not as clean as Da Nang)
- More expensive than other Vietnamese cities
- Can feel overwhelming initially
- Rainy season (May-November) brings daily afternoon downpours
- Heat and humidity year-round (28-35°C most days)`,
  },

  'hanoi': {
    slug: 'hanoi',
    title: "Hanoi Expat Guide 2027",
    metaTitle: 'Hanoi Expat Guide 2027',
    subtitle: "Vietnam's capital city: traditional, cultural, political, and different from HCMC in ways that matter",
    excerpt: "Hanoi is Vietnam's capital and has a distinct character from the south. Richer cultural heritage, cooler winters, worse air quality, and a more traditional atmosphere. This guide covers expat life in the north.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2027-01-01',
    readTime: '12 min read',
    category: 'City Guides',
    ctaTitle: 'Moving to Hanoi?',
    ctaBody: 'We handle visa, residency, and business setup for expats across Vietnam, including Hanoi. Most consultations happen within 48 hours.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## Hanoi vs HCMC: The Essential Difference

Hanoi and Ho Chi Minh City are the same country but genuinely different worlds. The comparison comes up constantly because most expats have to choose between them.

**Hanoi's character:** Traditional, historic, more formal, more bureaucratic, more Vietnamese in cultural feel. The presence of government ministries and state-owned enterprise headquarters gives it a different energy to HCMC's commercial hustle.

**For expats:** Hanoi tends to appeal to those who want deeper cultural immersion, appreciate history and architecture, prefer a slightly slower pace, or are working for government-adjacent organisations, NGOs, or international institutions headquartered in the capital.

---

## The City Structure

**Old Quarter (Hoan Kiem):** The historic 36-street district. Narrow lanes, centuries-old architecture, street food density, tourist infrastructure. Charming but not particularly liveable long-term due to noise and tourism.

**Ba Dinh:** Embassy district. Quiet, leafy, central. Home to the Presidential Palace, Ho Chi Minh Mausoleum, and most foreign embassies. Popular with diplomats and senior government-sector expats.

**Tay Ho (West Lake):** The primary expat residential district. Large lake, villas, Western cafes and restaurants, international schools nearby. The HCMC equivalent of Thao Dien.

**Cau Giay / My Dinh:** More modern, less characterful, popular with tech workers and those working in western Hanoi. Lower rents.

**Long Bien:** Across the Red River. Growing modern area. Lower cost but less established expat infrastructure.

---

## Neighborhoods in Detail

### Tay Ho (West Lake)

The undisputed expat hub of Hanoi. Surrounding the large West Lake, Tay Ho offers villas, serviced apartments, and modern builds along lakeside streets.

**Why expats love it:** Strong community feel, excellent Western restaurant and cafe scene along Xuan Dieu and Quang An streets, access to international schools, relatively quiet and leafy.

**Rent:** 1BR: $500-900/month. 2BR: $800-1,500/month. Villas: $1,200-3,500/month.

### Ba Dinh

Central and calm. Wide tree-lined boulevards, proximity to embassies, museums, and cultural sites. Less of an expat bubble than Tay Ho, more integrated with the formal Vietnamese administrative world.

**Rent:** 1BR: $500-800/month.

### Hoan Kiem / Old Quarter

**For living:** Not typically recommended for long-term expats unless you specifically love the old quarter character. Noisy, touristy, parking-challenged. Better as a place to visit than to live.

**For visiting:** Essential. Hoan Kiem Lake, Ngoc Son Temple, the night market, and the extraordinary density of street food.

### Cau Giay / My Dinh

More practical than atmospheric. Popular with expats working for tech companies, universities, or western-located businesses. Lower rent, less expat social scene, good transport connections.

**Rent:** 1BR: $400-700/month.

---

## Climate: The Key Difference from HCMC

Hanoi has four genuine seasons. This is both an attraction and a drawback:

| Season | Months | Description |
|---|---|---|
| Spring | February-April | Cool, drizzly, misty. Temperatures 15-22°C |
| Hot Summer | May-August | Humid and hot, 30-38°C. Heavy rain and thunderstorms |
| Autumn | September-November | Considered Hanoi's best season. Mild 22-28°C, clearer skies |
| Winter | December-January | Cold (occasionally below 10°C), damp, foggy |

**Air quality:** This is Hanoi's biggest drawback for expats. November through February, air quality regularly reaches "unhealthy" levels due to still air trapping vehicle and industrial emissions. Investment in a good air purifier (IQAir, Blueair, or similar) is non-negotiable for Hanoi apartments. This is especially important for families with young children or anyone with respiratory conditions.

---

## Cost of Living

| Item | Monthly Cost |
|---|---|
| 1BR apartment (Tay Ho, good standard) | $700-1,100 |
| Food (mixed local/Western) | $280-450 |
| Transport | $70-130 |
| Utilities | $70-120 |
| Healthcare insurance | $80-150 |
| Social and entertainment | $150-300 |
| **Comfortable single expat total** | **~$1,400-2,250/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

Hanoi is slightly cheaper than HCMC across most categories. The main exception is that premium expat neighborhoods (Tay Ho) are priced similarly to Thao Dien in HCMC.

## Getting Connected

{{holafly:city}}

---

## Healthcare

Hanoi has good international healthcare but less depth than HCMC:

- **Hanoi French Hospital:** The flagship international hospital. Good emergency care and specialist access.
- **VINMEC International Hospital:** Part of the national VINMEC group, strong facilities.
- **Family Medical Practice Hanoi:** Reliable GP network.
- **SOS International Hanoi:** Good for emergencies, 24/7 access.

For truly complex cases (major surgery, specific oncology, cardiac), HCMC's FV Hospital remains the gold standard. Some expats travel south for serious procedures.

---

## International Schools

Hanoi has a strong international school offering, though with fewer options than HCMC:

- **Hanoi International School (HIS):** IB curriculum, Tay Ho area. Strong reputation.
- **British International School Hanoi (BIS):** British curriculum, Long Bien campus.
- **Lycee Francais Alexandre Yersin:** French curriculum. Best option for French-speaking families.
- **UNIS Hanoi:** United Nations International School. IB, competitive entry.
- **Gateway International School:** American curriculum.

See our [International Schools Guide](/guides/international-schools).

---

## Food and Culture

Hanoi's food scene is different from HCMC's. More focus on traditional northern Vietnamese cuisine:

- **Pho:** Hanoi pho is considered the original: cleaner broth, fewer add-ins than the southern version
- **Bun cha:** Grilled pork and vermicelli, a Hanoi speciality made internationally famous by Anthony Bourdain and Barack Obama's 2016 visit
- **Cha ca La Vong:** Turmeric-marinated fish, a Hanoi tradition dating back centuries
- **Banh cuon:** Steamed rice rolls with pork and mushroom

The Old Quarter street food scene is extraordinary. Weekend nights on Ta Hien Street (expat bar street, modest but lively) and the pedestrianised streets around Hoan Kiem Lake.

---

## Pros and Cons of Hanoi

### Pros
- Rich history, architecture, and culture
- Cooler winters (welcome relief from Vietnam's heat for some)
- Slightly cheaper than HCMC overall
- Strong international institutions, NGOs, embassies
- Less overwhelming than HCMC's scale
- Autumn season is genuinely beautiful

### Cons
- Worst air quality of the major Vietnamese cities, a genuine health consideration
- Cold and damp winters (10-15°C in January can be uncomfortable)
- Less diverse job market than HCMC
- Smaller expat community than HCMC
- More bureaucratic and formal feel
- Fewer international school options than HCMC`,
  },

  'da-nang': {
    slug: 'da-nang',
    title: "Da Nang Expat Guide 2027",
    metaTitle: 'Da Nang Expat Guide 2027',
    subtitle: "Vietnam's rising third city: beaches, affordability, a growing nomad scene, and a more relaxed pace",
    excerpt: "Da Nang has become one of Vietnam's most popular expat destinations. Lower cost, beach access, improving infrastructure, with the honest trade-offs around healthcare, schools, and smaller social scene.",
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2027-01-01',
    readTime: '11 min read',
    category: 'City Guides',
    ctaTitle: 'Considering Da Nang?',
    ctaBody: "We work with expats across Vietnam. If you are deciding between cities, or ready to move to Da Nang, we can help with the visa and residency side.",
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## Why Da Nang Is Growing

Five years ago, Da Nang was primarily a domestic tourism destination and a transit point for Hoi An. Today it is Vietnam's most talked-about city among digital nomads and expats looking for an alternative to the intensity of HCMC and the winters of Hanoi.

The pitch is compelling: beach access within 10 minutes of the city center, significantly lower costs than HCMC, much better air quality, less traffic, fast improving infrastructure, and a growing international community.

The caveats matter too: fewer international schools, limited international healthcare options, a smaller social scene, and typhoon season.

---

## The City Structure

Da Nang is compact and easy to navigate compared to HCMC or Hanoi.

**My Khe Beach Area:** The main coastal strip. Hotels, tourist infrastructure, but also genuine residential options with sea views. Walking distance to the beach.

**An Thuong:** Often called the "foreign neighborhood" or "foreigners' street." Concentrated expat cafes, restaurants, yoga studios, co-working spaces, and residential apartments. The most established expat hub.

**Hai Chau (City Center):** The administrative and commercial center of Da Nang. Home to markets, government offices, and the Han River waterfront. Less traditional expat residential territory but increasingly popular for those who want a central, walkable urban base.

**Thanh Khe:** A dense residential district west of the city center. Very local, very affordable, and rarely on expat radar, but if you want a genuine Vietnamese neighbourhood experience at the lowest rents in the city, it delivers.

**Nam Viet A:** A quieter, more established residential area popular with expat families and long-term residents. Less tourist-facing than An Thuong, more genuinely residential. Good schools proximity and a more settled community feel.

**Son Tra Peninsula:** Quiet, scenic, forested. Monkey Mountain and beautiful coastlines. Longer commute to the city but popular with those wanting peace and nature.

**Hoa Xuan / Non Nuoc:** Southern area, near Marble Mountains. More local, developing, budget-friendly.

---

## Neighborhoods in Detail

### An Thuong

If you are a digital nomad or younger expat, An Thuong is likely where you will spend most of your time.

Streets between Vo Nguyen Giap (beach road) and 3 Thang 2 contain most of the:
- Expat cafes and co-working spaces
- Western restaurants and bars
- Yoga studios and gyms
- Short-term apartment rentals

**Rent:** 1BR: $250-500/month. 2BR: $400-700/month.

### My Khe Beach Area

Staying near the beach adds a premium but it is worth it for many:

**Rent:** 1BR sea view apartment: $400-700/month. 2BR: $600-1,000/month.

### Hai Chau

The original city center. The Han River waterfront (Bach Dang Street) is one of Da Nang's most attractive urban stretches. More Vietnamese than An Thuong, with proper markets, street food, and local life. Rents are competitive.

**Rent:** 1BR: $250-500/month.

### Thanh Khe

West of the center: dense, local, and inexpensive. Not the typical expat landing zone but excellent value and genuinely immersive.

**Rent:** 1BR: $150-350/month.

### Nam Viet A

A quieter residential area popular with families and longer-term expats. Less buzzy than An Thuong, more settled. Good for those who want a normal residential life rather than a nomad scene.

**Rent:** 1BR: $250-500/month.

### Son Tra Peninsula

More residential, more Vietnamese, more peaceful. Longer drive to the city center (15-20 minutes) but extraordinary natural setting.

**Rent:** 1BR: $200-450/month.

---

## Cost of Living

Da Nang is Vietnam's most affordable major expat city:

| Item | Monthly Cost |
|---|---|
| 1BR apartment (An Thuong area) | $300-600 |
| Food (mixed local/Western) | $200-400 |
| Transport (Grab + motorbike) | $50-100 |
| Utilities | $50-100 |
| Healthcare insurance (basic) | $60-120 |
| Social and entertainment | $100-200 |
| **Comfortable single expat total** | **~$800-1,600/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

This is genuinely significantly cheaper than HCMC. A digital nomad or retiree can live very comfortably in Da Nang for $1,200-1,500/month, versus $2,000+ in HCMC.

---

## Climate

Da Nang has two main seasons:

**Dry Season (February-August):** The prime season. Warm to hot (25-35°C), sunny, beach weather. March-August is peak and beautiful.

**Rainy Season (September-January):** The trade-off. Heavy rainfall, occasional flooding, and **typhoon risk September through November**. This period can see significant disruptions. Some expats leave Da Nang for 2-3 months during typhoon season.

**Advantage over HCMC and Hanoi:** No extreme heat (more temperate than HCMC), no cold winters (warmer than Hanoi), and air quality is consistently much better than either.

---

## Healthcare: The Honest Reality

This is Da Nang's biggest limitation for expats, particularly families and older residents.

**What's available:**
- Da Nang C Hospital (public): Improving but primarily serves local population
- VINMEC Da Nang: International-standard hospital, the best option in the city
- Danang Hospital International Clinic: Decent for routine care
- Several private clinics with some English-speaking staff

**What's not available:**
- The depth and breadth of HCMC's international hospital system
- Some specialist procedures require travel to HCMC or Hanoi (7-10 hours by road or 1-hour flight)

**Implication:** If you have a serious health condition requiring specialist ongoing treatment, Da Nang is a less secure base than HCMC. Medical evacuation insurance is more important here than in HCMC.

For younger, healthy expats and digital nomads, Da Nang's healthcare is adequate. For families with young children or older expats, weigh this carefully.

---

## International Schools

Da Nang has fewer international school options than HCMC or Hanoi. This is a real factor for families.

**Current options:**
- **Da Nang International School (DANIS):** IB curriculum, primary and secondary.
- **St. Nicholas School Da Nang:** International curriculum, well-regarded within the local expat community.
- **APU International School:** English-medium instruction, growing presence in the city.
- **Babylon International School:** Preschool through primary.

Some families in Da Nang with secondary-age children opt to board in HCMC or Hanoi, or relocate when children reach secondary school age. Fees, curricula, and availability change. We recommend contacting schools directly for current enrolment and pricing.

For pre-school and primary-age children, Da Nang now has reasonable options. For secondary and IB, choices remain more limited than HCMC or Hanoi.

---

## Digital Nomad and Remote Work Scene

Da Nang has one of Asia's strongest digital nomad communities relative to its size. The An Thuong neighbourhood has evolved specifically around nomads and younger expats.

**Co-working spaces:**
- ACE Coworking: Well-equipped, reliable, popular with the local expat and nomad community
- Toong Da Nang: Part of the national Toong chain, professional setup with reliable infrastructure

**Internet:** Fiber is widely available (200+ Mbps) for $10-20/month. Cafe wifi is reliable. Mobile 4G is fast across the city.

**Community:** "Da Nang Expats" and "Digital Nomads Da Nang" Facebook groups are active. Regular meetups, sports events, and community gatherings.

## Getting Connected

{{holafly:city}}

---

## Getting Around

Da Nang is compact. This is one of its genuine advantages.

**Grab:** Works well across the city. Distances are shorter than HCMC so rides are cheaper.

**Motorbike:** Highly recommended for Da Nang. Traffic is much lighter than HCMC. The city is designed more for motorbike riders. Coastal and mountain roads are beautiful.

**Cycling:** More viable here than in other Vietnamese cities. Flatter terrain than Hanoi, less traffic than HCMC.

**From Da Nang:** Hoi An is 30km (about 45 minutes by Grab/motorbike). Hue is 100km north (2 hours by car). The central Vietnam road trips are some of the most spectacular in the country.

---

## Hoi An: The Weekend Escape

Da Nang's proximity to Hoi An is one of its selling points. Many expats based in Da Nang spend weekends in Hoi An. Some expats even choose to live in Hoi An and commute to Da Nang for co-working or meetings.

Hoi An is a UNESCO World Heritage city: the preserved ancient town, lantern-lit streets, tailors, and beach (Cua Dai) 5km from the old town.

---

## Pros and Cons of Da Nang

### Pros
- Significantly lower cost of living than HCMC
- Beach access within 10 minutes of the city
- Best air quality of the major Vietnamese cities
- Much lighter traffic than HCMC
- Compact and easy to navigate
- Proximity to Hoi An, Hue, and central Vietnamese mountains
- Strong digital nomad community

### Cons
- Limited international healthcare
- Fewer international school options (significant for families with secondary-age children)
- Smaller expat social scene
- Typhoon season (September-November) requires planning or temporary relocation
- Limited direct international flights (Danang airport connects regionally; long-haul via HCMC or Hanoi)
- Less career opportunity than HCMC`,
  },

  'company-setup-vietnam': {
    slug: 'company-setup-vietnam',
    title: 'How to Set Up a Company in Vietnam: The Complete Foreign Investor Guide (2027)',
    metaTitle: 'How to Set Up a Company in Vietnam',
    subtitle: 'LLC vs Representative Office, 100% foreign ownership, registration steps, costs, and timeline',
    excerpt: 'Setting up a company in Vietnam as a foreigner is entirely possible, and in most sectors, you can own 100% of your business. This guide covers every structure option, the registration process, realistic costs, and the legal requirements you need to know before you start.',
    author: 'Vietnam Launchpad',
    date: '2026-02-01',
    lastUpdated: '2026-12-17',
    readTime: '16 min read',
    category: 'Work & Business',
    ctaTitle: 'Ready to Register Your Company in Vietnam?',
    ctaBody: 'Vietnam Launchpad handles company registration end-to-end for foreign investors, from structure advice to Investment Registration Certificate, Business Registration Certificate, and tax enrollment. We have registered hundreds of foreign-owned companies across multiple sectors.',
    ctaLink: '/services/company-setup',
    ctaLinkText: 'Start Company Registration',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a Free Consultation',
    content: `## Can Foreigners Own 100% of a Company in Vietnam?

Yes, in most sectors. Vietnam's Law on Investment (amended 2020) allows full foreign ownership (100%) in the majority of business sectors. Restrictions apply in a limited number of sensitive industries: media, publishing, certain types of education, specific agricultural activities, and industries reserved for state ownership.

For the vast majority of businesses that expats want to establish (consulting, technology, e-commerce, services, trading, manufacturing, food and beverage, hospitality), 100% foreign ownership is available.

Before registering, you should confirm your specific business activity code (VSIC code) is open to full foreign ownership. This is one of the first steps in the process.

---

## Business Structure Options for Foreign Investors

### 1. Limited Liability Company (LLC): Most Common

The LLC (Cong ty TNHH) is the most common structure for foreign investors setting up operations in Vietnam.

**Key features:**
- 1 member (single owner) or up to 50 members (multi-owner)
- Separate legal entity, liability limited to charter capital
- Can employ Vietnamese and foreign staff
- Can invoice and collect revenue in Vietnam
- Can repatriate profits (subject to tax obligations being met)

**Best for:** Consulting firms, service businesses, trading companies, technology companies, any business planning to operate commercially in Vietnam.

**Minimum charter capital:** No statutory minimum in most sectors, but must be sufficient to cover initial operating costs. Common practice is $10,000-50,000 USD equivalent. Some regulated sectors (banking, insurance, education) have prescribed minimums.

---

### 2. Joint Stock Company (JSC)

The JSC (Cong ty Co phan) is similar to an LLC but can have an unlimited number of shareholders and can eventually list on a stock exchange.

**Key features:**
- Minimum 3 shareholders
- Can issue shares
- More complex governance requirements (Board of Directors, General Meeting of Shareholders)
- Required for companies planning an IPO

**Best for:** Larger operations planning to raise capital from multiple investors or eventually list publicly.

**Not typically appropriate** for a single foreign entrepreneur starting a business.

---

### 3. Representative Office (RO)

A Representative Office is **not** a company. It is a presence, not a legal trading entity.

**Key features:**
- Cannot generate revenue or issue invoices in Vietnam
- Cannot sign commercial contracts (can only sign on behalf of the parent company abroad)
- Can conduct market research, promote the parent company's products/services, liaise with clients
- Simpler to establish than an LLC
- Must be renewed annually (or every 5 years depending on application)

**Best for:** Companies headquartered abroad that want a legitimate office presence in Vietnam for liaison, market research, or sales support, without committing to full incorporation.

**Not appropriate if:** You plan to generate any revenue, employ local staff commercially, or sign contracts as a Vietnamese entity.

---

### 4. Branch Office

A Branch of a foreign company can conduct commercial activities, unlike a Representative Office. However, it is rarely used in practice because:
- Approval is harder to obtain (sector-specific)
- The parent company bears full liability for the branch's activities
- An LLC typically offers a cleaner structure with the same capabilities

**Best for:** Specific sectors where branch structures are common (banking, legal services). Generally not recommended for most foreign investors.

---

## The Company Registration Process Step by Step

Setting up a foreign-owned LLC involves two parallel registration tracks in Vietnam.

### Step 1: Investment Registration Certificate (IRC)

Before incorporating, foreign investors must obtain an Investment Registration Certificate from the Department of Planning and Investment (DPI) of the province where the company will operate (typically HCMC or Hanoi).

**What you need:**
- Passport copies of all investors
- Draft charter capital amount and business activities (VSIC codes)
- Proposed business address in Vietnam (a lease agreement or letter of commitment)
- Investment proposal documentation
- Bank statement showing funds (amount varies by sector and capital level)

**Timeline:** 15 business days standard. Can be faster with a registered agent.

**Cost:** Official government fee is approximately VND 1 million (under $50). Agent fees for preparation: $500-1,500.

---

### Step 2: Business Registration Certificate (BRC)

With the IRC approved, you then apply for the Business Registration Certificate, the formal company incorporation document.

**What you need:**
- Approved IRC
- Company charter (articles of association)
- Investor and director information
- Registered business address

**Timeline:** 3-5 business days.

**Cost:** Official fee approximately VND 100,000 (minimal). Agent fees typically bundled with overall registration service.

---

### Step 3: Post-Registration Steps

After receiving both certificates, several additional steps are required before the company can operate:

| Step | Timeline | Notes |
|---|---|---|
| Company seal (chop) production | 1-2 days | Required for all official documents |
| Tax registration and tax code | 5-10 days | Automatic in most cases but requires activation |
| Business bank account opening | 1-2 weeks | Bring both certificates + passports |
| Charter capital contribution | 90 days from BRC | Must transfer from abroad into company bank account |
| VAT registration | Within 10 days of first operation | If expecting taxable turnover |
| Social insurance registration | Before hiring first employee | Required by law |

---

## Total Timeline

| Phase | Duration |
|---|---|
| Preparation and document gathering | 1-2 weeks |
| IRC application and approval | 3-4 weeks |
| BRC registration | 1 week |
| Post-registration setup (seal, bank, tax) | 2-3 weeks |
| **Total from start to operational** | **6-10 weeks** |

With a professional agent handling the process, the timeline typically runs 6-8 weeks. DIY attempts without Vietnamese language capability can take significantly longer or run into procedural delays.

---

## Realistic Costs

### Government Fees
Official government fees are minimal: under $100 total for most registrations.

### Agent / Professional Fees

| Service | Typical Cost |
|---|---|
| Full company registration service (IRC + BRC) | $800-1,500 |
| Accounting setup and initial tax compliance | $200-500 |
| Business address / registered office (if needed) | $100-300/month |
| Legal advice (if complex structure) | $500-2,000 |

### Ongoing Costs Once Operational

| Item | Approximate Cost |
|---|---|
| Monthly accounting and bookkeeping | $200-500/month |
| Annual audit (required above certain revenue thresholds) | $500-2,000/year |
| Corporate tax filing | Included in accounting fee or $300-500 separately |

The annual business licence fee was abolished from 1 January 2026 (Resolution 198/2025/QH15), so there is no licence tax to budget for.

---

## Minimum Capital Requirements by Sector

Most sectors have no prescribed minimum capital. However, some regulated activities require minimum charter capital:

| Sector | Minimum Capital |
|---|---|
| General trading / consulting / services | None prescribed (practical minimum ~$10,000) |
| Education (training centers) | VND 300 million (~$12,000) |
| Financial leasing | VND 150 billion (~$6 million) |
| Insurance | USD 2 million |
| Banking | Large prescribed amounts |

For a standard service, consulting, tech, or trading company, there is no legal minimum, but your charter capital should realistically reflect your initial operating costs.

---

## Conditional Business Lines: What Requires Approval

Some business activities require additional licenses or conditional approval beyond the standard IRC/BRC process:

- **Food and Beverage:** Food safety certification required
- **Education and Training:** Ministry of Education approval for regulated courses
- **Healthcare services:** Ministry of Health licensing
- **Travel agency / tourism:** Vietnam National Administration of Tourism license
- **Employment agency / HR staffing:** Ministry of Labor approval
- **Real estate brokerage:** Real estate license required

If your business line appears on the conditional list (Appendix IV of the Law on Investment), factor in additional approval time (typically 30-90 additional days) and cost.

---

## Trade agreements and market access

Viet Nam is party to multiple free trade agreements, including **RCEP**, **CPTPP**, the **EU-Vietnam FTA (EVFTA)**, and, as of **18 October 2026**, the signed but not yet in-force **EFTA-Viet Nam FTA (VEFTA)** with Iceland, Liechtenstein, Norway, and Switzerland.

If your business model depends on **importing machinery, pharmaceuticals, or seafood** from Europe, or **exporting** Vietnamese goods to those markets, tariff schedules and **rules of origin** under the relevant FTA will affect your landed costs and competitiveness once agreements are in force.

For a verified timeline, annex structure, and business checklist, see our [EFTA-Vietnam Free Trade Agreement guide](/guides/efta-vietnam-free-trade-agreement).

---

## The Work Permit Question

Registering a company in Vietnam does not automatically give you the right to work in it as a foreigner. To work legally in your Vietnamese company, you need a work permit.

**Exceptions to work permit requirement:**
- You are an owner or capital-contributing member of an LLC and have contributed at least VND 3 billion (~$116,000)
- You are the chair or a board member of a joint-stock company and have contributed at least VND 3 billion

The role of legal representative (director) is not on the list of exempt cases. The exemption depends on your own capital contribution.

These rules are in Decree 393/2026/ND-CP, in force since 5 December 2026, which replaced Decree 219/2025/ND-CP and keeps the VND 3 billion contribution test. Under Article 10, clause 4 of the decree, your company files a notice at least 3 working days before you start work. You do not apply for an exemption certificate. Confirm your case with a licensed professional or your registration agent before you rely on it.

---

## Legal Representative: What You Need to Know

Every Vietnamese company must have a Legal Representative (Nguoi Dai Dien Phap Luat). This is the person authorized to sign documents on behalf of the company.

**Key points:**
- Must be permanently resident in Vietnam (or have a proxy arrangement)
- Personally liable for the company's compliance obligations in certain situations
- If the Legal Representative plans to leave Vietnam for more than 30 consecutive days, must appoint an authorized representative
- Foreign nationals can be Legal Representatives, but must have a valid residence permit

Most foreign entrepreneurs appoint themselves as Legal Representative. This is practical and gives direct control. However, it requires that you maintain valid residency status in Vietnam throughout.

---

## Common Mistakes Foreign Investors Make

1. **Choosing the wrong VSIC business codes**: too narrow and you cannot do adjacent activities; incorrect codes cause compliance problems
2. **Charter capital set too low**: making it hard to demonstrate viable operations or meet banking requirements
3. **Not registering the business address correctly**: using a virtual address that does not comply with local requirements
4. **Forgetting the 90-day charter capital contribution deadline**: a violation that can result in penalties
5. **Not setting up accounting from day one**: Vietnam's bookkeeping requirements are strict and retroactive compliance is painful
6. **Not understanding the work permit implication**: assuming company ownership automatically grants the right to work

---

## FAQ: Company Setup Vietnam

**Can I set up a company in Vietnam without being physically present?**
Yes, with a power of attorney. Your agent can handle the entire registration process with notarized/apostilled documents from abroad. You will need to be present to open the bank account in most cases, though some banks allow remote account opening for existing customers.

**Can I register a company in Vietnam as a tourist?**
Technically you can file the application while on a tourist visa, but as Legal Representative you will need a long-stay visa or residence permit before operations begin. Plan your visa situation before starting the registration.

**How long does a Vietnamese company last?**
The IRC specifies an investment duration: typically 10-50 years, with renewal possible. This is different from Western companies which have indefinite life by default. Specify an appropriately long duration in your initial application.

**Can I have a Vietnamese partner?**
Yes. A joint venture (Vietnamese + foreign investor) is also possible. Some sectors require Vietnamese participation. Joint ventures add complexity but can provide local knowledge, networks, and in some sectors access to land use rights that pure foreign-owned companies cannot get.`,
  },

  'trc-vietnam': {
    slug: 'trc-vietnam',
    title: 'TRC Vietnam: Complete Guide to the Temporary Residence Card (2027)',
    metaTitle: 'Vietnam TRC: Temporary Residence Card',
    subtitle: 'What TRC means, who qualifies, all 3 application routes, required documents, and costs',
    excerpt: "TRC stands for Temporary Residence Card (The Tam Tru in Vietnamese), Vietnam's long-stay residency document for foreigners. This guide covers all three routes to a TRC, the full application process, what documents you need, and how long it takes.",
    author: 'Vietnam Launchpad',
    date: '2026-02-01',
    lastUpdated: '2026-11-24',
    readTime: '14 min read',
    category: 'Visas & Residency',
    ctaTitle: 'Need Help with Your TRC Application?',
    ctaBody: "Vietnam Launchpad specializes in TRC applications for all routes: investment, work permit, and marriage. We prepare your full document package, liaise with immigration, and handle the process end-to-end. Most TRC applications we manage are approved first time.",
    ctaLink: '/services/trc-application',
    ctaLinkText: 'Start Your TRC Application',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question',
    content: `## What Does TRC Stand For?

**TRC = Temporary Residence Card** (Vietnamese: **The Tam Tru**, abbreviated TRC).

A TRC is Vietnam's official long-term residency document for foreign nationals. It allows you to live in Vietnam for a defined period (typically 1-5 years) without the need to do visa runs or renew visa stamps. It is issued by the Vietnam Department of Immigration.

The TRC is not a permanent residency. "Temporary" refers to its fixed duration rather than implying insecurity. TRCs are renewable. Many long-term expats have held TRCs continuously for 10+ years.

---

## TRC vs Visa vs Work Permit: Understanding the Difference

These three documents are distinct and often confused:

| Document | What It Is | Who Issues It |
|---|---|---|
| **Visa** | Entry permission (e-visa, visa on arrival, DL stamp) | Immigration / Embassy |
| **Work Permit** | Authorization to work for a Vietnamese employer | Ministry of Labor (MOLISA) |
| **TRC** | Long-stay residency card | Department of Immigration |

A TRC replaces the need for ongoing visa renewals but does **not** replace a work permit. If you are employed by a Vietnamese company, you need both a work permit (to work legally) and a TRC (to stay long-term).

---

## TRC Validity Periods

| TRC Type | Standard Duration | Maximum |
|---|---|---|
| Work permit-based TRC | Duration of work permit (typically 2 years) | Renewable |
| Investment TRC | 2-5 years | Renewable |
| Marriage to Vietnamese citizen TRC | Up to 5 years | Renewable |

TRCs can be renewed before expiry. There is no limit on the number of times you can renew.

---

## The 3 Routes to a TRC

There are three primary pathways for foreign nationals to obtain a TRC in Vietnam.

---

### Route 1: Work Permit-Based TRC

**Who qualifies:** Foreign nationals with a valid Vietnamese work permit issued by MOLISA (Ministry of Labor, Invalids and Social Affairs).

This is the most common route for expats employed by Vietnamese companies or foreign-invested enterprises operating in Vietnam.

**How it works:**
1. Employer sponsors you for a work permit
2. Work permit approved (see [Work Permit guide](/guides/working-in-vietnam))
3. Apply for TRC based on approved work permit
4. TRC issued for the duration of the work permit (typically 2 years)

**TRC duration:** Matches your work permit: typically 2 years, renewable.

**Key requirement:** You must have a valid, approved work permit before applying. The TRC application cannot be filed concurrently with the work permit application in most cases.

---

### Route 2: Investment TRC

**Who qualifies:** Foreign nationals who have made a qualifying investment in a Vietnam-registered enterprise.

This is the primary TRC route for business owners, entrepreneurs, and investors who do not have a conventional employment relationship.

**Investment threshold:** You must be a capital-contributing member of a Vietnamese enterprise. The enterprise must have charter capital of at least **VND 3 billion** (approximately USD 120,000 at 2026 rates).

**Note:** The VND 3 billion threshold applies to the total charter capital of the enterprise, not necessarily your personal contribution amount. However, you must be a registered investor/member in the company.

**TRC duration:** Up to 5 years, renewable.

**Advantage:** This route gives you the longest initial TRC validity and is independent of any employment relationship. It is the preferred route for founders of Vietnam-registered companies.

**See also:** Our [Company Registration service](/services/company-setup) if you need to establish the underlying company first.

---

### Route 3: Marriage to a Vietnamese Citizen

**Who qualifies:** Foreign nationals legally married to a Vietnamese citizen under Vietnamese law.

**TRC duration:** Up to 5 years, renewable.

**Marriage registration requirement:** The marriage must be registered in Vietnam at the district-level People's Committee. A marriage certificate from abroad is not sufficient. You need a Vietnamese Marriage Registration Certificate or have the foreign marriage recognized in Vietnam.

**See also:** Our [Marriage Registration guide](/guides/marriage-registration) for the full process.

**Note:** This TRC is issued based on the family relationship, not employment. It allows you to live in Vietnam but does not authorize employment. You would still need a work permit if you are employed by a Vietnamese entity (though the investment route or legal representative exemption may apply).

---

## TRC Application: Required Documents

The exact document checklist varies slightly by route and by province, but the core requirements are:

### All Routes

| Document | Notes |
|---|---|
| Original passport | Must be valid for at least 6 months beyond TRC start date |
| Temporary accommodation registration | Your temporary residence must be declared to the ward or commune police by your landlord, hotel or host |
| 2 passport photos | White background, recent, specific size requirements (3x4 cm or 4x6 cm, confirm current spec) |
| Application form (NA5 or NA6) | Provided by immigration; complete in Vietnamese |
| Proof of legal entry | Visa or entry stamp in passport |

### Additional for Work Permit Route

| Document | Notes |
|---|---|
| Original work permit | Issued by MOLISA |
| Labor contract | Notarized copy |
| Company registration documents | IRC/BRC of employing company |

### Additional for Investment Route

| Document | Notes |
|---|---|
| Investment Registration Certificate (IRC) | Company's IRC |
| Business Registration Certificate (BRC) | Company's BRC |
| Evidence of capital contribution | Bank transfer records or capital contribution minutes |
| Company charter | Showing you as investor/member |

### Additional for Marriage Route

| Document | Notes |
|---|---|
| Vietnamese Marriage Registration Certificate | Issued by People's Committee |
| Vietnamese spouse's ID card (CCCD) | |
| Household registration (Ho Khau) of spouse | Or confirmation of current address |

---

## Where to Apply for a TRC

TRC applications are submitted to the **provincial/city Immigration Department** (Phong Quan Ly Xuat Nhap Canh) in the province where you will reside.

- **Ho Chi Minh City:** HCMC Immigration Department, 161 Nguyen Du, District 1
- **Hanoi:** Hanoi Immigration Department, 40A Hang Bai, Hoan Kiem
- **Da Nang:** Da Nang Immigration Department, 7 Tran Qui Cap

All applications must be submitted in person by the applicant.

---

## TRC Processing Timeline

| Step | Duration |
|---|---|
| Document preparation | 1-2 weeks |
| Submission and official processing | 5-15 business days |
| Card production after approval | 3-5 business days |
| **Total from submission to card** | **2-4 weeks** |

Processing time varies by province and by current Immigration Department workload. HCMC and Hanoi offices can be slower during peak periods (January, September).

---

## TRC Costs

### Government Fees

| Fee Type | Amount |
|---|---|
| TRC issuance fee | VND 800,000 to 1,600,000 (~$32-65) depending on duration |
| Document stamp fees | Minimal |

### Agent Fees (Vietnam Launchpad)

Using a professional agent for TRC applications typically costs $300-600 all-in (government fees + agent service fee), depending on route complexity and document translation requirements.

Attempting a TRC application without Vietnamese language capability is possible but risks document errors that cause rejection or delay.

---

## TRC and Work Permit: The Combination Question

A common source of confusion is the relationship between TRC and work permit:

**If you have a work permit:** Apply for TRC separately after the work permit is issued. Your TRC will be valid for the same duration as your work permit.

**"TRC work permit" as a phrase:** Some people use "TRC work permit" loosely to mean the combination of a TRC obtained via a work permit route. The TRC and work permit are separate documents even though one depends on the other.

**If your work permit expires:** Your TRC also becomes invalid and must be renewed (or you switch to a different TRC route).

---

## TRC Renewal

Renew your TRC before it expires. Do not let it lapse. Overstaying a TRC is treated as an immigration violation.

**When to apply for renewal:** At least 30-45 days before expiry. Offices can be busy and processing times vary.

**Renewal process:** Similar to the initial application. Document requirements are largely the same. If your underlying status has not changed (same employer, same investment), renewal is usually straightforward.

---

## Temporary Residence Registration (Tam Tru) vs TRC

These are different:

**Temporary Residence Registration (Tam Tru):** A declaration to the ward or commune police that you are staying at a particular address. For foreigners, the accommodation provider makes it, meaning your landlord, hotel or host, not you. An electronic declaration must be made immediately on your arrival, and a paper declaration within 12 hours, or 24 hours in remote areas. This is an address-level registration, not a visa or stay permission. You need this for daily practicalities (bank account, some government services) and it is a prerequisite for TRC application.

**TRC:** The actual residency card that authorizes your stay in Vietnam.

You need both: the Tam Tru registration proves your address; the TRC authorizes your period of stay.

---

## Frequently Asked Questions

**Can I leave and re-enter Vietnam with a TRC?**
Yes. A TRC allows multiple entries. You do not need a separate visa to re-enter while your TRC is valid. Present your TRC at immigration on return.

**Can my family get TRCs too?**
Yes. Dependent family members (spouse, children) of TRC holders can apply for dependent TRCs. The work permit and investment routes both allow family member applications.

**Does a TRC give me the right to work?**
The TRC authorizes your residency. It does not separately authorize employment. The work permit authorizes employment. Exception: investment TRC holders who are owners or capital-contributing members with at least VND 3 billion contributed (or chairs or board members of a joint-stock company with that contribution) do not need a separate work permit. This rule carries over into Decree 393/2026/ND-CP from 5 December 2026. Your company only files a notice for you, not an exemption certificate application.

**What happens if I lose my TRC?**
Report to the local immigration office and the ward police immediately. Apply for a replacement card. There is a government fee for replacement.

**Is a TRC the same as a permanent residency?**
No. Vietnam has a separate Permanent Residency (PR / Thuong Tru) status requiring 3+ consecutive years of TRC residency and additional requirements. TRC holders who meet the criteria can apply for PR. Most long-term expats maintain TRC status rather than pursuing PR.`,
  },

  'teaching-english-vietnam': {
    slug: 'teaching-english-vietnam',
    title: 'Teaching English in Vietnam: Work Permit and Legal Requirements',
    metaTitle: 'Teaching English in Vietnam: Legal Guide',
    subtitle: 'Degree, TEFL, background check and apostille rules for native and non-native speakers and UK citizens, plus the work permit and TRC process',
    excerpt: 'The legal requirements to teach English in Vietnam: degree, TEFL, background checks, apostille, work permit and TRC, with non-native speaker and UK rules.',
    author: 'Vietnam Launchpad',
    date: '2026-02-01',
    lastUpdated: '2026-12-03',
    readTime: '15 min read',
    category: 'Work & Business',
    ctaTitle: 'Have a Teaching Job Offer in Vietnam?',
    ctaBody: 'If a licensed school has offered you a role, we can prepare your document package and manage the work permit and TRC process. The dossier is filed at the provincial Public Administration Service Centre or on the National Public Service Portal (Decree 393/2026/ND-CP Article 23.1). We don\'t offer job placement or recruitment.',
    ctaLink: '/services/work-permit',
    ctaLinkText: 'Work Permit Service',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question',
    faqs: [
      { q: 'Can I teach English in Vietnam with a business visa?', a: 'No. A business visa (DN visa) permits business activities such as meetings and negotiations, but does not authorize employment. Teaching English requires a valid work permit regardless of visa type. Teaching on a business or tourist visa is illegal under Vietnamese law and can result in deportation, fines, and blacklisting for your employer.' },
      { q: 'Do I need my TEFL or TESOL certificate apostilled to teach in Vietnam?', a: 'No. Your TEFL or TESOL certificate does not need to be apostilled. The documents that require apostille are: (1) your university degree certificate, and (2) your criminal background check from your home country. Your TEFL certificate is submitted as a copy alongside these apostilled documents.' },
      { q: 'Can I teach English in Vietnam without a degree?', a: 'Not without any degree. For language centres, Circular 21/2018/TT-BGDĐT Article 18 requires a college degree (cao đẳng) or higher plus a suitable teaching certificate. A bachelor\'s is not the legal minimum there, but a TEFL certificate on its own is not enough. Decree 393/2026/ND-CP, in force from 5 December 2026, sets the general expert categories: a university degree or equivalent plus at least 2 years\' relevant experience (Article 4.3(a)), or at least 5 years\' relevant experience (Article 4.3(e)). The experience category is not a teaching workaround, because an expert who teaches at an education institution must also meet the education sector standards (Article 4.3(đ)). International schools and universities may set higher requirements on top.' },
      { q: 'Is there an age limit to teach English in Vietnam?', a: 'There is no official upper age limit for teaching English in Vietnam. Teachers in their 50s, 60s and beyond work successfully here. The legal requirements are the same at any age: for language centres, a college degree or higher and a suitable teaching certificate such as a TEFL or TESOL (Circular 21/2018 Article 18), a criminal record certificate issued no more than 6 months before your work permit is filed (Decree 393/2026 Article 19.4), and a health certificate.' },
      { q: 'Can I teach English part-time or in the evenings in Vietnam?', a: 'Yes. Many teachers work evening and weekend hours at language centers while employed elsewhere during the day. However, your work permit specifies your employer. If you want to teach for multiple schools, each additional employer may require a separate work permit or an amendment. Discuss this with your employer before signing contracts.' },
      { q: 'Do I need a TRC to teach English in Vietnam?', a: 'You do not need a TRC before starting. You need a work permit first, and once you have your work permit you can then apply for a TRC (Temporary Residence Card) for a 2-year stay. Most teachers start on a 90-day business visa while their work permit is processed, then upgrade to a TRC.' },
      { q: 'Can a Canadian ECE (Early Childhood Educator) teach English in Vietnam?', a: 'If your ECE diploma is a college level qualification from an accredited institution, it may meet the Circular 21/2018 Article 18 standard for language centre teachers, which is a college degree or higher. You will still need a suitable teaching certificate, such as a TEFL or TESOL, alongside it. International schools and kindergartens may set higher requirements, so confirm with your employer or a work permit specialist that your qualification is accepted before relocating.' },
      { q: 'Do I need my diploma apostilled to teach English in Vietnam?', a: 'Yes. Your university degree certificate must be apostilled (officially legalized by your home country\'s competent authority). For UK teachers this means FCDO apostille. For US teachers, the Secretary of State for your state. Your TEFL certificate does NOT need apostille.' },
      { q: 'How strict are background checks to teach English in Vietnam?', a: 'Background checks are taken seriously. Decree 393/2026/ND-CP Article 19.4 requires a criminal record certificate, or an equivalent official confirmation, issued no more than 6 months before your work permit is filed. Foreign certificates typically need to be apostilled or legalised. Decree 393 does not set a look-back period for other countries you have lived in, but some employers or authorities may ask for checks from those countries in practice. Any criminal record will be assessed case by case: minor offences may not disqualify you, but serious offences typically will.' },
      { q: 'Can I use a TESOL from Canada or a TSL to teach in Vietnam?', a: 'Yes, Canadian TESOL certificates from accredited institutions are accepted in Vietnam as the required TEFL/TESOL equivalent. The key requirements are: 120+ contact hours of training and a practicum or observed teaching component. Online-only certificates with no practicum may not meet Vietnamese government standards for work permit applications.' },
      { q: 'Can my spouse work if I have a work permit?', a: 'Not on your work permit. Your spouse needs their own work permit, or an exemption under Decree 393/2026/ND-CP, to work legally in Vietnam. If you hold an LĐ2 visa or an LĐ2 temporary residence card, the category for foreigners working in Vietnam who must have a work permit, your spouse and children under 18 may be eligible for a TT visa (Law 47/2014/QH13, as amended, Article 8.18). A TT holder living in Vietnam may then be eligible for a TT temporary residence card valid for no more than 3 years (Articles 36 and 38.4). TT is a residence category, not permission to work.' },
    ],
    content: `> **About this guide:** This guide explains the legal right to work as an English teacher in Vietnam. It does not list jobs or schools. We don't offer job placement or recruitment. If you already have a job offer, we can help with the work permit, TRC and visa paperwork.

## The Legal Side of Teaching English

This guide covers the legal side of teaching English in Vietnam: who can qualify, which documents you need, and how the employer-sponsored work permit and TRC process works. Enforcement has become progressively stricter since 2018, so the details matter.

**Pay and tax context:**
- Average salary: $1,500 to $2,500/month for qualified teachers
- Tax rate for non-resident foreign teachers: flat 20% on income; as a tax resident (183+ days/year) you pay progressive rates which can be lower

To check take-home pay on an offer you already have, use our [salary calculator](/tools/salary-calculator).

---

## Types of Employers That Sponsor English Teachers

Your work permit is tied to one employer, and the type of employer affects the qualifications it will ask for when it sponsors you. The categories below are background for checking an offer, not a list of openings.

### International Schools

**Highest requirements.** Teach full curricula to international students. Pay: $2,500 to $5,000+/month. Require full teaching qualifications (PGCE/QTS or equivalent), often a degree in your subject, and experience.

### Language Centres (English Centres)

**The most common employer category.** This includes large national chains and hundreds of independent centres across the country. Only licensed schools can sponsor a work permit, so check that the centre holds a valid business registration and education licence before you sign.

Pay: $1,200 to $2,500/month. Requirements vary but generally include TEFL/CELTA and a degree.

### Private Tutoring

Private tutoring has no sponsoring employer behind it, and your work permit names your employer. Check how any private teaching fits with your permit before you take it on. Pay: $15 to $40/hour.

### Universities

**Regular hours and an academic calendar.** University positions offer regular hours, holidays that align with the academic calendar, and a professional environment.

Pay: $1,200 to $2,000/month. Typically require a master's degree or significant experience.

### International Kindergartens and Primary Schools

These schools teach young learners and often look for native or near-native English teachers. Pay: $1,500 to $2,500/month. Requirements often include child-safeguarding certification.

---

## Requirements to Teach English in Vietnam

Vietnamese law requires all foreign English teachers to meet a set of legal requirements before they can be legally employed. Since 2018, enforcement has become progressively stricter.

### Core Requirements (All Teachers)

| Requirement | Detail |
|---|---|
| **Degree** | College degree (cao đẳng) or higher in any subject for language centre teachers (Circular 21/2018 Article 18). International schools and universities may require more |
| **TEFL/TESOL/CELTA** | A suitable teaching certificate (Circular 21/2018 Article 18). Most employers ask for at least 120 hours; CELTA is widely recognised |
| **Health certificate** | From a licensed hospital; must confirm fitness to work |
| **Criminal background check** | Criminal record certificate issued no more than 6 months before your work permit is filed (Decree 393/2026 Article 19.4) |
| **Document apostille** | Degree and criminal check must be apostilled |

All documents from abroad must be apostilled (for countries in the Hague Convention) or notarized through the Vietnamese embassy (for non-Hague countries). Documents in languages other than Vietnamese must be translated by a licensed translation service and notarized.

---

## Requirements for Non-Native English Speakers

This is one of the most frequently asked questions: **can non-native English speakers teach English in Vietnam?**

**Yes.** Circular 21/2018/TT-BGDĐT, the Ministry of Education and Training rule for foreign teachers at foreign language centres, sets two standards.

**Native-speaker teachers (Article 18.5):** a college degree or higher and a suitable foreign language teaching certificate.

**Other foreign teachers (Article 18.6):** one of these three combinations:

1. A college degree or higher in foreign language teaching
2. A college degree or higher in a foreign language, plus a teaching certificate
3. A college degree or higher in any field, plus language proficiency at level 5 or equivalent on Vietnam's 6-level foreign language framework, plus a teaching certificate

Circular 21 does not list countries, and there is no official list of native English speaking countries in Vietnamese law. Ask your employer which standard it will apply to you, and which documents it needs, before you start preparing them.

**Practical note:** If you are using the third combination, check with your employer which proof of level 5 or equivalent it will accept before you book a test.

---

## Requirements for UK Citizens Teaching in Vietnam

UK teachers who teach as native speakers fall under Circular 21/2018 Article 18.5: a college degree or higher and a suitable teaching certificate. Circular 21 does not list countries, so confirm with your employer which standard it applies. The table below covers the UK documents involved.

### What UK Teachers Need

| Document | Notes |
|---|---|
| UK degree (any subject) | College level or higher for language centres (Circular 21/2018 Article 18). International schools and universities may require more |
| TEFL/CELTA (120+ hours) | CELTA strongly preferred for better employers |
| DBS Enhanced Certificate | Disclosure and Barring Service check, the standard UK criminal background check for teaching |
| Health certificate | Obtained in Vietnam from a designated hospital; ~$50-100 |
| Degree apostille | UK degrees must be apostilled via FCDO (formerly FCO) |
| DBS apostille | The DBS certificate must also be apostilled via FCDO |

**FCDO apostille:** This is the UK Foreign, Commonwealth and Development Office service that authenticates UK documents for use abroad. As of 2026, the online apostille service costs approximately 30 pounds per document and is processed within 1-5 business days for online applications.

**Applying from Vietnam:** You can apply for the FCDO apostille online from Vietnam and have documents emailed or posted to a trusted contact in the UK to handle the original. Plan at least 2-3 weeks for the full document preparation process if doing it remotely.

**DBS note:** Employers generally ask for an **Enhanced DBS** certificate rather than a standard DBS check. Decree 393/2026 Article 19.4 requires the certificate to be issued no more than 6 months before your work permit is filed, so time your DBS application with your filing date in mind.

---

## The Work Permit Process for English Teachers

To teach legally in Vietnam, you must have a valid work permit. The dossier is filed at the provincial Public Administration Service Centre where you are expected to work, or on the National Public Service Portal (Decree 393/2026/ND-CP Article 23.1). Teaching on a tourist visa or e-visa is illegal and schools can be fined heavily for employing teachers without work permits.

### Step 1: Have a Job Offer From a Licensed Employer

A work permit is sponsored by your employer, so you need a job offer from a licensed employer before a permit application can be filed. You cannot apply for one on your own. Only schools with a valid business registration and education licence can legally employ foreign teachers. Verify your employer's status before signing any contract.

**Red flags:** a school that asks you to start teaching before your work permit is approved, or that cannot show its business registration and education licence.

### Step 2: Document Preparation

Prepare and apostille all required documents (list above). This is typically done before arriving in Vietnam or in the first weeks of being in the country. Your employer or agent will advise on the specific requirements for your situation.

### Step 3: Work Permit Application

Your employer (or an agent on your behalf) submits the work permit application at least 10 working days and no more than 60 days before your expected start date (Decree 393/2026 Article 23.1). The authority has **10 working days** from a complete dossier to issue the permit. If it refuses, it must reply in writing within 3 working days (Article 23.3). The official government fee is VND 600,000 for an application filed in person or by post, and VND 0 for one filed online.

### Step 4: TRC Application

Once your work permit is approved, apply for a Temporary Residence Card (TRC). This gives you multi-year residency status without visa runs. The official processing time is **5 working days**, and the official government fee for a card valid for up to 2 years is USD 145. Longer cards have higher official fees.

**Full timeline:** Document preparation comes first, and how long it takes varies by country. Decree 393 does not set a time for apostille or legalisation. Once a complete dossier is filed, the official times are 10 working days for the work permit and 5 working days for the TRC.

## Work Permit Renewal

A work permit is granted for the duration of one of the cases in Decree 393/2026/ND-CP Article 22, including the term of the labour contract expected to be signed, but for no more than 2 years. It can be renewed only once, for a maximum of 2 years (Article 30).

**When to file:** Your employer files the renewal dossier at least 10 working days and no more than 90 days before your current permit expires (Article 29.1). Plan ahead so the window is not missed.

**Where to file:** At the provincial Public Administration Service Centre where you are currently working, or online on the National Public Service Portal. Your employer can file in person, by post, through a hired service or by authorisation (Article 29.1).

**Processing time:** The authority has **5 working days** from a complete dossier to consider the request and renew the permit. If it does not approve the demand or does not renew the permit, it must reply in writing and state the reason (Article 29.3).

**After renewal:** Most language centre and school teachers work under a labour contract (Article 2.1(a)). In that case, you and your employer must sign a written labour contract under Vietnamese labour law before the date you are expected to continue working (Article 29.4).

## Online Teaching and Your Legal Status

Teaching online does not change the basic rule. If you live in Vietnam and teach Vietnamese students for a Vietnamese company, you need a work permit, the same as a classroom teacher.

Living in Vietnam while teaching online only for a foreign employer based outside Vietnam is a grey area. Decree 393/2026/ND-CP regulates foreign workers working in Vietnam, so do not assume this work is exempt from a work permit. Get advice on your own situation before you rely on it.

---

## Salary Ranges by Job Type (2026)

| Position | Monthly Salary |
|---|---|
| Language center (new teacher) | $1,200-1,600 |
| Language center (experienced) | $1,600-2,200 |
| Language center (senior/management) | $2,000-2,800 |
| International school (full curriculum) | $2,500-4,500+ |
| University lecturer | $1,200-2,000 |
| Private/tutoring (per hour) | $15-40 |

**HCMC and Hanoi generally pay 10-20% more** than smaller cities due to higher cost of living and competition for qualified teachers.

**Negotiation note:** A CELTA qualification from Cambridge consistently commands higher salaries than generic online TEFL certificates. If you are investing in a qualification, CELTA is the most recognized by serious employers.

---

## TEFL vs CELTA: Which One?

This comes up constantly in the teacher community:

**TEFL (Teaching English as a Foreign Language):** Generic term for various certificates. Quality varies enormously, from 120-hour online courses ($200-500) to intensive in-person programs.

**CELTA (Certificate in English Language Teaching to Adults):** Issued by Cambridge Assessment English. The industry gold standard. Involves assessed teaching practice with real students. Takes 4 weeks full-time or 3 months part-time. Cost: $1,500-2,500 depending on location.

**For Vietnam specifically:** Circular 21/2018 Article 18 asks language centre teachers for a suitable teaching certificate, and a 120-hour TEFL is the baseline most employers work to. Some licensed employers ask for more when they sponsor a teacher, and CELTA is the most widely recognised certificate. Check what your employer requires before you pay for a course.

---

## HCMC vs Hanoi vs Da Nang for Teachers

The legal requirements in this guide are the same wherever you teach. The differences between cities are about pay, cost of living and lifestyle.

**HCMC:** The highest salaries and the largest choice of employers.

**Hanoi:** Good salaries and more universities. Smaller city feel than HCMC.

**Da Nang:** Lower absolute salaries but a significantly lower cost of living.

**Smaller cities (Can Tho, Hue, Vung Tau, Nha Trang):** Smaller teaching markets. Some teachers prefer smaller cities for the lifestyle and community feel.

---

## Common Mistakes Teachers Make

1. **Teaching without a work permit**: the school is fined but you also bear risk, including deportation
2. **Accepting an apostille for the wrong document type**: make sure criminal checks AND degrees are both apostilled
3. **Getting a standard DBS rather than Enhanced DBS** (UK teachers)
4. **Using an expired criminal background check**: checks are typically valid for 6 months
5. **Signing a contract before verifying the school's licenses**: protect yourself before committing
6. **Relying on a tourist visa long-term**: this is increasingly risky as enforcement has tightened`,
  },

  'marriage-registration': {
    slug: 'marriage-registration',
    title: 'Getting Married in Vietnam: The Complete Marriage Registration Guide for Foreigners (2027)',
    metaTitle: 'Getting Married in Vietnam 2027',
    subtitle: 'How to register a marriage in Vietnam, documents required, the process for foreign nationals, and getting your Vietnamese marriage certificate',
    excerpt: "Marriage registration in Vietnam for foreigners involves more paperwork than a domestic marriage, but the process is manageable if you know what to prepare. This guide covers the full registration process, required documents, where to apply, and how to get your certificate recognized internationally.",
    author: 'Vietnam Launchpad',
    date: '2026-02-01',
    lastUpdated: '2026-04-01',
    readTime: '13 min read',
    category: 'Daily Life',
    ctaTitle: 'Need Help with Marriage Registration or the TRC Afterward?',
    ctaBody: 'Vietnam Launchpad handles marriage registration document preparation for foreign nationals and the subsequent TRC application for the foreign spouse. We know exactly what each province requires and manage the full process.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Consultation',
    ctaSecondaryLink: '/services/trc-application',
    ctaSecondaryText: 'Learn About Marriage-Based TRC',
    faqs: [
      { q: 'Can I work in Vietnam with a marriage-based TRC?', a: 'Yes. Being married to a Vietnamese citizen and holding a marriage-based TRC qualifies you for a work permit exemption in Vietnam. You do not need a full work permit. Instead, you apply for a Work Permit Exemption Certificate through DOLISA, which is faster and simpler than a standard work permit application. This covers employment by Vietnamese companies as well as running your own business.' },
      { q: 'Do I need a work permit if I have a marriage TRC in Vietnam?', a: 'No. Marriage TRC holders qualify for a work permit exemption. Rather than a full work permit, you apply for a Work Permit Exemption Certificate, which confirms your legal right to work in Vietnam based on your spousal status. This is one of the key practical advantages of the marriage TRC route.' },
      { q: 'How do I get a marriage TRC in Vietnam?', a: 'After completing your marriage registration at the Provincial Department of Justice or local People\'s Committee, you apply for a TRC at the immigration department using your Vietnamese Marriage Certificate as the basis. The TRC is valid for up to 3 years and is renewable. We handle the full process including document preparation and submission.' },
      { q: 'What is a Work Permit Exemption Certificate and how do I apply?', a: 'A Work Permit Exemption Certificate is a government document confirming you are legally exempt from needing a standard work permit. For marriage TRC holders, the exemption is based on your spousal relationship with a Vietnamese citizen. You apply through DOLISA (Department of Labour, Invalids and Social Affairs) with your marriage certificate, TRC, and passport. We manage the full application as part of our marriage TRC service.' },
      { q: 'Can we marry at a resort or on the beach?', a: 'The legal registration must happen at the Department of Justice. You can have your ceremony anywhere you wish. Some resorts have officiant services that accompany the legal registration process.' },
      { q: 'How long after registration can we apply for the TRC?', a: 'Immediately. The marriage certificate is the basis for the TRC application; file as soon as you have the certificate.' },
      { q: 'Does the foreign spouse automatically get a TRC after marriage?', a: 'No. The TRC must be applied for separately. The marriage certificate enables the application but does not automatically grant residency.' },
      { q: 'What if one partner cannot be present at the Department of Justice?', a: 'Both parties typically need to be present. For the submission in some provinces, a Power of Attorney may allow an agent to submit documents, but the interview (if required) usually requires both parties. Confirm with the specific office.' },
      { q: 'Is a marriage abroad recognized in Vietnam?', a: 'A legal marriage from abroad can generally be used as evidence in Vietnam (for property, visa purposes, etc.) with appropriate apostille and translation. However, for the Vietnamese TRC based on marriage, Vietnamese immigration typically prefers a Vietnamese Marriage Registration Certificate. This may require registering the foreign marriage at the Department of Justice in Vietnam.' },
    ],
    content: `## Getting Married in Vietnam: Overview

Foreign nationals can legally marry Vietnamese citizens in Vietnam. The marriage is registered at the local People's Committee and produces a **Vietnamese Marriage Registration Certificate** (Giay Chung Nhan Ket Hon), the official legal document proving your marriage under Vietnamese law.

Vietnam also allows two foreign nationals (neither being Vietnamese) to marry in Vietnam, though this is less common and the requirements differ slightly.

This guide primarily covers the most common scenario: a foreign national marrying a Vietnamese citizen in Vietnam.

---

## Why the Marriage Registration Matters

The Vietnamese Marriage Registration Certificate is essential for:

1. **Residency (TRC):** Your foreign spouse can use the marriage certificate as the basis for a long-stay Temporary Residence Card (TRC)
2. **Spousal visa for the Vietnamese partner** to move abroad (if applicable)
3. **Inheritance and property rights** within Vietnam
4. **Recognition in your home country** (with appropriate translation, apostille, and registration processes depending on your country)

Do not mistake a religious or traditional Vietnamese wedding ceremony for legal registration: the ceremony is cultural; the legal registration at the People's Committee is what creates the legally binding marriage.

---

## Who Handles Marriage Registration in Vietnam?

Marriage registration in Vietnam is handled at two levels depending on who is involved:

**Provincial Department of Justice (So Tu Phap):**
Handles all marriages involving a foreign national. This is where you will register if one or both parties are foreign nationals.

**District People's Committee:**
Handles marriages between two Vietnamese citizens only. Foreign nationals cannot use this route.

**Key point:** If you are a foreigner marrying a Vietnamese citizen, you must go to the **Provincial Department of Justice** in the province where the Vietnamese party has their household registration (Ho Khau).

---

## Marriage Registration: Step-by-Step Process

### Step 1: Determine Which Province to Apply In

The application is filed at the Department of Justice of the province where the Vietnamese citizen's household registration (Ho Khau) is located. If the Vietnamese party has moved and their Ho Khau is in a different province from where they live, this can affect logistics.

If the Vietnamese party has changed their Ho Khau to a new province (a process in itself), you may be able to apply locally. Discuss with the relevant office.

### Step 2: Prepare Documents

Document preparation is the most time-consuming part. Allow **3-6 weeks** for full document gathering, particularly for the foreign national's documents from abroad.

See the full document checklist below.

### Step 3: Submit Application

Submit at the Provincial Department of Justice in person. Both parties must be present at the time of submission (or at the interview stage, practices vary by province, confirm locally).

### Step 4: Interview / Verification (if required)

Some provinces require an interview with both parties to confirm the marriage is genuine and voluntary. This is conducted in Vietnamese. An interpreter can attend.

### Step 5: Certificate Issued

If everything is in order, the **Vietnamese Marriage Registration Certificate** is issued typically within **15-20 business days** of submission (some provinces faster, some slower).

---

## Document Requirements: Foreign National

The following documents are typically required from the foreign national. Requirements can vary slightly by province. Confirm the current requirements at the specific Department of Justice where you will apply.

| Document | Notes |
|---|---|
| **Original valid passport** | Plus copies |
| **Birth certificate** | Apostilled from your country of birth; translated into Vietnamese |
| **Certificate of No Impediment to Marriage** | Issued by your home country. Confirms you are legally single. Most countries issue this through the embassy or civil registry. Apostilled. Translated. |
| **Criminal record certificate** (some provinces) | From home country or local police; requirements vary |
| **Health certificate** | Confirming no conditions that prevent marriage; issued by a licensed hospital in Vietnam (~$30-80) |
| **Confirmation of Vietnamese law compliance** | Some provinces require you to sign a declaration that you understand Vietnamese marriage law |
| **Photos** | Passport-style photos (usually 4-6 required) |

**Certificate of No Impediment (CNI) / Marital Status Certificate:** This is often the hardest document to obtain. Requirements vary dramatically by nationality:

- **UK citizens:** Certificate of No Impediment issued by FCDO (Legalisation Office), or Marital Status Certificate from the General Register Office. Apostille required.
- **US citizens:** The USA does not issue a national CNI. A "Letter of No Impediment" can sometimes be obtained from the US Consulate in Vietnam, or an affidavit sworn before a notary public (apostilled) is accepted by some provinces. Confirm with the specific DPJ office.
- **Australian citizens:** Single status declaration before the Australian Consulate in Vietnam, or a statement from the Registry of Births, Deaths and Marriages in your home state. Apostille required.
- **Other nationalities:** Contact your home country's civil registry or your country's embassy in Vietnam for the correct document and process.

---

## Document Requirements: Vietnamese Citizen

| Document | Notes |
|---|---|
| **CCCD (National ID card)** | Must be current and valid |
| **Household registration book (Ho Khau)** | Or digital household registration confirmation |
| **Birth certificate** | Vietnamese-issued |
| **Certificate of marital status** | Issued by local ward People's Committee confirming they are legally single |
| **Health certificate** | From a licensed hospital |
| **Photos** | Passport-style |

---

## Document Translation and Apostille Requirements

All foreign documents must be:

1. **Apostilled** in the country of origin (for countries in the Hague Apostille Convention) OR notarized through the Vietnamese Embassy in your home country (for non-Hague countries)
2. **Translated into Vietnamese** by a licensed translation company and notarized in Vietnam

**Common Hague Convention countries:** UK, USA, Australia, most European countries, etc. Check the official Hague Conference website for the full list.

**Translation note:** Do not use online translation services or personal translators for official documents. Use a licensed translation company (Cong ty dich thuat co phep) that can provide notarized translations. In HCMC and Hanoi, there are many reliable services; fees typically $20-60 per document.

---

## Costs

### Official Fees

| Item | Approximate Cost |
|---|---|
| Marriage registration fee (provincial) | VND 500,000 to 2,000,000 (~$20-80) |
| Health certificate (per person) | ~$30-80 |
| Document translation (per document) | $20-60 |
| Notarization (per document) | $5-20 |

### External Document Costs

| Item | Approximate Cost |
|---|---|
| CNI / Marital status certificate (from home country) | $50-200 depending on country |
| Apostille fees (home country) | $25-80 per document |
| Postage/courier (if getting documents from abroad) | $30-100 |

**Agent fees** if using a professional service to manage the process: typically $400-800.

**Total realistic cost:** $500-1,500 all-in depending on nationality and number of documents needing apostille.

---

## Timeline

| Phase | Duration |
|---|---|
| Obtaining documents from home country (CNI, birth cert, apostilles) | 2-6 weeks |
| Translation and notarization in Vietnam | 1 week |
| Department of Justice processing | 15-20 business days |
| **Total from start to certificate** | **6-10 weeks** |

The main variable is how quickly you can obtain documents from your home country, particularly the Certificate of No Impediment.

---

## After Registration: Getting Your Vietnamese Marriage Certificate Recognized Abroad

The Vietnamese Marriage Registration Certificate is a Vietnamese legal document. To use it in your home country, you will typically need to:

1. **Obtain an apostille from Vietnam** for the marriage certificate (through Vietnam's Ministry of Foreign Affairs, Consular Department or their provincial offices). Cost: minimal.
2. **Have it translated** into your home country's language by a certified translator
3. **Register or present it** to your home country's civil registry or relevant authority

**UK:** Register with the General Register Office; you will need an apostille and certified translation.

**USA:** State-level civil authorities vary; generally requires apostille and certified translation. Some states require additional notarization.

**Australia:** Register with the relevant state/territory registry.

Confirm current requirements with your home country's consulate or civil registry as processes change.

---

## Getting Married: The Wedding Itself

Registration at the People's Committee or Department of Justice is the legal act. The ceremony is separate.

Many couples:
1. **Legally register** at the Department of Justice (quiet, official, with required witnesses)
2. **Hold a wedding ceremony separately**: traditional Vietnamese wedding banquet, Western ceremony, beach ceremony, or any combination

Vietnamese traditional weddings typically involve a formal engagement ceremony (le an hoi) where the groom's family visits the bride's family, and a wedding banquet with many guests. These are cultural traditions, not legal requirements.

---

## Same-Sex Marriage in Vietnam

As of 2026, Vietnam does not legally recognize same-sex marriage. The National Assembly removed criminal penalties for same-sex ceremonies in 2015, but no legislation for legal recognition has passed. Same-sex partners cannot register a marriage at the Department of Justice.`,
  },

  'driving-vietnam': {
    slug: 'driving-vietnam',
    title: 'Driving in Vietnam: Licenses, Car Rental, and Converting Your Foreign License (2027)',
    metaTitle: 'Driving in Vietnam for Foreigners',
    subtitle: 'Can you drive in Vietnam on your foreign license, how to convert it, renting a car, and motorbike rules',
    excerpt: "Can you drive in Vietnam on a US, UK, or international license? The answer is more complicated than most guides suggest. This page covers what is legally required, how to convert your foreign license, and everything you need to know about renting a car or motorbike in Vietnam.",
    author: 'Vietnam Launchpad',
    date: '2026-02-01',
    lastUpdated: '2026-04-01',
    readTime: '12 min read',
    category: 'Daily Life',
    ctaTitle: 'Need to Convert Your Foreign Driving License?',
    ctaBody: "Vietnam Launchpad handles driving license conversion for foreign nationals, from document preparation to submission at the Department of Transport. We manage the process so you have a legal Vietnamese license quickly.",
    ctaLink: '/services/drivers-license',
    ctaLinkText: 'Start License Conversion',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question',
    faqs: [
      { q: 'Can I get a Vietnamese driver\'s license without a TRC?', a: 'Yes. A TRC is not strictly required to convert a foreign driver\'s license to a Vietnamese one. A valid Vietnamese visa is sufficient. However, if your visa expires before the license validity period, your license may be tied to your visa duration. For long-term residents, having a TRC makes the process smoother and the license is typically issued for the full standard validity.' },
      { q: 'Can you obtain a Vietnamese driver\'s license without a TRC?', a: 'Yes, you can apply with any valid Vietnamese visa. A TRC is recommended but not legally required. Present your passport, valid visa, foreign license, certified Vietnamese translation of your license, health certificate, and residence registration (Tam Tru). Processing takes 5-15 business days.' },
      { q: 'How do I translate my foreign driver\'s license for Vietnam?', a: 'Your foreign driver\'s license must be translated into Vietnamese by a certified translator. You submit both the original license and the certified Vietnamese translation together as part of your conversion application. The translation does not need to be apostilled. Only your identity documents do.' },
      { q: 'How do I convert a US driver\'s license to a Vietnamese license?', a: 'US licenses can be converted without re-sitting a driving test. You need: your US license, a certified Vietnamese translation of it, your passport, valid Vietnamese visa or TRC, health certificate, Tam Tru (temporary residence registration), and 2 passport photos. Submit at the Department of Transport (So Giao thong Van tai) in your province. Processing takes 5-15 business days.' },
      { q: 'Can I drive in Vietnam with an International Driving Permit (IDP)?', a: 'Yes, for short-term visitors. An IDP combined with your home country license is valid for driving in Vietnam. However, IDPs are not accepted for motorbikes over 50cc. For longer stays or motorbike riding, you should convert to a Vietnamese license.' },
    ],
    content: `## Renting a Car in Vietnam

Renting a car in Vietnam as a foreigner is straightforward, but there are important things to understand before you book.

### What You Need to Rent a Car

**Requirement 1: A valid driver's license**

To rent a car legally in Vietnam, you need either:
- A valid Vietnamese driving license
- A valid International Driving Permit (IDP) accompanied by your home country's driving license

Your home country's license **alone** is not sufficient to rent from legitimate car rental companies. You need the IDP paired with your domestic license.

**Requirement 2: Valid passport and visa**

**Requirement 3: Age minimum**

Most rental companies require drivers to be 21-25+ years old. Confirm with the specific company.

### International Driving Permit (IDP) for Car Rental

An IDP is an official document that translates your driving license into multiple languages. It is recognized globally under the Geneva Convention on Road Traffic (which Vietnam has signed).

**Where to get an IDP before arriving in Vietnam:**
- **UK:** AA or RAC (approximately 6-10 pounds, issued same-day)
- **USA:** AAA or AATA (approximately $20, requires existing US license)
- **Australia:** NRMA, RACQ, RAA and other state motoring clubs (~$35)
- **Canada:** CAA
- Most national motoring associations in other countries issue IDPs

An IDP is valid for 1 year from issue. Get one before you travel. They cannot be obtained in Vietnam.

**Important:** The IDP must be used together with your original home country license. The IDP alone is not valid.

### Renting With a Driver

A popular alternative to self-driving is hiring a **car with driver**. This is common, affordable, and practical given Vietnam's traffic conditions:

- Day rental with driver (HCMC): $40-80/day depending on car type and distance
- Intercity with driver (e.g., HCMC to Da Nang): $80-150+ per day
- Airport transfers: $10-30 depending on distance and car type

For most tourists and short-term visitors, a car with driver makes more practical sense than self-driving, particularly in cities where traffic and navigation are challenging.

### Car Rental Companies in Vietnam

**International brands with Vietnam operations:**
- Avis Vietnam
- Europcar Vietnam
- Budget Vietnam

**Local rental companies** (often better value):
- Vinasun Car Rental
- Taxi and car rental services through your hotel
- Grab (GrabCar) for shorter trips without full-day rental

**Apps:** For flexible car hire by the hour or day, Xanh SM (the VinFast EV ride-hail service) has expanded car options.

### Self-Drive Road Trip Considerations

Self-drive road trips are possible and popular on routes like the Hai Van Pass (Da Nang to Hue) or the Ha Giang Loop. However:

- **Traffic in cities is intense**: HCMC and Hanoi traffic is not recommended for first-time drivers in Vietnam
- **Road rules are different**: Vietnamese driving culture has its own logic; expect more assertive merging and horn use than Western drivers may be used to
- **Insurance:** Confirm your rental car has comprehensive insurance and understand the excess amount before driving
- **Toll roads:** Major highways use electronic tolls and cash toll plazas. Have small VND notes available

---

## Can You Drive in Vietnam with a US License?

**The short answer:** You cannot legally drive in Vietnam on a US license alone. A US driver's license by itself is not recognized for driving on Vietnamese roads.

**What works legally:**
- A valid **International Driving Permit (IDP)** issued in the USA (from AAA or AATA) **plus** your original US license (this combination is legally recognized for car driving)
- A Vietnamese driving license (obtained by conversion, see below)

**What does NOT work:**
- A US state-issued driving license alone
- An IDP alone without the US license

**For motorbikes:** The IDP covers car categories. For motorbike/scooter driving, you technically need a Vietnamese license or an IDP that specifically covers motorcycle categories (check your IDP class when applying).

**Practical reality vs legal requirement:** Many tourists ride rented motorbikes in Vietnam on foreign licenses or no license at all. This is common but illegal, voids most rental insurance, and would cause serious complications if you were in an accident. This guide covers the legal position. What you do with that information is your choice.

---

## Can You Drive in Vietnam with a UK License?

**The same rules apply as for a US license:** A UK driving license alone is not valid in Vietnam.

**What works legally:**
- A valid **International Driving Permit** issued in the UK (from AA or RAC) **plus** your original UK license
- A Vietnamese driving license

**UK-specific note on IDP type:** The UK now issues two types of IDP:
1. **1949 IDP** (valid in countries that signed the 1949 Geneva Convention): valid in Vietnam
2. **1968 IDP** (valid in countries that signed the 1968 Vienna Convention): Vietnam signed the 1968 convention but also accepts the 1949 IDP

Get the **1949 IDP** from the AA or RAC (6 pounds). This is the relevant one for Vietnam. You can hold both if unsure.

---

## Converting Your Foreign Driving License to a Vietnamese License

If you are living in Vietnam long-term, converting your foreign license to a Vietnamese one is the cleanest solution. It removes the IDP dependency and gives you a Vietnamese license that is valid without expiry concerns.

### Who Can Convert?

You must have:
- A valid foreign driving license from your home country
- A valid Vietnamese visa or residency permit (TRC or valid stamp)
- A residence registration in Vietnam (Tam Tru)

License conversion is handled by the **Department of Transport** (So Giao Thong Van Tai) in the province where you are registered.

### Conversion vs. Examination

**Conversion (Doi bang lai):** For licenses from countries that have a bilateral agreement with Vietnam: you exchange your foreign license for a Vietnamese one without sitting a test. Countries with bilateral agreements include: USA, UK, Australia, most European countries, Japan, South Korea, and others.

**Examination:** If your country does not have a bilateral agreement, you may need to sit the Vietnamese driving test in addition to document conversion.

**Practical step:** Check with the provincial Department of Transport whether your country qualifies for direct conversion or requires an exam. The list of eligible countries expands periodically.

### Documents Required for License Conversion

| Document | Notes |
|---|---|
| Original foreign driving license | Must be valid |
| Certified translation of the license | Into Vietnamese, by a licensed translation company |
| Passport (original + copies) | |
| Valid Vietnam visa / TRC | Proof of legal stay |
| Temporary residence registration (Tam Tru) | CT01 form registered at local ward police |
| Health certificate | Confirming fitness to drive; from a licensed hospital |
| Application form | Provided by the Department of Transport |
| Photos | Passport-style, specific size |
| Apostille/notarization of license | Some provinces require this (confirm locally) |

### License Conversion Process

1. **Prepare documents** (including translation and health certificate): approximately 1-2 weeks
2. **Submit at the Department of Transport** in your province
3. **Processing time:** 5-15 business days
4. **Collect your Vietnamese license**

**Cost:** Official fees approximately VND 135,000-200,000 (under $10). Translation and health certificate add another $50-100. Agent fees if using a service: $150-300.

### What Category of License?

Vietnamese licenses use category codes:

| Category | Vehicle Type |
|---|---|
| A1 | Motorbike 50-175cc |
| A2 | Motorbike over 175cc; 3-wheel motor vehicles |
| B1 | Car up to 9 seats (automatic; cannot drive commercially) |
| B2 | Car up to 9 seats (manual; can drive commercially) |
| C | Truck up to 3.5 tons |
| D, E, F | Larger vehicles |

If your foreign license covers a car, you will typically convert to B1 or B2 depending on your license specifics. If you also want a motorbike license and your foreign license covers motorcycles, that can usually be converted too.

---

## Motorbike Rules for Foreigners

Motorbikes (xe may) are the primary transport mode in Vietnam and many expats ride them daily.

### Legal Requirements to Ride a Motorbike

- **Under 50cc (xe may dien, electric scooters):** No license required in Vietnam (though rules for electric bicycles vs scooters are evolving, confirm current rules)
- **50cc-175cc (A1):** Requires Vietnamese A1 license or equivalent
- **Over 175cc (A2):** Requires Vietnamese A2 license

**IDP for motorbikes:** IDPs typically include motorcycle categories if your home license covers motorcycles. Check the category listed on your IDP when applying in your home country.

### Renting a Motorbike

Motorbike rentals are available everywhere in Vietnam for $5-15/day for a standard semi-automatic or manual bike, or $20-40/day for larger bikes.

**What rental shops check:** Practically speaking, most motorbike rental shops in tourist areas do not check for licenses at all. This is the reality on the ground. However, your rental agreement terms and any insurance coverage may require a valid license.

**Traffic police (CSGT):** Traffic police checkpoints do occur and do check licenses. Being caught riding without a valid license can result in fines (VND 800,000-1,200,000 for unlicensed riding) and potentially having the motorbike impounded.

---

## Traffic Laws and Road Safety

Key rules for driving/riding in Vietnam:

| Rule | Detail |
|---|---|
| **Drive on the right** | Vietnam drives on the right side of the road |
| **Helmet required** | Mandatory for motorbikes; fines for non-compliance |
| **No drink driving** | Zero tolerance policy with heavy fines |
| **Headlights** | Must be on at all times when riding a motorbike, even in daylight |
| **Traffic signals** | Treated as guidance in practice. Be observant, not just compliant |

**Road safety reality:** Vietnam has a high road fatality rate. Traffic, particularly in cities, requires constant awareness. Take time to observe local traffic patterns before riding independently. Start with quieter streets and build up.

---

## Driving in Vietnam: Practical Tips

1. **Start on a scooter, not a motorbike** if you are new. Automatics (xe tay ga) are much easier in city traffic
2. **Use Grab** for city travel while you get oriented. It is cheap and removes driving stress
3. **Get an IDP before you arrive**: you cannot get one in Vietnam
4. **Convert your license if staying more than 3-6 months**: the legal certainty is worth the paperwork
5. **Buy a decent helmet**: cheap helmets are common but do not provide adequate protection; invest $30-60 in a quality helmet
6. **Get motor insurance**: third-party motor insurance is mandatory and cheap (~$10-20/year for a motorbike)
7. **Register your motorbike** if buying one: always transfer the ownership registration (giay to xe) properly when buying second-hand`,
  },

  'divorce-vietnam': {
    slug: 'divorce-vietnam',
    title: 'Divorce in Vietnam: Complete Guide for Foreigners (2027)',
    metaTitle: 'Divorce in Vietnam for Foreigners',
    subtitle: 'Mutual vs one-sided divorce, court process, asset division, child custody, and what happens to your TRC',
    excerpt: "Vietnam recognises two types of divorce: mutual (both parties agree) and one-sided (contested). This guide covers both processes in full: documents, courts, timelines, costs, and the immigration consequences for foreign nationals.",
    author: 'Vietnam Launchpad',
    date: '2026-04-11',
    lastUpdated: '2026-04-11',
    readTime: '14 min read',
    category: 'Daily Life',
    ctaTitle: 'Going Through a Divorce in Vietnam?',
    ctaBody: 'Our consultants can guide you through the process, prepare your documents, and advise on the immigration implications for your residency status.',
    ctaLink: '/services/consultation',
    ctaLinkText: 'Book a Consultation',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question',
    content: `## Divorce Law in Vietnam: The Basics

Divorce in Vietnam is governed by the **Law on Marriage and Family 2014** (Luật Hôn nhân và Gia đình 2014) and procedurally by the **Code of Civil Procedure 2015**. Vietnamese family law applies to marriages registered in Vietnam, including marriages between a Vietnamese citizen and a foreign national.

Vietnam recognises two distinct types of divorce:

| Type | Vietnamese term | What it means |
|---|---|---|
| **Mutual divorce** | Thuận tình ly hôn | Both parties agree to end the marriage and agree on terms |
| **One-sided divorce** | Đơn phương ly hôn | One party petitions the court; the other does not consent or parties cannot agree on terms |

The type of divorce dramatically affects the timeline, cost, and complexity of the process. Mutual divorce is significantly faster and cheaper. One-sided divorce can take a year or more and requires substantiating grounds before the court.

---

## Who Can File for Divorce in Vietnam?

Either spouse may petition for divorce. For marriages involving a foreign national, Vietnamese courts have jurisdiction when:

- The marriage was registered in Vietnam
- One or both parties currently reside in Vietnam
- The case involves property or children in Vietnam

**Where to file:**
- The **District People's Court (Tòa án nhân dân cấp huyện)** handles most divorce cases, including those involving foreigners
- If the case involves significant cross-border elements or high-value assets, it may be referred to the **Provincial People's Court**
- File in the district where the **defendant (respondent)** resides, or where the parties agree

---

## Mutual Divorce (Thuận tình ly hôn)

### What "Mutual" Requires

Mutual divorce is not simply both parties wanting to divorce. To qualify, both parties must agree on **all three** of the following:

1. **The divorce itself**: both want to end the marriage
2. **Child custody, living arrangements, and financial support** for any minor children
3. **Division of jointly-owned assets and debts**

If there is disagreement on any of these points, even if both want the divorce, the court will not grant a mutual divorce. It becomes contested.

---

### Mutual Divorce: Step-by-Step Process

**Step 1: Mediation (Hòa giải)**
Vietnamese law requires the court to attempt mediation before granting any divorce. For mutual divorces, this is usually a formality if both parties clearly want to proceed. The court schedules a mediation session. Both parties must attend. If mediation fails (which it typically does when both genuinely want to divorce), the court proceeds with the divorce petition.

**Step 2: Submit the Divorce Petition**
File a joint divorce petition at the District People's Court. The petition must include:
- A statement confirming mutual agreement
- The agreed child custody and support arrangements (if children are involved)
- The agreed asset division plan

**Step 3: Court Review and Hearing**
The court reviews the submission, conducts the mediation session, and then holds a hearing. For genuine mutual divorces with no contested issues, this process is relatively straightforward.

**Step 4: Divorce Decision Issued**
The court issues a **Divorce Decision (Quyết định ly hôn)**, not a "decree" as in some Western systems. This is the legally binding document dissolving the marriage.

---

### Mutual Divorce: Documents Required

**Both parties must provide:**

| Document | Notes |
|---|---|
| Original Marriage Certificate | Vietnamese-registered certificate; or foreign certificate + apostille + Vietnamese translation if registered abroad |
| Passport / National ID | Vietnamese party: CCCD. Foreign party: passport |
| Household registration (Ho Khau) | Vietnamese party |
| Birth certificates of children | If children under 18 are involved |
| Property documents | Title certificates (Pink Book), vehicle registrations, bank statements for any jointly-held assets |
| Joint divorce petition | Drafted and signed by both parties |
| Written asset division agreement | Signed by both |
| Written child custody agreement | Signed by both, if applicable |

**For the foreign party specifically:**
- Passport (original + certified copy)
- Any foreign documents must be translated into Vietnamese by a certified translator and notarised

---

### Mutual Divorce: Timeline and Costs

| Phase | Duration |
|---|---|
| Document preparation | 1-2 weeks |
| Court filing to mediation session | 2-4 weeks |
| Mediation to hearing | 2-4 weeks |
| Hearing to decision issuance | 1-2 weeks |
| **Total** | **6-12 weeks typical** |

**Official court fees:**
- Court filing fee: VND 300,000 to 500,000 (approximately $12-20)
- Property-related fees: 0-0.5% of disputed property value (if any)

**Professional fees** (if using a consultant or lawyer): $300-800 typically for a straightforward mutual divorce.

---

## One-Sided Divorce (Đơn phương ly hôn)

### Grounds for One-Sided Divorce

Vietnamese courts do not grant divorce simply because one party wants it. The petitioning party must establish legal grounds. The Law on Marriage and Family 2014 specifies the following accepted grounds:

**Article 56 grounds:**

1. **Domestic violence, abuse, or serious mistreatment**: physical, psychological, or economic abuse of the petitioning spouse or children
2. **Serious violation of marriage obligations**: adultery, abandonment, failure to contribute to family finances
3. **The marriage has effectively broken down** and reconciliation is impossible, the most commonly relied-upon ground; requires demonstrating prolonged estrangement, incompatibility, or inability to fulfil the purposes of marriage
4. **One spouse has been declared missing** by a court for 2+ years
5. **One spouse is serving a prison sentence** for a serious offence
6. **One spouse has a drug addiction or serious communicable disease** that seriously affects the other party and family

In practice, **"marriage has effectively broken down"** is the most frequently used ground. Courts assess this based on the history of the relationship, any prior separation, attempts at reconciliation, and whether the marriage can be said to still fulfil its legal purpose.

---

### One-Sided Divorce: Step-by-Step Process

**Step 1: File the Petition**
The petitioning party files a unilateral divorce petition at the District People's Court, supported by evidence of the grounds relied upon.

**Step 2: Court Acceptance and Service**
The court reviews the petition, assesses jurisdiction, and formally accepts the case. The respondent (other spouse) is officially served with notice of the proceedings.

**Step 3: Mediation (Mandatory)**
The court schedules one or more mandatory mediation sessions. Unlike mutual divorce, these are substantive: the court actively tries to reconcile the parties. If mediation results in reconciliation, the case is withdrawn. If mediation fails, the court proceeds to hearing.

**In practice:** Courts typically schedule 2-3 mediation sessions over several months before a contested case proceeds to full hearing.

**Step 4: Hearing and Evidence**
A full court hearing is held. Both parties may present evidence, witnesses, and arguments. Legal representation is strongly recommended at this stage.

**Step 5: Judgment**
The court issues a **Divorce Judgment (Bản án ly hôn)**. Either party may appeal to the Provincial Court within 15 days of receiving the judgment.

---

### One-Sided Divorce: Documents Required

In addition to the standard documents listed for mutual divorce, one-sided divorce requires:

| Document | Notes |
|---|---|
| Divorce petition | Unilateral, setting out the grounds |
| Evidence supporting grounds | Police reports (for domestic violence), medical records, witness statements, communication records, financial records, depending on the ground relied upon |
| Evidence of marriage breakdown | Proof of separation, prior failed reconciliation attempts, any existing informal agreements |
| Evidence of asset ownership | Required for asset division determination |

For **domestic violence grounds:** A report filed with the local ward police (Cong an phuong) or a medical report documenting injuries significantly strengthens the case.

---

### One-Sided Divorce: Timeline and Costs

| Phase | Duration |
|---|---|
| Document preparation and filing | 2-4 weeks |
| Court acceptance and service to respondent | 2-4 weeks |
| Mediation sessions (typically 2-3) | 2-4 months |
| Hearing preparation | 1-2 months |
| Hearing to judgment | 2-4 weeks |
| Appeal period | 15 days from receipt of judgment |
| **Total (no appeal)** | **6-12 months typical** |
| **Total (with appeal)** | **12-24+ months** |

**Official court fees:**
- Filing fee: VND 300,000 to 500,000
- Property dispute fees: 0-0.5% of disputed assets

**Legal fees** (lawyer or consultant): $800-3,000+ depending on complexity and whether the case is appealed.

---

## Asset Division

### The Default Rule: Equal Split of Marital Property

Under Vietnamese law, assets acquired during the marriage are presumed to be **joint marital property (tài sản chung)** and are divided equally between the parties on divorce, unless:

- The parties reach a written agreement on a different division
- One party can prove that an asset is **separate property (tài sản riêng)**, i.e., owned before the marriage or received as a gift or inheritance specifically to one party during the marriage

### What Counts as Marital Property

- Income earned by either spouse during the marriage
- Property purchased with marital income
- Business profits generated during the marriage
- Property not proven to be separate

### What Is Separate Property

- Assets owned by either party before the marriage (requires documentation)
- Gifts or inheritances given specifically to one spouse (not the couple) during the marriage
- Assets the parties agreed in writing to keep separate

**Practical issue for foreigners:** Proving separate property requires clear documentation: bank records, purchase contracts, inheritance documents. Without documentation, Vietnamese courts presume marital property.

### Property Outside Vietnam

Vietnamese courts can rule on the division of property inside Vietnam. For assets abroad (property, bank accounts, pensions), enforcement depends on the laws of the country where the asset is held. A Vietnamese court ruling on foreign assets may need separate enforcement proceedings abroad.

---

## Child Custody

### General Principles

Vietnamese courts apply the **best interest of the child** standard. Factors considered include:

- Each parent's living conditions and financial situation
- The parent's ability to care for and support the child
- The child's existing relationship and attachment to each parent
- The child's own wishes (given weight as the child gets older)

### Age Guidelines (Not Absolute Rules)

| Child's age | General approach |
|---|---|
| Under 36 months | Typically placed with the mother, unless the mother is unable to care for the child |
| 36 months to 7 years | Court determines based on best interest; living situation and stability weighted heavily |
| 7 years and above | Child's preference is actively considered |

These are guidelines, not hard rules. Courts can and do deviate based on the specific circumstances.

### Non-Custodial Parent's Rights

The parent without primary custody retains the right to regular contact with the child. The divorce decision or judgment will specify:

- Visiting schedule and arrangements
- Financial support obligations (child support)
- How education and healthcare decisions are made

---

## Impact on Your TRC and Immigration Status

This is one of the most important practical consequences of divorce for foreign nationals in Vietnam.

### If Your TRC Is Based on Marriage

A **marriage-based TRC** derives its validity from the existence of the marriage. When the Vietnamese court issues the divorce decision, your legal basis for that TRC disappears.

**What you need to do:**
- Notify Vietnam's Department of Immigration (in practice, this happens automatically as courts report to immigration)
- Either transition to a new TRC basis (work permit route, investment route) **before** the divorce is finalised if possible, or
- Apply for a new visa/status within the grace period after divorce

**Grace period:** There is no formally defined statutory grace period, but immigration authorities in practice allow a period of 30-60 days to regularise status. Do not rely on this. Sort your status proactively.

### If You Have a Work Permit or Investment-Based TRC

Your TRC and work permit are independent of your marriage. Divorce does not directly affect them. However, if your spouse's family or connections were relevant to your business or employment, consider any practical impacts.

---

## Foreign Divorces: Recognition in Vietnam

If you were divorced outside Vietnam and need that divorce recognised in Vietnam (for example, to register a new marriage in Vietnam), the foreign divorce decision must be formally recognised by a Vietnamese court.

The process:
1. File a **petition for recognition of foreign civil judgments** at the relevant Provincial People's Court
2. Provide the foreign divorce judgment with apostille and certified Vietnamese translation
3. The court reviews whether recognition is consistent with Vietnamese law and public policy
4. If recognised, the divorce is recorded in Vietnam's civil registry

This process takes approximately 3-6 months.

---

## Getting a Vietnamese Divorce Recognised Abroad

To use your Vietnamese divorce judgment in your home country:

1. Obtain an **apostille** for the Vietnamese divorce judgment through Vietnam's Ministry of Justice or Ministry of Foreign Affairs Consular Department
2. Have it translated into your home country's language by a certified translator
3. Register or present it to your home country's civil registry or relevant court

Requirements vary significantly by country. Contact your home country's consulate or embassy in Vietnam for current specific requirements.

---

## Frequently Asked Questions

**Can I get divorced in Vietnam if I was married abroad?**
Vietnamese courts have jurisdiction over divorces involving a Vietnamese citizen resident in Vietnam regardless of where the marriage was registered. If neither party is Vietnamese but you reside in Vietnam, the courts can also take jurisdiction. In practice, some cross-border cases are complex. Get legal advice on jurisdiction early.

**Do both parties have to be in Vietnam for the divorce?**
For the court proceedings, both parties need to participate, in person or through a legally-appointed representative (Power of Attorney). If one party is abroad, they can appoint a Vietnamese lawyer as their representative, but requirements vary by case and court. Confirm with your lawyer.

**Can I get divorced if I can't find my spouse?**
If your spouse is absent and their whereabouts are unknown, you can petition the court for a declaration of **missing person** status after 2 years. This can then form the basis for a one-sided divorce petition.

**What happens to a joint tenancy or property held in both names?**
Jointly-held property (with both names on the Pink Book) is treated as marital property and subject to the 50/50 default division unless an agreement is reached. If a foreign national holds a 50-year leasehold, the remaining lease term is what is divided.

**Does divorce affect my children's Vietnamese citizenship?**
No. Children born to a Vietnamese parent retain Vietnamese citizenship regardless of the parents' divorce or the foreign parent's immigration status.

**How long do I have to wait to remarry in Vietnam after divorce?**
There is no waiting period under Vietnamese law once the divorce decision is final. However, you will need your divorce judgment (with apostille if used abroad) to apply for a new marriage registration.

---

*Last updated: April 2026. Vietnamese family law and court procedures are subject to change. This guide is for informational purposes only and does not constitute legal advice. For your specific circumstances, consult a Vietnamese family lawyer or contact our team.*`,
  },

  'property-registration': {
    slug: 'property-registration',
    title: 'Vietnam Property Registration: Red Book, Pink Book, and How Title Works (2027)',
    metaTitle: 'Vietnam Property Registration Guide',
    subtitle: 'What the property documents actually are, how registration works step by step, and what foreign owners need to do differently',
    excerpt: "Vietnam property title is recorded in a certificate called the Pink Book (Sổ Hồng). This guide explains what it is, the difference from the old Red Book, the full registration process, required documents, costs, and what foreigners need to do differently.",
    author: 'Vietnam Launchpad',
    date: '2026-04-11',
    lastUpdated: '2026-11-24',
    readTime: '10 min read',
    category: 'Housing & Real Estate',
    ctaTitle: 'Need Help Registering Property in Vietnam?',
    ctaBody: 'Our property registration service handles the full title certificate process for foreign owners: document preparation, notarisation, submission, and follow-up through to Pink Book issuance.',
    ctaLink: '/services/property-registration',
    ctaLinkText: 'View Property Registration Service',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a Consultation',
    content: `## What Is Property Registration in Vietnam?

When you purchase property in Vietnam, or when ownership of property changes for any reason, that transaction must be officially registered with the state. The result of a completed registration is a **Certificate of Land Use Right and House Ownership** (Giay Chung Nhan Quyen Su Dung Dat, Quyen So Huu Nha O Va Tai San Khac Gan Lien Voi Dat), issued in your name.

This certificate is what people commonly call the **Pink Book** (Sổ Hồng). It is the single most important document in Vietnamese real estate and the only document that proves legal ownership.

Without a properly registered Pink Book in your name, you do not legally own the property, even if you have paid in full and moved in.

---

## Red Book vs Pink Book: What Is the Difference?

This is one of the most common questions about Vietnamese property documents, and the answer is mostly historical.

**Red Book (Sổ Đỏ)**
The Red Book was Vietnam's original land title certificate, introduced in the 1990s under earlier land legislation. It was specifically a **Certificate of Land Use Right**: it covered the land only, not the structures built on it. The physical booklet had a red cover, hence the name.

**Pink Book (Sổ Hồng)**
From 2009 onward, Vietnam introduced a unified certificate covering both land use rights and house/building ownership on a single document. The new booklet had a pink/burgundy cover. This is now the standard title document for all property in Vietnam.

**What this means today:**
- All new property registrations issue a Pink Book
- Existing Red Books are still legally valid and have not been cancelled
- Many Vietnamese people and agents still use "Red Book" and "Pink Book" interchangeably in casual conversation
- If someone refers to a property's "Red Book" they typically just mean its title certificate. Confirm the actual document they have

**Practical check:** When buying a property, always confirm the title certificate (whether called Red Book or Pink Book) exists, is in the seller's name, and has no encumbrances (liens, mortgages, disputes). This is the essential first step in any purchase due diligence.

---

## What the Pink Book Contains

A valid Pink Book includes:

- **Owner name(s):** The individual or organisation legally holding the title
- **Land plot number and map sheet:** The cadastral reference identifying the specific plot
- **Land area:** Total area in square metres
- **Land use purpose:** Residential, agricultural, commercial, etc.
- **Land use term:** Permanent (for Vietnamese citizens on residential land) or fixed-term (50 years for foreigners, long-term leases for some commercial uses)
- **House/building details:** Floor area, number of storeys, construction year
- **Changes and endorsements:** Any registered mortgages, transfers, or updates are noted in the back pages

Each province issues its own Pink Books, administered by the local Department of Natural Resources and Environment (DONRE, or So Tai Nguyen va Moi Truong).

---

## The Property Registration Process

### For Vietnamese Buyers (Standard Process)

**Step 1: Notarise the Sale and Purchase Agreement**
The sale and purchase contract must be notarised at a registered notary office (Van Phong Cong Chung). Both parties must be present or represented by a notarised power of attorney.

**Step 2: Pay Registration Tax and Fees**
- **Registration tax:** 0.5% of the property value (as assessed by the authorities, not necessarily the sale price)
- **Notary fee:** Varies by property value, typically 0.1% capped at certain limits
- **Land registration fee:** Fixed administrative charge, varies by province (typically 100,000-500,000 VND)

**Step 3: Submit the Registration Dossier**
The completed dossier is submitted to the District Land Registration Office (Van Phong Dang Ky Dat Dai) or the provincial DONRE. The dossier includes:
- Notarised sale and purchase agreement
- Seller's original Pink Book
- Copies of both parties' ID/passport and household registration (Ho Khau) if applicable
- Tax payment receipts
- Completed application form (Mau Don De Nghi)

**Step 4: Processing and Issuance**
The authorities review the dossier, update the cadastral records, and issue a new Pink Book in the buyer's name. **Standard processing time: 15-30 working days.** In practice, many registrations take longer due to backlogs.

---

### For Foreign Buyers (Additional Requirements)

Foreigners purchasing property in Vietnam go through the same basic process but with additional document requirements and different land use terms.

**Additional documents required:**
- Valid passport (original and certified copy)
- Entry visa or TRC (original and copy)
- If purchasing through a company: company registration documents, legal representative identification
- Vietnamese-language translations of all foreign-language documents, notarised in Vietnam

**Key differences for foreign owners:**
- Land use term is **50 years** (not permanent as for Vietnamese citizens)
- The Pink Book will show the 50-year expiry date
- Renewal requires reapplication at least 3 months before expiry
- Some restricted zones are not available to foreign buyers. The DONRE will flag this during review

**Changes from 1 July 2027:** The amended Housing Law, passed on 21 November 2026, takes effect on 1 July 2027. Press reports of the passed law say a foreign owner's certificate will not be attached to land use rights. The ownership term is 50 years from the date the certificate is issued, with one extension of up to 50 years. The gazetted text has not yet been published, so check the final wording before relying on this. Our post on the [amended Housing Law](/blog/vietnam-airbnb-apartment-rental-law-2027) covers what is confirmed so far.

**One critical note:** The Pink Book application for a foreign buyer must clearly identify the buyer as a foreign national and the land use term as 50-year fixed. Applications that attempt to obscure foreign ownership are illegal and result in the Pink Book being invalid.

---

## Required Documents Summary

| Document | Vietnamese Buyer | Foreign Buyer |
|---|---|---|
| Notarised sale and purchase agreement | Required | Required |
| Seller's original Pink Book | Required | Required |
| Buyer ID (CCCD/CMND or passport) | Required | Passport + certified copy |
| Tax payment receipt | Required | Required |
| Application form | Required | Required |
| Visa/TRC copy | Not needed | Required |
| Notarised document translations | Not needed | Required for all foreign docs |
| Power of attorney (if using agent) | Optional | Strongly recommended |

---

## Costs and Timeline

| Item | Approximate Cost |
|---|---|
| Registration tax | 0.5% of assessed property value |
| Notary fee | 0.1% of property value (capped) |
| Land registration fee | 100,000-500,000 VND |
| Translation and notarisation (foreigners) | 1,000,000-3,000,000 VND |
| Agent / professional service fee | 5,000,000-20,000,000 VND depending on complexity |

**Timeline:** 15-30 working days for a straightforward residential registration. Complex cases (disputed title, missing documents, foreign buyer in a new development) can take longer.

---

## Common Problems and How to Avoid Them

**1. The seller's Pink Book has a mortgage registered against it**
Always run a title search before signing anything. A bank-held mortgage must be discharged before or simultaneously with the sale. Do not rely on the seller's verbal assurance that it has been cleared.

**2. The property area on the Pink Book differs from what was sold**
Discrepancies between actual area and registered area are common, especially in older properties. Resolve this before purchase. It requires a cadastral survey and correction, which takes time and adds cost.

**3. Missing or incorrect household registration (Ho Khau)**
For Vietnamese sellers, a discrepancy between the Pink Book name and their current household registration can stall the process. Check this early.

**4. Buying in a development where the master Pink Book has not yet been issued**
Many buyers purchase apartments off-plan or in new developments where the developer has not yet obtained the master title certificate. In these cases, individual Pink Books cannot be issued until the developer completes the process. Before buying, confirm: does the developer have the master Pink Book (or a clear timeline for it)?

**5. The foreign ownership quota is full**
If the 30% foreign quota in an apartment building is exhausted, a foreign buyer cannot register ownership, even if the purchase contract is signed. Check the quota before signing.

---

## After Registration: What to Keep

Once your Pink Book is issued:
- Store the original in a secure location. It is extremely difficult to replace
- Take certified copies for your records
- Notify your insurance provider (if you have property insurance) that the title has been transferred
- If you have a mortgage, the lender will typically hold the original Pink Book as security

---

## How We Can Help

Vietnam Launchpad handles property registration for foreign buyers end-to-end: document preparation, translation and notarisation, submission to the land registry, follow-up with DONRE, and delivery of your completed Pink Book.

Foreign ownership registrations involve more steps and more potential complications than domestic transactions. Having a professional manage the process reduces errors and delays significantly.

[View our Property Registration service →](/services/property-registration)

---

*Last updated: April 2026. Land registration procedures and fees are set provincially and are subject to change. Confirm current requirements with a local professional before transacting.*`,
  },

  'vneid-vietnam-digital-id-foreigners': {
    slug: 'vneid-vietnam-digital-id-foreigners',
    title: 'VNeID: Vietnam\'s Digital ID App (What Foreigners Need to Know)',
    metaTitle: "VNeID: Vietnam's Digital ID App",
    subtitle: 'Register your TRC on Vietnam\'s national digital identity app and stop carrying physical documents',
    excerpt: 'Vietnam is replacing physical ID cards with the VNeID digital identity app. Foreign nationals with a TRC can now register too. Here is what VNeID is, what it is accepted for, and how to get it set up.',
    author: 'Vietnam Launchpad',
    date: '2026-04-11',
    lastUpdated: '2026-04-11',
    readTime: '7 min read',
    category: 'Daily Life',
    ctaTitle: 'Need Help Getting Your TRC First?',
    ctaBody: 'VNeID requires a valid TRC. If you are still in the process of applying, our team can handle the entire TRC application for you.',
    ctaLink: '/services/trc-application',
    ctaLinkText: 'View TRC Service',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question',
    content: `## What VNeID Actually Is

VNeID is an official app developed and managed by the **Ministry of Public Security (Bo Cong an)**. It is not a third-party wallet or convenience app: it is a government-issued identity credential that is legally equivalent to presenting the physical document in most contexts.

When you open VNeID, it displays:
- Your photo
- Your ID number (CCCD number for Vietnamese citizens, TRC number for foreign nationals)
- Your full name, date of birth, and nationality
- Document validity dates
- A real-time QR code that authorities and institutions can scan to verify your identity directly against the Ministry of Public Security database

The QR code refreshes regularly and cannot be screenshotted to impersonate, making it more secure than a physical card in some respects.

---

## Can Foreigners Use VNeID?

**Yes, foreign nationals holding a valid TRC can register for VNeID.**

This was formalised under Circular 17/2024/TT-BCA from the Ministry of Public Security, which extended the VNeID registration framework to foreign nationals with long-term residency in Vietnam. The rollout to foreigners accelerated through 2025 and is now operational across all provinces.

Foreign nationals on shorter-stay visas (tourist, business, e-visa) cannot register for VNeID. You need a valid TRC.

---

## What VNeID Is Accepted For

Once registered, your VNeID can be used in place of your physical TRC for:

**Government services:**
- Police registration (tam tru, tam vang) checks
- Administrative procedures at People's Committees
- Court and notary identification requirements
- Tax authority identification

**Daily life:**
- Hotel and guesthouse check-in (hotels are required to accept VNeID)
- Domestic airport check-in: Vietnam Airlines, VietJet, Bamboo, and Pacific Airlines all accept VNeID boarding
- SIM card registration and replacement
- Some hospital and clinic admissions

**Financial services:**
- Bank account verification and KYC at major Vietnamese banks (Vietcombank, BIDV, Techcombank, and others have integrated VNeID scanning)
- Some insurance providers
- Property transaction identification (increasingly accepted, though some notaries still require physical documents: confirm case by case)

**Important limitation:** VNeID does not replace your passport for international border crossings or for transactions that specifically require your passport (such as certain visa-related processes or consular services).

---

## How to Register for VNeID as a Foreign National

Registration requires an in-person visit. You cannot complete it remotely.

**Step 1: Download the VNeID app**
Available on the App Store (iOS) and Google Play (Android). Search "VNeID". The official app is published by Cuc Canh sat quan ly hanh chinh ve trat tu xa hoi (C06), Ministry of Public Security.

**Step 2: Visit your local police station**
Go to the **ward or district police station (Cong an phuong/quan)** where you are registered as residing (tam tru). Bring:
- Your original TRC card
- Your passport
- Your phone with VNeID installed

**Step 3: Biometric verification**
An officer will verify your identity, scan your TRC and passport, capture a live facial scan linked to your TRC number, and complete the registration on their system.

**Step 4: Activate your account**
You will receive an SMS or in-app notification to activate your account. The process typically takes 1-3 working days after the in-person visit before your digital ID is active in the app.

**Cost:** Free. No government fee for VNeID registration.

---

## VNeID Levels: Level 1 vs Level 2

VNeID has two verification levels, and this matters:

| Level | What it means | What it unlocks |
|---|---|---|
| **Level 1** | Basic identity verified against national database | Most daily-use functions: hotels, transport, basic banking |
| **Level 2** | Full biometric verification with live facial scan linked to chip-based ID | Higher-trust transactions: financial services, notary, government applications |

Foreign nationals registering at a police station are typically issued Level 2 VNeID if their TRC contains a chip (all TRCs issued after 2023 are chip-based). Older TRC holders may be issued Level 1 initially and can upgrade when renewing their TRC.

---

## The Broader Picture: Vietnam's Digital ID Transition

VNeID is part of Vietnam's **National Digital Transformation Programme**, which has set a target of eliminating paper-based processes for most government services by 2026. Alongside VNeID, the government has deployed:

- **VssID**: digital social insurance book
- **VHI**: digital health insurance card
- **The national population database**, which VNeID draws identity data from in real time

The practical consequence for expats: government offices and banks increasingly expect digital verification. Having VNeID set up means fewer trips to bring physical documents and faster processing at most counters.

---

## What VNeID Does Not Replace

A few situations still require your physical documents or passport:
- International travel and border crossings
- Initial TRC applications and renewals (the physical TRC must still be issued)
- Certain notary transactions where some offices have not yet updated their systems
- Consular and embassy transactions
- Employment contracts requiring physical passport copy

---

## Already Have a TRC? Set It Up Now

If you have a valid TRC, there is no good reason to delay VNeID registration. The in-person registration takes under 30 minutes, and the payoff (not needing to carry your physical TRC for most daily interactions) is immediate.

If you are in the process of getting your TRC, add VNeID registration to your to-do list for the week you receive your card.

---

*Published April 2026. VNeID functionality and acceptance continues to expand. Confirm with specific institutions whether they accept VNeID for your particular transaction.*`,
  },
  'golden-visa-vietnam': {
    slug: 'golden-visa-vietnam',
    title: 'Vietnam Golden Visa 2027: What Exists, and What Does Not',
    metaTitle: 'Vietnam Golden Visa: Long Stay Visas',
    subtitle: 'There is no Golden Visa programme. Investor DT visas run to 5 years, and a DT1 residence card can run to 10 years',
    excerpt: 'Vietnam has no official Golden Visa programme in January 2027. This guide sets out the real long-stay routes: investor DT visas and residence cards, expert categories, and the Resolution 59 remote-worker pilot status.',
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'Visas & Residency',
    ctaTitle: 'Ready to Apply for a Long-Stay Visa?',
    ctaBody: 'Our immigration specialists handle the full application process: document preparation, submission, and follow-up with immigration authorities.',
    ctaLink: '/services/trc-application',
    ctaLinkText: 'Apply for Long-Stay Visa',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a Free Consultation',
    content: `## Short Answer: There Is No Golden Visa Programme

As of 1 January 2027, Vietnam has **no official Golden Visa programme** and no Golden Visa application to lodge. Articles that describe a 5-year or 10-year Golden Visa you can buy are mixing up three different things: investor DT visas, Temporary Residence Cards (TRCs), and proposals that have not become an application route.

What does exist is set out below. The longest ordinary investor document is not a 10-year visa. It is a **DT1 Temporary Residence Card, valid for up to 10 years**, for investors who meet the DT1 test.

---

## Investor DT Visas and Residence Cards

Under the Law on Entry, Exit, Transit and Residence of Foreigners, investor categories are coded DT1 to DT4 by contributed capital, with DT1 and DT2 also covering qualifying incentive sectors or areas decided by the Government.

| Category | Contributed capital test | Visa, maximum | Residence card, maximum |
|---|---|---|---|
| DT1 | VND 100 billion or more, or a qualifying incentive sector or area | 5 years | 10 years |
| DT2 | VND 50 billion to under VND 100 billion, or a qualifying encouraged sector | 5 years | 5 years |
| DT3 | VND 3 billion to under VND 50 billion | 3 years | 3 years |
| DT4 | Under VND 3 billion | 1 year | No investor residence card |

These are legal ceilings, not guaranteed terms. The actual term also has to finish at least 30 days before your passport expires, and the immigration authority decides each case.

Two practical points matter:

- **VND 3 billion is the key threshold.** At or above it, DT3 opens a residence card of up to 3 years. Below it, DT4 is a visa of up to 1 year with no investor residence card.
- **A visa, a residence card and permission to work are different things.** If you will also manage or work in the company, check the work permit or exemption position for your actual role under Decree 393/2026/ND-CP, in force since 5 December 2026.

See our [TRC guide](/guides/trc-vietnam) and [company setup guide](/guides/company-setup-vietnam) for how the investment and residence steps fit together.

---

## Experts and High-Tech Talent

Expert and talent routes exist, but they are employer or institution sponsored categories tied to a real role, not a general long-stay visa you can apply for on your own. From 1 July 2026, UD1 and UD2 categories cover high-quality digital technology professionals and their immediate family, with visas of up to 5 years. That is a specialist hire route, not a digital nomad or Golden Visa route.

If a Vietnamese employer is hiring you, the usual path is work permit or exemption first, then the matching visa or residence card. Start with our [working in Vietnam guide](/guides/working-in-vietnam).

---

## Resolution 59 and the Remote-Worker Pilot

Resolution 59/2026/QH16, passed on 21 November 2026, took effect on 1 January 2027 and runs to 31 December 2036. Article 11 provides for a controlled pilot of visa and residence rules for foreigners who work remotely, and for long-stay medical visitors.

That is a framework, not an open application. A draft implementing decree was published for comment in December 2026, proposing stays of up to 12 months, but as of 1 January 2027 no signed decree, income level, fee, start date or application form had been published, and the pilot still needs its own Government decision. Do not plan a move around it yet. Our [2027 visa changes update](/blog/vietnam-visa-changes-2027) tracks the status.

---

## What To Do Instead

- **Investing VND 3 billion or more:** look at DT3 or above, then the residence card.
- **Investing under VND 3 billion:** plan on a DT4 visa of up to 1 year, renewed as needed, and check work permission separately.
- **Employed in Vietnam:** work permit or exemption, then visa or TRC.
- **Married to a Vietnamese citizen:** marriage TRC, up to 3 years.
- **Remote worker with no Vietnam employer:** there is no dedicated visa yet. The 90-day e-visa and visa-free entry rules are unchanged, and working for a foreign employer while in Vietnam still needs case-specific advice.

---

*Last updated 1 January 2027. Visa rules change regularly and category ceilings are not entitlements. Confirm current requirements with a qualified immigration consultant before applying.*`,
  },
  'company-setup-checklist': {
    slug: 'company-setup-checklist',
    title: 'Vietnam Company Setup Checklist 2025: Before and After Incorporation',
    metaTitle: 'Vietnam Company Setup Checklist',
    subtitle: 'A practical pre- and post-incorporation checklist for foreign investors registering a business in Vietnam',
    excerpt: 'Registering a company in Vietnam involves two distinct phases: decisions and preparation before you file, and compliance steps in the first 90 days after registration. This checklist covers both, with timelines and common mistakes to avoid.',
    author: 'Vietnam Launchpad',
    date: '2026-01-15',
    lastUpdated: '2026-04-12',
    readTime: '6 min read',
    category: 'Work & Business',
    ctaTitle: 'Ready to Register Your Vietnam Company?',
    ctaBody: 'We handle the full incorporation process: from business line selection to tax registration and bank account opening. Most companies registered in 2-3 weeks.',
    ctaLink: '/services/company-setup',
    ctaLinkText: 'Start Company Registration',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Ask a Question First',
    content: `## Overview

Incorporating a company in Vietnam is a two-stage process. The first stage is getting your Investment Registration Certificate (IRC) and Enterprise Registration Certificate (ERC) from the Department of Planning and Investment (DPI). The second stage is post-incorporation compliance: a set of steps that must be completed within specific deadlines or face penalties.

This checklist covers both stages.

---

## Part 1: Pre-Incorporation Checklist

Complete these decisions and preparations before submitting your application to the DPI.

### Business Structure
- [ ] Decide on company type: Limited Liability Company (LLC) is most common for small foreign-invested companies; Joint Stock Company (JSC) required if you plan to issue shares or have more than 50 shareholders
- [ ] Confirm whether you need 100% foreign-owned entity or a joint venture with a Vietnamese partner (some business lines require local partnership)
- [ ] Decide on number of legal representatives: most small LLCs designate one

### Business Lines (Conditional)
- [ ] Identify your Vietnam Standard Industrial Classification (VSIC) codes for all intended business activities
- [ ] Check whether any of your business lines are restricted for foreign investment (requires Ministry of Industry and Trade or sector-specific ministry approval)
- [ ] Confirm whether your business lines require a sub-license after incorporation (e.g., food safety, education, logistics, fintech)

### Capital and Ownership
- [ ] Determine charter capital amount: this is the registered investment amount and must be contributed within 90 days of ERC issuance for LLCs (or per schedule for JSCs)
- [ ] Confirm ownership percentages for each foreign and local investor
- [ ] Prepare evidence of capital source if required (bank statements or capital commitment letter)

### Name and Address
- [ ] Choose a Vietnamese company name (must include company type abbreviation, e.g., "Co., Ltd." or "JSC"). Check availability with the DPI's national business registration portal
- [ ] Secure a registered office address in Vietnam, must be a real physical address (virtual office addresses are accepted in most provinces)

### Documents to Prepare
- [ ] Notarized and apostilled passport copies for all foreign investors and legal representatives
- [ ] Completed application forms (Form 01, investment proposal, and supporting forms as required)
- [ ] Draft company charter (articles of association)
- [ ] Power of attorney if an agent is filing on your behalf

---

## Part 2: Post-Incorporation Checklist (First 90 Days)

After receiving your ERC, there are mandatory steps with strict deadlines.

### Immediate (Within 30 Days of ERC)
- [ ] Engrave and register your company seal (con dau), required for signing contracts and official documents
- [ ] Open a corporate bank account at a Vietnamese bank, required to receive charter capital contributions
- [ ] Transfer charter capital into the corporate bank account (must be completed within 90 days of ERC issuance)
- [ ] Display company name and tax ID at registered office address

### Tax and Accounting (Within 30 Days)
- [ ] Register for Value Added Tax (VAT) with the local Tax Department. Choose invoice method (credit method standard for most companies with revenue over VND 1 billion/year)
- [ ] Register for corporate income tax (CIT): standard rate is 20%; preferential rates apply to qualifying sectors
- [ ] Obtain digital tax signature (token) for electronic tax filing, required to file returns and issue e-invoices
- [ ] Register for e-invoice issuance (Hoa don dien tu), mandatory since July 2022; coordinate with a licensed e-invoice provider

### Labor and Social Insurance (Within 30 Days of First Hire)
- [ ] Register employees with the Vietnam Social Security (VSS) for social insurance, health insurance, and unemployment insurance
- [ ] File initial labor report with the Department of Labor, Invalids and Social Affairs (DOLISA)
- [ ] Register internal labor regulations (noi quy lao dong) with DOLISA if you have 10 or more employees

### Licenses and Sub-Licenses (Timeline Varies)
- [ ] Apply for any sector-specific operating licenses required by your business lines (food safety certificate, business license for trading, education license, etc.)
- [ ] If hiring foreign employees, start work permit applications (allow 6-8 weeks)

---

## Government Fee Reference

| Step | Typical Government Fee |
|---|---|
| Investment Registration Certificate (IRC) | No fee for domestic DPI; ~VND 3-15 million for economic zone projects |
| Enterprise Registration Certificate (ERC) | ~VND 200,000 |
| Company seal registration | ~VND 50,000-100,000 |
| Sub-licenses (varies widely) | VND 500,000 to 5,000,000+ |

Note: Professional service fees (legal/consultant) are separate and vary by provider and complexity.

---

## Common Mistakes to Avoid

**Choosing the wrong business lines.** Selecting VSIC codes that are restricted for foreign ownership, or missing a code you need later, causes delays and requires expensive amendments.

**Underestimating charter capital timelines.** Charter capital must be contributed within 90 days. Missing this deadline triggers administrative penalties and can jeopardize your company's legal standing.

**Skipping the e-invoice setup.** E-invoice registration is mandatory before you can legally issue invoices to customers. Delays here block revenue collection.

**Not registering the company seal promptly.** Many contracts, banking transactions, and government submissions require the company seal. Delays here bottleneck everything else.

**Missing the social insurance registration window.** Failing to register employees within 30 days of hire attracts fines and back-payment obligations for both employer and employee contributions.

---

*Last updated April 2026. Requirements and fees change periodically. Confirm current requirements with the Department of Planning and Investment in your target province before filing.*`,
  },

  'hoi-an': {
    slug: 'hoi-an',
    title: 'Hoi An Expat Guide 2027',
    metaTitle: 'Hoi An Expat Guide 2027',
    subtitle: 'Living in Vietnam\'s ancient lantern city: UNESCO World Heritage town, digital nomads, and long-term expat retirees',
    excerpt: 'Hoi An is Vietnam\'s most atmospheric town: UNESCO-listed ancient streets, lantern-lit evenings, and one of the cheapest costs of living among Vietnam\'s expat destinations. This guide covers everything honest about living here long-term.',
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Considering Hoi An?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and local setup. Whether you are moving to Hoi An or the wider Da Nang-Hoi An corridor, we can help.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Is Hoi An?

Hoi An is a small, remarkably well-preserved trading port town on Vietnam's central coast, 30km south of Da Nang. It is a UNESCO World Heritage Site. Its ancient town core of 15th-19th century merchant houses, temples, and covered Japanese Bridge has survived largely intact, which is extraordinary in a country that has been through so much upheaval.

For expats and long-term visitors, Hoi An offers something genuinely rare: a beautiful, human-scale, walkable environment with some of the lowest costs of living in Vietnam. It draws a mix of long-term expat retirees who want a slower pace of life, digital nomads seeking atmosphere over amenities, and a steady seasonal flow of tourists.

The trade-offs are real: it is a small town, healthcare is limited, the ancient town is extremely tourist-heavy, and October-November floods are a genuine annual disruption.

---

## Neighborhoods

### Ancient Town (Pho Co)

The UNESCO-listed core. Atmospheric yellow walls, lanterns, Japanese Bridge, merchant houses. **Not practical for long-term residency**: it is a tourist zone with noise, crowds, and short-term pricing. Most expats visit the ancient town regularly but live outside it.

### Cam Chau and Cam Pho

The most popular residential areas for long-term expats. A 5-10 minute walk or bicycle ride from the ancient town but genuinely residential: Vietnamese families, local markets, quieter streets. Good range of villa and apartment options. The sweet spot for expats wanting proximity to the town without the tourist circus.

**Rent:** 1BR: $250-450/month. 2BR villa: $400-700/month.

### Cua Dai Beach Area

4km from the ancient town. The Cua Dai beach strip has seen heavy coastal erosion in recent years (significant stretches of beach have been lost), but the residential area inland from the coast remains popular. Quieter than the town, some good villa options.

**Rent:** 1BR: $300-500/month.

### An Bang Beach

A smaller, more local beach 3km from the ancient town. Less developed and more authentic than Cua Dai. Popular with younger expats and nomads. A growing cluster of expat-friendly cafes and restaurants.

**Rent:** 1BR near the beach: $300-550/month.

---

## Cost of Living

Hoi An is the most affordable major expat destination in Vietnam:

| Item | Monthly Cost |
|---|---|
| 1BR apartment (Cam Chau/Cam Pho) | $250-450 |
| Food (mixed local/Western) | $150-300 |
| Transport (bicycle + occasional Grab) | $20-60 |
| Utilities | $40-80 |
| Healthcare insurance (basic) | $50-100 |
| Social and entertainment | $80-150 |
| **Comfortable single expat total** | **~$600-1,200/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

A careful but comfortable life in Hoi An is achievable for under $1,000/month for a single person, genuinely lower than Da Nang or HCMC.

---

## Healthcare: The Critical Limitation

This is Hoi An's most significant practical limitation.

**Local options:**
- Hoi An General Hospital: Public facility, adequate for basic and emergency care, limited English-speaking staff
- A few small private clinics in and around town, useful for minor illnesses, GP consultations

**What is not available:**
- International-standard hospital care: the nearest is Vinmec Da Nang or Da Nang C Hospital, approximately 30 minutes away by taxi or Grab
- Specialist treatment of any complexity requires Da Nang or, for serious cases, Ho Chi Minh City

**Implication:** Comprehensive international health insurance with medevac coverage is more important in Hoi An than almost anywhere else in Vietnam. For younger, healthy expats, the local options are acceptable for most situations. For older expats, families, or those with ongoing medical needs, the 30-minute dependency on Da Nang is a genuine factor to weigh.

---

## International Schools

Hoi An has **no established international schools**. This makes it unsuitable as a long-term base for expat families with school-age children unless they are willing to commute to Da Nang (30-45 minutes each way) or use online schooling.

For families, Da Nang is the practical base, with Hoi An as a nearby weekend/lifestyle option.

---

## Digital Nomad Scene

Despite its small size, Hoi An has a solid digital nomad presence, particularly in the November-April dry season.

**Coworking:** Several coworking options exist in and around the ancient town. The options change regularly. The most established at time of writing are clustered near the An Thuong and An Bang areas. Reliable fiber internet is available in most residential areas, though speeds can vary in older properties in the town core.

**Internet:** Fiber is available in most modern apartments outside the ancient town. In the ancient town itself, older buildings sometimes have weaker connections. Test before committing to accommodation.

**Nomad community:** The Hoi An expat and nomad Facebook groups are active. The community is smaller than Da Nang's but tight-knit and welcoming.

---

## Floods and Typhoon Season

Hoi An floods. This is a fact of life, not a rare occurrence.

**October and November** are the flood months. The Thu Bon River, which borders the ancient town, regularly overtops its banks. The ancient town streets can flood to knee-depth or higher. Roads in and out can become impassable.

**Practical implications:**
- Many experienced expats leave Hoi An for 4-6 weeks during October-November
- Some rent accommodation with upper-floor options to avoid flood damage to possessions
- Ground-floor ancient-town accommodation is particularly vulnerable
- Travel disruption (Da Nang airport services the region, check access) is real

This is the most significant seasonal disruption for Hoi An expats and cannot be ignored in long-term planning.

## Getting Connected

{{holafly:city}}

---

## Getting Around

Hoi An's ancient town is walkable and bikeable. This is one of its genuine charms.

**Bicycle:** The standard transport for most Hoi An expats. The town and surrounding rice fields are flat and beautiful to cycle. Many expats use bicycles as their primary transport.

**Motorbike:** Useful for wider exploration, Cua Dai, An Bang, and the road to Da Nang.

**Grab:** Works in Hoi An, though response times can be slower than in larger cities.

**To Da Nang:** 30km, approximately 40-45 minutes by taxi or Grab (around 150,000-200,000 VND). Many expats make this trip regularly for hospitals, larger supermarkets, international school runs, or Da Nang airport.

---

## Pros and Cons of Hoi An

### Pros
- UNESCO World Heritage atmosphere: genuinely beautiful town to live in
- Lowest cost of living among Vietnam's main expat destinations
- Walkable and bicycle-friendly
- Strong expat and nomad community relative to size
- Excellent food scene: local Vietnamese and a wide range of international options
- No urban traffic stress

### Cons
- Very limited healthcare (30 min to nearest international-standard hospital)
- No international schools
- Annual October-November flooding is disruptive: some expats leave for months
- Very heavy tourist density in the ancient town (the "selfie stick effect")
- Internet can be unreliable in the older town core
- Limited career opportunities: primarily for remote workers, retirees, or local hospitality sector
- Small city: social scene can feel limited for some after extended periods`,
    faqs: [
      {
        q: 'What is it like living as an expat in Hoi An?',
        a: 'Hoi An offers a uniquely atmospheric and affordable lifestyle. The ancient town is beautiful, costs are low, and the expat community is welcoming. The trade-offs are limited healthcare (30 minutes to Da Nang), no international schools, and annual October-November flooding that disrupts daily life. It suits retirees, digital nomads, and remote workers well, less so families with school-age children.',
      },
      {
        q: 'What is the cost of living in Hoi An for expats?',
        a: 'Hoi An is Vietnam\'s most affordable major expat destination. A single person living comfortably (1BR apartment in Cam Chau or Cam Pho, mixed local/Western diet, occasional entertainment) typically spends $600-1,200/month. Rent for a 1BR is $250-450/month. This is significantly cheaper than Da Nang, Hanoi, or HCMC.',
      },
      {
        q: 'Is the healthcare good in Hoi An?',
        a: 'Hoi An\'s healthcare is limited. There is a local general hospital and some private clinics for basic care, but serious conditions require a 30-minute trip to Da Nang (Vinmec Da Nang is the closest international-standard hospital). Comprehensive international health insurance with medevac coverage is strongly recommended for expats in Hoi An.',
      },
      {
        q: 'Does Hoi An flood? When is the rainy season?',
        a: 'Yes, Hoi An floods regularly, typically in October and November. The Thu Bon River can overtop its banks and flood the ancient town streets to knee-depth or higher. Many experienced expats temporarily relocate during this period. When renting accommodation, avoid ground-floor units in flood-prone areas and factor the disruption into your planning.',
      },
      {
        q: 'Are there international schools in Hoi An?',
        a: 'No. Hoi An has no established international schools. Expat families with school-age children typically use Da Nang as their primary base (30-45 minutes away), where international school options including DANIS and St. Nicholas School are available. Online schooling is another option used by some expat families in Hoi An.',
      },
    ],
  },

  'nha-trang': {
    slug: 'nha-trang',
    title: 'Nha Trang Expat Guide 2027',
    metaTitle: 'Nha Trang Expat Guide 2027',
    subtitle: 'Beach city on Vietnam\'s south-central coast: growing international community, lower costs, honest trade-offs',
    excerpt: 'Nha Trang is Vietnam\'s most famous beach resort city. Beyond tourism, it has a genuine and growing expat community. This guide covers what life is really like here for long-term residents.',
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Moving to Nha Trang?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and local setup. Get expert support for your Nha Trang move.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Is Nha Trang?

Nha Trang is a coastal city of approximately 500,000 people on Vietnam's south-central coast, in Khanh Hoa province. It sits between mountains and a beautiful bay, with a long stretch of white-sand beach running through the city center.

It is primarily known as Vietnam's main beach resort destination. The Tran Phu boulevard runs the length of the beachfront, lined with hotels, restaurants, and tourist facilities. Beyond the tourist strip, Nha Trang is a real city with local markets, Vietnamese residential neighborhoods, and a functioning urban economy.

For expats, Nha Trang offers genuine beach lifestyle, lower costs than HCMC or Da Nang, and an international community that (while smaller than Da Nang's) is established and growing. The Russian expat and tourist community has been historically prominent here. The city is less cosmopolitan and has fewer international career opportunities than Da Nang or HCMC, but for remote workers and retirees, it provides excellent value.

---

## The City Layout

**Tran Phu Boulevard:** The main beach road running the length of Nha Trang beach. Hotels, restaurants, tourist businesses. Residential options exist but are priced at tourist rates.

**Nguyen Thien Thuat and surrounding streets:** The main backpacker/budget tourist area. More local than Tran Phu but still heavily tourist-oriented.

**Pham Van Dong Street (north beach):** A quieter, longer stretch of beach running north of the main Nha Trang beach. Less developed, more local residential options, and a growing alternative to the crowded main beach strip.

**West of the train station:** More genuinely local, residential Vietnamese neighborhoods. Cheaper rent, less English, more authentic daily life.

**Vinh Hoa and Vinh Truong:** Residential areas popular with longer-term expats seeking more local surroundings with easy access to the beach and city center.

---

## Cost of Living

Nha Trang is notably cheaper than HCMC and broadly comparable to, or slightly cheaper than, Da Nang:

| Item | Monthly Cost |
|---|---|
| 1BR apartment (good location) | $300-550 |
| Food (mixed local/Western) | $200-350 |
| Transport (Grab + motorbike) | $50-100 |
| Utilities | $50-100 |
| Healthcare insurance (basic) | $50-100 |
| Social and entertainment | $100-200 |
| **Comfortable single expat total** | **~$800-1,400/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

Beach-adjacent apartments command a premium. Moving 500m-1km from the beach drops rent noticeably.

---

## Climate

Nha Trang has a different climate pattern from northern and central Vietnam:

**Dry season (January-August):** Hot, sunny, excellent beach conditions. March-July is peak season.

**Rainy season (September-December):** More rainfall, some storms. October is the wettest month. Unlike Hoi An or Da Nang, Nha Trang's rainy season is less severe in terms of flooding: the topography (mountains behind the city) provides some protection.

**Heat:** Nha Trang is hot year-round. Summer months (June-August) regularly reach 35°C+. This is the main climate challenge versus the cooler central Vietnam cities.

---

## Healthcare

**Vinmec Nha Trang** is the key facility for expats: part of the national Vinmec chain, with international-standard care, English-speaking staff, and comprehensive services. It is the best private hospital option in the city.

General Hospital 2 (public) serves the broader population.

For serious specialist care requiring the highest level, HCMC (7-8 hours by road or 1.5-hour flight) remains the primary option. Medical evacuation insurance is advisable.

---

## International Schools

Nha Trang has **limited international school options**. The city has not developed the international school infrastructure of HCMC, Hanoi, or even Da Nang.

For expat families with school-age children, this is a significant constraint. Some families use bilingual schools (Vietnamese curriculum with English instruction) or online schooling. Others make Nha Trang a base only when children are young or pre-school age.

Confirm current options directly with local international education providers, as availability and quality change.

---

## Digital Nomad and Remote Work Scene

Nha Trang has a functional but smaller nomad scene than Da Nang. Several coworking options are available in the city, primarily in the central tourist zone. Fiber internet is widely available for apartments. Cafe wifi quality varies.

The nomad community is present but less organized than Da Nang's. Expat Facebook groups (Nha Trang Expats, Expats in Nha Trang) are useful resources for current information.

---

## Getting Around

**Motorbike:** The standard and most practical way to navigate Nha Trang. Traffic is lighter than HCMC or Hanoi.

**Grab:** Reliable in the city center. Response times can be slower in residential areas away from the tourist strip.

**Cycling:** Possible along the beach road. Hillier terrain than Hoi An makes city-wide cycling less practical.

**From Nha Trang:** Da Lat (the highland city) is 135km away, a spectacular mountain road, approximately 3 hours by car. HCMC is 7-8 hours south by train or road.

---

## The Russian Community

Nha Trang developed a large Russian tourist and expat community from the 2000s onwards, driven by direct Aeroflot and charter flights from Russian cities. Russian language signage is still visible throughout the tourist strip.

Post-2022, this community has changed significantly. The international mix in Nha Trang has diversified. The infrastructure built around Russian tourism (Russian-language services, certain restaurant types) is still partly present but is evolving.

---

## Pros and Cons of Nha Trang

### Pros
- Beautiful beach setting, one of Vietnam's best
- Lower cost of living than HCMC or Da Nang
- Vinmec hospital provides reasonable healthcare
- Good domestic connections (Cam Ranh Airport: direct flights to HCMC, Hanoi, and some international routes)
- Less crowded and intense than HCMC
- Warm, sunny climate most of the year

### Cons
- Heavy domestic and international tourism development: the city center can feel like a resort rather than a real city
- Limited international school options
- Less cosmopolitan than Da Nang: smaller expat community, fewer international career opportunities
- Very hot in summer
- Less developed digital nomad infrastructure than Da Nang
- Overdevelopment concerns in parts of the city`,
    faqs: [
      {
        q: 'What is expat life like in Nha Trang?',
        a: 'Nha Trang offers a beach lifestyle with lower costs than HCMC or Da Nang. The expat community is established but smaller and less organized than Da Nang\'s. It suits remote workers, retirees, and those primarily seeking a beach-based lifestyle. Career opportunities in the city are limited to hospitality and tourism, or remote work.',
      },
      {
        q: 'What is the cost of living in Nha Trang?',
        a: 'Nha Trang is affordable: a comfortable single expat lifestyle typically costs $800-1,400/month. A 1BR apartment runs $300-550/month depending on location and proximity to the beach. This is comparable to, or slightly cheaper than, Da Nang, and notably cheaper than HCMC.',
      },
      {
        q: 'Is healthcare good in Nha Trang for expats?',
        a: 'Vinmec Nha Trang provides the best international-standard healthcare in the city. For most expat healthcare needs (GP, emergencies, standard procedures), Vinmec is adequate. Specialist care requiring HCMC-level facilities means a 1.5-hour flight or 7-hour drive south. International health insurance is strongly recommended.',
      },
      {
        q: 'Are there international schools in Nha Trang?',
        a: 'International school options in Nha Trang are limited. The city has not developed the international education infrastructure of HCMC, Hanoi, or Da Nang. Expat families with school-age children face challenges: options include bilingual schools, online schooling, or using Da Nang or HCMC as a base for school-age years.',
      },
      {
        q: 'When is the best time to live in Nha Trang?',
        a: 'January through August is the best period: the dry season, with warm sunny weather and excellent beach conditions. September-December brings more rain, with October being the wettest month. Nha Trang\'s rainy season is generally less severe than Hoi An or Da Nang\'s, but some rain and occasional storms are normal in Q4.',
      },
    ],
  },

  'phu-quoc': {
    slug: 'phu-quoc',
    title: 'Phu Quoc Expat Guide 2027',
    metaTitle: 'Phu Quoc Expat Guide 2027',
    subtitle: "Vietnam's largest island: booming development, growing expat community, special visa rules",
    excerpt: 'Phu Quoc is Vietnam\'s island boom story. Massive tourism development, a special 30-day visa-free zone, and a growing community of expat retirees and remote workers. Here is the honest picture of island life.',
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Moving to Phu Quoc?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and setup. Island living has unique logistics. Let us help you navigate them.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Is Phu Quoc?

Phu Quoc is Vietnam's largest island, located in the Gulf of Thailand off the southwest coast of Vietnam, close to the Cambodian coast. It is part of Kien Giang province and has undergone one of the most dramatic development transformations in Southeast Asia over the past decade.

From a backpacker island with dirt roads in the early 2010s, Phu Quoc has been transformed into a major international tourism destination, with Vinpearl Resort, Grand World entertainment complex, and Sun Group developing entire new districts. A new international airport connects it directly to HCMC, Hanoi, and international routes.

For expats, Phu Quoc offers a genuinely unique proposition: tropical island living, a 30-day visa-free special economic zone, and improving (if still limited) international infrastructure. The trade-offs are real: island logistics, expensive imported goods, limited healthcare, and concerns about overdevelopment pace.

---

## The Visa Situation

Phu Quoc has a special economic zone status that grants **30 days visa-free entry** to nationalities that would otherwise require a Vietnamese visa. This is separate from Vietnam's general visa-free agreements and specifically applies to the island.

**Practical implication:** For nationalities that do not have visa-free access to mainland Vietnam, Phu Quoc can serve as a 30-day base without a visa. For longer stays, standard Vietnamese visa rules apply.

For long-term expats, the standard Vietnam e-visa (90 days, extendable) or a TRC (Temporary Residence Card) is the practical path to staying legally beyond short visits.

---

## The Island: Key Areas

### Duong Dong Town

The main town on the west coast. Markets, government offices, airport, most basic services. The most affordable residential area on the island. A functioning Vietnamese town beneath the tourism overlay.

**Rent:** 1BR: $300-500/month.

### Long Beach (Bai Truong)

The main tourist strip south of Duong Dong. Hotels, restaurants, bars, nightlife. Popular with shorter-stay visitors and some expats who want easy access to amenities.

**Rent:** 1BR near beach: $400-700/month.

### Ong Lang Beach

North of Long Beach, quieter and more residential. Popular with longer-term expats seeking a more peaceful environment. A growing cluster of expat-friendly cafes and restaurants.

**Rent:** 1BR: $350-600/month.

### North Island (Ganh Dau / Bai Thom)

The north is the least developed part of the island. Quieter, more forested, more rural. Appealing for those seeking genuine island solitude. Very limited services.

### Grand World / South Island

The southern portion of the island hosts Vinpearl and the Grand World development, a large-scale entertainment and resort complex. More tourist infrastructure, but heavily commercial in character.

---

## Cost of Living

Island living in Vietnam means a premium on imported goods:

| Item | Monthly Cost |
|---|---|
| 1BR apartment (Duong Dong / Ong Lang) | $350-600 |
| Food (mixed local/Western) | $250-450 |
| Transport (motorbike essential) | $50-100 |
| Utilities (electricity runs high in island heat) | $80-150 |
| Healthcare insurance | $60-120 |
| Groceries (imported goods more expensive) | Premium vs. mainland |
| **Comfortable single expat total** | **~$900-1,600/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

The island premium is real: many goods are transported from the mainland and carry a price markup. Local Vietnamese food and produce remain affordable.

---

## Healthcare: The Island Limitation

Healthcare is Phu Quoc's most significant practical limitation.

**Available:** Phu Quoc General Hospital (public), some private clinics in Duong Dong for routine care.

**Not available:** Serious medical emergencies, complex specialist care, and surgery beyond basic procedures require evacuation to HCMC (a 1-hour flight or an expensive helicopter transfer). Phu Quoc does not have international-standard hospital facilities comparable to Vinmec Da Nang or HCMC's international hospitals.

**Critical:** Medical evacuation insurance is not optional for Phu Quoc expats. It is a practical necessity. Medevac to HCMC costs can be substantial without coverage.

---

## International Schools

Phu Quoc has **very limited international school options**. The development of the island has focused on tourism rather than the international education infrastructure that HCMC, Hanoi, or Da Nang possess.

For expat families with school-age children, Phu Quoc is generally not suitable as a primary long-term base. Some younger families use online schooling or treat it as a temporary base before transitioning to a mainland city.

---

## Connectivity and Infrastructure

**Airport:** Phu Quoc International Airport (PQC) has direct connections to HCMC (55 minutes), Hanoi (2 hours), and some international routes. This makes mainland access relatively convenient.

**Internet:** Fiber is available in established residential and commercial areas. The speed and reliability have improved significantly in recent years. More remote parts of the island may have limited connectivity.

## Getting Connected

{{holafly:city}}

**Transport on the island:** A motorbike is essential. The island road network has improved significantly with paved roads reaching most areas. Grab operates on the island.

---

## Wet Season and Weather

Phu Quoc's weather divides sharply:

**Dry season (November-April):** Excellent. Calm sea, sunshine, ideal beach conditions.

**Wet season (May-October):** Heavy rain, rough seas, some flooding in low-lying areas. The west coast (Long Beach) faces the wind. The east coast is calmer in wet season but less developed. Some expats and many tourists leave during wet season, particularly June-September.

The wet season can make island life feel isolating. Factor this into annual planning.

---

## Overdevelopment Concerns

The pace of Phu Quoc's development has been a source of controversy. Large resort and theme park developments have significantly altered the southern and coastal areas of the island. Some long-term expats who arrived early in the island's development cycle have noted concerns about:

- Traffic increasing as more vehicles arrive (the island now allows car registration)
- Environmental pressure on reefs and mangroves
- Rising costs tracking tourism inflation

This is the nature of a boom destination. The island is simultaneously more convenient and more developed than it was five years ago.

---

## Pros and Cons of Phu Quoc

### Pros
- Tropical island living: beaches, sunsets, seafood
- 30-day visa-free entry (special economic zone)
- Direct flights to HCMC and Hanoi (easy mainland access)
- Affordable cost of living by comparison to resort destinations elsewhere in Southeast Asia
- Genuine tropical nature still accessible in the north of the island

### Cons
- Medical emergencies require HCMC evacuation. Medevac insurance is essential
- No established international schools
- Expensive imported goods (island logistics premium)
- Wet season (May-October) can be very wet with rough seas
- Rapid overdevelopment has changed the character of much of the island
- More remote areas have limited services and connectivity`,
    faqs: [
      {
        q: 'Can I live in Phu Quoc without a Vietnam visa?',
        a: 'Phu Quoc has a special economic zone status granting 30 days visa-free entry to most nationalities, including those who would normally require a Vietnamese visa. This applies specifically to the island, not mainland Vietnam. For longer stays, you need a standard Vietnamese e-visa (90 days) or a Temporary Residence Card (TRC). Contact us for current visa options.',
      },
      {
        q: 'What is expat life like in Phu Quoc?',
        a: 'Phu Quoc offers tropical island living with improving (but still limited) international infrastructure. The expat community is growing, particularly retirees and remote workers. Day-to-day life is relaxed and centered on beach and outdoor activities. The major constraints are limited healthcare (medevac to HCMC for serious cases), no international schools, and a significant wet season May-October.',
      },
      {
        q: 'Is Phu Quoc expensive to live in?',
        a: 'Phu Quoc is more expensive than comparable mainland Vietnamese cities due to the island logistics premium on imported goods and services. A comfortable single expat lifestyle typically costs $900-1,600/month. Rent for a 1BR in a good location runs $350-600/month. Local Vietnamese food and produce remain affordable; imported goods carry a noticeable premium.',
      },
      {
        q: 'What is the healthcare situation in Phu Quoc?',
        a: 'Healthcare in Phu Quoc is limited. Basic and routine care is available at local clinics and the general hospital. Serious medical emergencies require evacuation to Ho Chi Minh City (1-hour flight). Medical evacuation insurance is considered essential for expats on the island. This is not optional given the island\'s distance from major medical facilities.',
      },
      {
        q: 'When is the best time to be in Phu Quoc?',
        a: 'November through April is the peak dry season: excellent weather, calm seas, ideal beach conditions. May through October is the wet season, with heavy rain and rough seas particularly from June-September. Some expats temporarily relocate during the heart of wet season. If you are planning a long-term stay, building in flexibility around wet season is advisable.',
      },
    ],
  },

  'da-lat': {
    slug: 'da-lat',
    title: 'Da Lat Expat Guide 2027',
    metaTitle: 'Da Lat Expat Guide 2027',
    subtitle: 'Vietnam\'s highland city: cool year-round climate, digital nomads, flower farms, and a life unlike any other Vietnamese city',
    excerpt: 'Da Lat sits at 1,500m altitude with a year-round cool climate utterly unlike the rest of Vietnam. It is growing as a digital nomad base and appeals to those who want Vietnamese life without extreme heat. Here is the honest picture.',
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Considering Da Lat?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and local setup. Da Lat is unique. We can help you get established.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Makes Da Lat Different?

Da Lat (Dalat) is unlike any other city in Vietnam. Located in the Central Highlands of Lam Dong province at 1,500 metres above sea level, it has a year-round cool, temperate climate (15-25°C) in a country where most cities are relentlessly hot and humid.

The French developed Da Lat as a hill station and resort town during the colonial era. That architectural legacy, combined with pine forests, flower farms, strawberry fields, coffee plantations, and a network of lakes, gives Da Lat a visual character completely unlike Vietnamese lowland cities. It looks and feels different: more European in some aspects of its architecture, more mountain-town than Southeast Asian metropolis.

For expats, Da Lat's appeal is primarily:
1. **The climate**: genuine relief from Vietnam's heat for those who struggle with it
2. **The scenery and lifestyle**: outdoor activities, nature, a quieter pace
3. **Cost**: very low cost of living
4. **The growing nomad scene**: sufficient coworking and cafe infrastructure for remote workers

The constraints are real: limited English-language infrastructure, no international schools, basic healthcare, limited direct international flights, and a smaller expat social scene than HCMC, Hanoi, or Da Nang.

---

## The City

Da Lat is centered around **Xuan Huong Lake**, a reservoir in the heart of the city, surrounded by gardens and walkways. The central market area is the commercial hub. The city fans out from there across hilly terrain.

### Central Area (Around Xuan Huong Lake)

The cafes, restaurants, hotels, and markets are concentrated here. Walkable, charming, atmospheric. A mix of French-colonial villas, local Vietnamese businesses, and cafes. Popular with visitors and a natural center for nomads and short-to-medium-term expats.

**Rent:** 1BR: $250-450/month.

### Residential Districts (Further from Center)

Da Lat fans into residential neighborhoods on hilly terrain. More local, more affordable. Good villa options with gardens.

**Rent:** House/villa with garden: $400-700/month.

### Outskirts (Farms and Villas)

Da Lat's surrounding countryside is genuinely beautiful: coffee farms, flower greenhouses, pine forests. Some expats rent villas on the city's outskirts for a more rural lifestyle.

---

## Climate

This is Da Lat's defining feature and primary draw:

- **Year-round temperature:** 15-25°C
- **No extreme heat:** No 38°C+ days that are routine in HCMC or Hanoi in summer
- **Rainy season:** April-October brings more rainfall, with misty, foggy days. The highlands mist is atmospheric but can be persistent.
- **Dry season:** November-March is Da Lat's peak season: clear skies, cool crisp days

For expats who have struggled with Vietnam's lowland heat, Da Lat is genuinely transformative. It is the only major Vietnamese city where you might need a jacket.

---

## Cost of Living

Da Lat is one of Vietnam's cheapest cities for expats:

| Item | Monthly Cost |
|---|---|
| 1BR apartment / small villa | $250-500 |
| Food (mixed local/Western) | $150-300 |
| Transport (motorbike essential) | $30-70 |
| Utilities | $40-80 |
| Healthcare insurance | $50-100 |
| Social and entertainment | $60-120 |
| **Comfortable single expat total** | **~$600-1,100/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

Da Lat is a significant step cheaper than HCMC, Hanoi, or Da Nang. Many nomads successfully manage a comfortable lifestyle here for under $1,000/month.

---

## Healthcare

Da Lat's healthcare is basic by international expat standards.

The city has a provincial general hospital and some private clinics. For serious conditions, the practical options are:
- **HCMC:** 7-8 hours by road (or 50 minutes by flight, when direct flights are available)
- **Nha Trang:** 2.5 hours by road (Vinmec is available there)

International health insurance with medevac capability is strongly recommended for Da Lat-based expats.

---

## International Schools

Da Lat has **no established international schools**. This makes it unsuitable as a long-term base for expat families with school-age children who require an international curriculum.

Bilingual schools with English instruction exist, but are not comparable to international schools in HCMC or Hanoi.

---

## Digital Nomad Scene

Da Lat has quietly developed into one of Vietnam's more interesting nomad bases, particularly for those who prioritize:
- Climate over urban amenities
- Nature and outdoor lifestyle
- Lower costs
- Quiet, focused work environment

**Coworking:** Several coworking spaces operate in the central area. The scene is smaller than Da Nang's but functional. Cafe culture is strong. Da Lat is famous for its coffee, and many cafes have excellent wifi and a good working atmosphere.

**Internet:** Fiber is widely available in the city. Speed and reliability are generally good in the central areas.

**Community:** Da Lat's nomad and expat community is smaller and less structured than Da Nang's. The Facebook groups ("Da Lat Expats", "Digital Nomads Da Lat") provide useful community connections. The scene has a more bohemian, less corporate character.

---

## Getting There and Around

**From HCMC:**
- Flight: 50 minutes (Da Lat Lien Khuong Airport, LDJ). Multiple daily flights on Bamboo Airways, VietJet, and Vietnam Airlines.
- Road: 7-8 hours by car/bus through the spectacular mountain road from Phan Rang.

**From Da Nang:** No direct flight. Typically connects via HCMC or takes 8+ hours by road through Nha Trang.

**From Hanoi:** Direct flights available, approximately 1.5-2 hours.

**On the ground:** A motorbike is essential. Da Lat is hilly. Cycling is an option for some routes but challenging for city-wide transport. Grab operates in Da Lat.

---

## Language and Culture

The language barrier is noticeably higher in Da Lat than in HCMC, Hanoi, or Da Nang. English proficiency in the local population is lower. Vietnamese language skills are genuinely useful here beyond the tourist areas.

Da Lat is also more culturally conservative and traditional than Vietnam's larger cities. The pace of life is slower. The city has a reputation as a domestic Vietnamese holiday destination (honeymooners and weekend visitors from HCMC), which shapes some of the local business and social environment.

---

## Pros and Cons of Da Lat

### Pros
- Unique year-round cool climate (15-25°C), no extreme heat
- Beautiful highland scenery: pine forests, lakes, flower farms, coffee country
- Very affordable cost of living
- Relaxed, non-intense pace of life
- Good coffee culture and growing cafe/coworking scene
- Strong domestic flight connections to HCMC and Hanoi

### Cons
- Limited international healthcare: HCMC 7-8 hours away (or 50-minute flight)
- No international schools
- Higher language barrier than coastal cities (less English in local population)
- Smaller and less organized expat social scene
- No direct international flights: all routes via HCMC, Hanoi, or Nha Trang
- Rainy season mist can be relentless (April-October)
- Limited career opportunities beyond remote work or local hospitality`,
    faqs: [
      {
        q: 'What is it like living as an expat in Da Lat?',
        a: 'Da Lat offers a unique highland lifestyle at 1,500m altitude with a cool year-round climate (15-25°C) unlike anywhere else in Vietnam. The scenery is beautiful, costs are very low, and the digital nomad community is growing. The trade-offs are basic healthcare, no international schools, a higher language barrier than coastal cities, and no direct international flights.',
      },
      {
        q: 'What is the cost of living in Da Lat?',
        a: 'Da Lat is one of Vietnam\'s cheapest major expat bases. A comfortable single expat lifestyle typically costs $600-1,100/month. A 1BR apartment or small villa runs $250-500/month. Food, transport, and entertainment are all significantly cheaper than HCMC, Hanoi, or Da Nang.',
      },
      {
        q: 'Is Da Lat good for digital nomads?',
        a: 'Yes, Da Lat has become an underrated digital nomad base. There are several coworking spaces in the central area, strong cafe culture with reliable wifi, good fiber internet, and very low costs. The main nomad trade-offs versus Da Nang are: smaller community, higher language barrier, no beach, and limited direct flight options. Many nomads use it as a seasonal base, particularly in dry season (November-March).',
      },
      {
        q: 'How do I get to Da Lat from HCMC?',
        a: 'The fastest option is a direct flight: approximately 50 minutes, with multiple daily flights on VietJet, Bamboo Airways, and Vietnam Airlines from Tan Son Nhat to Da Lat\'s Lien Khuong Airport (LDJ). By road, it is a 7-8 hour journey through the mountains. The drive through the highland pass is spectacular but long.',
      },
      {
        q: 'Are there international schools in Da Lat?',
        a: 'No established international schools are available in Da Lat. The city has bilingual schools with English-medium instruction, but these are not equivalent to the international schools in HCMC, Hanoi, or Da Nang. Expat families with school-age children requiring a full international curriculum typically need to base themselves in a larger city or use online schooling.',
      },
    ],
  },

  'vung-tau': {
    slug: 'vung-tau',
    title: 'Vung Tau Expat Guide 2027',
    metaTitle: 'Vung Tau Expat Guide 2027',
    subtitle: "HCMC's beach escape: 90km from the city, oil and gas industry, long-established Western expat community",
    excerpt: 'Vung Tau is a beach city 90km from Ho Chi Minh City with a long history as home to Vietnam\'s offshore oil and gas industry. It has one of the most established Western expat communities outside HCMC. This is what life here is really like.',
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Moving to Vung Tau?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and local setup. Vung Tau has unique characteristics. We can help you navigate them.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Is Vung Tau?

Vung Tau is a coastal city at the tip of the Vung Tau peninsula, approximately 90km southeast of Ho Chi Minh City by road (or 1.5-2 hours by high-speed ferry from HCMC's Bach Dang ferry terminal). It is part of Ba Ria-Vung Tau province.

The city is defined by two elements:

1. **Oil and gas:** Vung Tau is the base for Vietnam's offshore oil and gas industry. Vietsovpetro (the Vietnamese-Russian joint venture), PVEP, and multiple international energy companies operate here. This has historically made Vung Tau home to a significant community of Western oil and gas workers: Australian, British, American, and European engineers and contractors on rotation.

2. **HCMC weekend destination:** Vung Tau is the most popular weekend beach escape for Ho Chi Minh City's 9 million+ residents. The Back Beach (Bai Sau) is the main recreation strip, busy with domestic visitors on weekends.

For expats, Vung Tau offers something distinct: a genuine beach city with a long-established international community, reasonable infrastructure for its size, and proximity to HCMC without HCMC's intensity.

---

## Beaches

Vung Tau has three main beaches:

**Back Beach (Bai Sau):** The main beach, 3km long. The primary residential and entertainment strip for both locals and expats. Hotels, restaurants, apartment buildings, sports facilities. The most popular expat living area.

**Front Beach (Bai Truoc):** The older, shorter beach in the city center. More scenic but less useful for swimming (rougher conditions and traditionally more commercial).

**Pineapple Beach (Bai Dua):** Small, quieter beach south of the city. More local.

---

## Expat Neighborhoods

### Back Beach Area

The primary expat residential area. A wide boulevard running the length of the beach, backed by apartment buildings, restaurants, supermarkets, and sports clubs. This is where the established expat community concentrates.

**Rent:** 1BR: $400-650/month. 2BR: $600-1,000/month. Larger villas: $1,000-2,000/month.

### City Center (Tran Hung Dao / Hoang Hoa Tham)

More local, more convenient for daily services. Some expats prefer the city center for easier access to markets, banks, and services.

**Rent:** 1BR: $300-550/month.

---

## Cost of Living

Vung Tau is cheaper than HCMC but slightly more expensive than other beach cities:

| Item | Monthly Cost |
|---|---|
| 1BR apartment (Back Beach area) | $400-700 |
| Food (mixed local/Western) | $200-400 |
| Transport (car/motorbike) | $50-150 |
| Utilities | $60-120 |
| Healthcare insurance | $60-120 |
| Social and entertainment | $100-200 |
| **Comfortable single expat total** | **~$900-1,700/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

Oil and gas workers on company packages typically have housing and transport provided. Individual costs for this group are lower in practice.

---

## The Oil and Gas Community

The oil and gas expat community in Vung Tau is one of Vietnam's most established and long-running. Workers on offshore rotation (typically 2 weeks on/2 weeks off or similar) have been based here since the 1980s.

**Character of the community:** More traditional and less nomadic than the Da Nang or Hoi An expat scene. More family-settled, more career-oriented. Established expat clubs (sports clubs, golf, social clubs) are active.

**Companies:** International energy services companies (Schlumberger/SLB, Halliburton, Baker Hughes, PTSC, Technip) and their contractors have offices and facilities in or near Vung Tau.

This community is unlike the digital nomad or lifestyle expat communities found in Da Nang or Hoi An. It is more industry-specific and has a distinct social character.

---

## Healthcare

Vung Tau has reasonable healthcare for a city of its size, significantly enhanced by the oil and gas industry's presence.

**Key facilities:**
- Ba Ria General Hospital: The main public hospital, large and reasonably equipped
- Columbia Asia Vung Tau: Private hospital with international-standard care, historically used by the expat community
- Several private clinics

**HCMC connection:** 90 minutes away. Specialist care at HCMC's international hospitals (FV, Victoria Healthcare, Cho Ray) is accessible without flying. This is significantly better than Phu Quoc or Da Lat's medical situation.

---

## International Schools

Vung Tau has **limited but more developed** international education options compared to Hoi An or Phu Quoc, driven by the long-established expat community.

The existing options have historically served the oil and gas expat community. Confirm current availability, curricula, and fees directly with schools as options and quality evolve.

For families seeking a full range of secondary-level international options, HCMC (90 minutes away) remains the primary resource.

---

## Getting Around

Vung Tau is a peninsula. The city is relatively compact.

**Motorbike:** Standard transport within the city.

**Car:** More common here than in Da Nang or Hoi An. The oil and gas community often drives. Parking is generally manageable.

**Grab:** Works well throughout the city.

**To HCMC:** High-speed ferry (Vung Tau Express, Greenlines) from Vung Tau ferry terminal to HCMC's Bach Dang pier (approximately 75-90 minutes, multiple daily services). This makes the HCMC commute viable for those who need frequent city access.

**Road:** 2 hours by car to HCMC (longer in Friday evening or Sunday afternoon traffic).

---

## Weekends in Vung Tau

Vung Tau is heavily used as a weekend destination by HCMC residents. This has two implications:

1. **Amenities:** The demand from HCMC weekenders has driven a strong restaurant, entertainment, and sports infrastructure for a city its size.

2. **Crowds:** Weekends (Friday evening to Sunday) can be busy at the Back Beach, in restaurants, and on the main roads. Weekdays are quieter and more pleasant for residents.

---

## Pros and Cons of Vung Tau

### Pros
- Established Western expat community, less effort to build a social network
- Beach lifestyle 90km from HCMC, accessible for business meetings in HCMC via ferry
- Reasonable healthcare (Columbia Asia, close proximity to HCMC)
- Good infrastructure for a mid-sized city
- Strong weekend restaurant and activity scene
- Proven base for oil and gas careers in Vietnam

### Cons
- Heavy weekend domestic tourism can disrupt resident lifestyle
- Less "authentic" beach experience than Phu Quoc or Hoi An (heavily developed)
- Limited international schools (secondary level means HCMC dependency)
- Traffic can be significant on approach roads from HCMC
- Less developed digital nomad scene than Da Nang
- Less atmospheric than HCMC, Hoi An, or Da Lat`,
    faqs: [
      {
        q: 'What is expat life like in Vung Tau?',
        a: 'Vung Tau has one of Vietnam\'s most established Western expat communities, historically driven by the offshore oil and gas industry. It offers a beach lifestyle with HCMC 90 minutes away by ferry. The community is more traditional and settled than Da Nang\'s nomad scene: more families, more career-oriented expats. Back Beach is the primary expat residential and social area.',
      },
      {
        q: 'How far is Vung Tau from Ho Chi Minh City?',
        a: 'Vung Tau is approximately 90km southeast of HCMC by road (2 hours by car) and 75-90 minutes by high-speed ferry. The ferry from Vung Tau to Bach Dang pier in HCMC runs multiple times daily. Many Vung Tau expats use the ferry to attend meetings or appointments in HCMC while living at the beach.',
      },
      {
        q: 'What is the cost of living in Vung Tau?',
        a: 'Vung Tau is cheaper than HCMC but slightly more expensive than Da Nang or Nha Trang. A comfortable single expat lifestyle typically costs $900-1,700/month. Back Beach 1BR apartments run $400-700/month. Oil and gas workers on company packages often have accommodation and transport covered, reducing out-of-pocket costs significantly.',
      },
      {
        q: 'Is healthcare good in Vung Tau?',
        a: 'Vung Tau has better healthcare than most comparable beach cities in Vietnam. Columbia Asia Vung Tau provides private international-standard care, and HCMC\'s full range of international hospitals (FV Hospital, Victoria Healthcare) is 90 minutes away. This makes Vung Tau significantly better positioned medically than Phu Quoc, Hoi An, or Da Lat.',
      },
      {
        q: 'Are there jobs for expats in Vung Tau?',
        a: 'The primary employment sector for Western expats in Vung Tau is offshore oil and gas. Positions at Vietsovpetro, PVEP, and international oilfield services companies (SLB, Halliburton, Baker Hughes) are the main employer base. Outside the energy sector, remote work or HCMC-based employment with a Vung Tau residence is the typical path.',
      },
    ],
  },

  'hue': {
    slug: 'hue',
    title: 'Hue Expat Guide 2027',
    metaTitle: 'Hue Expat Guide 2027',
    subtitle: "Vietnam's imperial capital: Perfume River, UNESCO citadel, traditional culture, and a smaller, quieter expat life",
    excerpt: "Hue was Vietnam's imperial capital for nearly 150 years. It is a city of genuine historical depth, slower pace, and lower costs than Da Nang or HCMC. Here is what living here is really like for expats.",
    author: 'Vietnam Launchpad',
    date: '2026-04-12',
    lastUpdated: '2027-01-01',
    readTime: '8 min read',
    category: 'City Guides',
    ctaTitle: 'Considering Hue?',
    ctaBody: 'Vietnam Launchpad helps expats across Vietnam with visa applications, TRC (Temporary Residence Card), and local setup. Whether Hue or another Vietnamese city, we can help.',
    ctaLink: '/contact',
    ctaLinkText: 'Book a Free Consultation',
    ctaSecondaryLink: '/services',
    ctaSecondaryText: 'View All Services',
    content: `> **Cost note, January 2027:** Rent and cost figures in this guide were checked in April 2026 and are indicative ranges, not quotes. Confirm current prices locally before budgeting or signing a lease.

## What Is Hue?

Hue (pronounced "Hway") is the capital of Thua Thien-Hue province in central Vietnam. It sits on the Perfume River (Song Huong), flanked by mountains to the west, and is approximately 100km north of Da Nang and 700km north of Ho Chi Minh City.

From 1802 to 1945, Hue was the capital of unified Vietnam under the Nguyen Dynasty. The Imperial Citadel, a walled palace complex modeled partly on Beijing's Forbidden City, stands at the heart of the city and is a UNESCO World Heritage Site. A network of royal tombs along the Perfume River south of the city adds to the extraordinary density of imperial heritage.

For expats, Hue is:
- **Historically significant**: more than any other Vietnamese city, Hue has preserved its imperial cultural heritage
- **Slower and more traditional**: more conservative in character than Da Nang, more culturally Vietnamese
- **Affordable**: one of the cheapest cities in Vietnam for expats
- **Small**, with a correspondingly limited expat social scene

The expat community in Hue is primarily language teachers (English, at universities and language centers), academics, and retirees who want a genuinely Vietnamese cultural experience rather than an expat bubble.

---

## City Layout

### Citadel District (North Bank)

The Imperial Citadel and surrounding residential area north of the Perfume River. Historic atmosphere, traditional Vietnamese architecture. More local and less tourist-oriented than the south bank areas near the hotels.

**Rent:** 1BR: $200-400/month.

### South Bank (Dong Ba Market Area)

The main commercial district south of the river. Hotels, restaurants, markets, transport hubs. The center of tourist and expat social life in Hue.

**Rent:** 1BR: $250-450/month.

### Pham Ngu Lao / An Cu Area

Residential areas slightly further from the center (more local, more affordable). Popular with long-term expats and teachers who want a normal Vietnamese residential life.

**Rent:** 1BR: $200-350/month.

---

## Cost of Living

Hue is one of the cheapest cities in Vietnam:

| Item | Monthly Cost |
|---|---|
| 1BR apartment | $200-400 |
| Food (mixed local/Western) | $150-280 |
| Transport (bicycle + Grab) | $30-70 |
| Utilities | $40-80 |
| Healthcare insurance | $50-100 |
| Social and entertainment | $60-120 |
| **Comfortable single expat total** | **~$550-1,000/mo** |

*Cost estimates are approximate and based on typical expat spending patterns. Prices vary by lifestyle, neighbourhood, and exchange rate. Last reviewed April 2026.*

Hue is genuinely cheaper than Da Nang, Nha Trang, or HCMC. For expats on fixed incomes (teachers, retirees) or those prioritizing cost minimization, Hue is hard to beat.

---

## Climate

Hue has a challenging climate, more extreme than Da Nang in several respects:

**Rainy season (September-January):** Hue receives the highest rainfall of any major Vietnamese city. October and November can see weeks of continuous heavy rain. Typhoon risk is real. Flooding of the Perfume River can affect parts of the city.

**Dry season (February-August):** Hot and increasingly dry. Summer months (June-August) can reach 40°C. The Laos-facing mountains trap heat over the city.

**The con:** Hue's climate is arguably less pleasant year-round than Da Nang's or HCMC's: very wet in Q4 and very hot in summer. Many expats find the October-November rainy period particularly challenging.

**The pro:** The autumn light on the Perfume River and Imperial Citadel, and the cooler February-April period, can be genuinely beautiful.

---

## Healthcare

Hue Central Hospital is one of the largest public hospitals in central Vietnam, significantly larger and better equipped than hospitals in Hoi An or Phu Quoc. As a historical provincial capital and university city, Hue has a more developed medical infrastructure than cities of comparable size.

**What's available:**
- Hue Central Hospital (Benh Vien Trung Uong Hue): Large public hospital, comprehensive services
- Hue University Hospital: University-affiliated, teaching hospital
- Several private clinics in the city

**What's limited:**
- International-standard private hospital care (there is no Vinmec or international-chain hospital in Hue)
- For the highest-level specialist care, Da Nang (1 hour) or HCMC (10 hours) are the options

Overall, Hue's healthcare is better than Hoi An, Phu Quoc, or Da Lat, but not at the level of HCMC, Hanoi, or even Da Nang in terms of international-standard private facilities.

---

## International Schools

Hue has **very limited international school options**. It is primarily a university city with a Vietnamese education system. Expat families with school-age children are typically not based in Hue long-term. Those who are usually use Da Nang's international schools (1 hour away) or online education.

---

## Culture and Character

Hue is Vietnam's most culturally traditional major city. Several things shape daily life:

**Hue cuisine:** Considered by many food writers to be Vietnam's most refined regional cooking. Royal cuisine, bun bo Hue (the city's famous spicy beef noodle soup), banh khoai, and the extraordinary variety of local dishes make Hue one of the best eating cities in Vietnam.

**University city:** Hue University is one of Vietnam's largest and oldest. This gives the city a significant student population and a certain academic, intellectual character.

**Conservative pace:** Hue is more reserved and traditional than Da Nang or HCMC. Nightlife is limited. Social activity for expats tends to center on cafes, language exchange events, and university connections.

**The Perfume River:** The river is genuinely beautiful and central to the city's identity. Boat trips to royal tombs, evening walks along the riverbank, and the view of Thien Mu Pagoda are regular features of expat life here.

---

## Expat Community and Career Opportunities

The expat community in Hue is small by Vietnamese city standards:

**Who lives here:**
- English language teachers (at Hue University, language centers, and high schools)
- Academics and researchers (Hue University has international programs)
- Long-stay retirees who have chosen a genuinely Vietnamese cultural experience
- A small number of business operators (guesthouses, restaurants, tourism services)

**Career opportunities:** Limited. English teaching is the primary option for those without location-independent income. Hue does not have HCMC's corporate sector, Hanoi's NGO community, or Da Nang's nomad infrastructure.

---

## Getting Around

Hue is compact and relatively flat near the river:

**Bicycle:** Very viable. The historic citadel, river, and tomb circuit are well suited to cycling. Many expats use bicycles as primary transport.

**Motorbike:** Practical for wider city navigation and day trips to the surrounding royal tombs and mountains.

**Grab:** Available in Hue, though response times can be slower than in larger cities.

**From Hue:**
- Da Nang: 100km south, approximately 1.5-2 hours by car/bus. The Hai Van Pass between the two cities is one of Vietnam's most spectacular coastal drives.
- Hanoi: 7 hours by train (sleeper trains available) or 1.5 hours by flight.
- HCMC: 12+ hours by train or 1.5 hours by flight.

---

## Pros and Cons of Hue

### Pros
- Extraordinary historical and cultural depth: Vietnam's imperial heritage city
- Very affordable, among the cheapest major expat bases in Vietnam
- Excellent food scene: Hue cuisine is widely regarded as Vietnam's finest regional cooking
- Compact, bikeable city
- More genuine Vietnamese cultural experience than Da Nang or HCMC's expat bubbles
- University city atmosphere
- Beautiful Perfume River and surrounding landscape

### Cons
- Very challenging climate: significant rainy season (October-November), very hot summers
- Small expat community, social scene limited
- No international-standard private hospital (Hue Central Hospital covers most needs)
- No established international schools
- Limited career opportunities for non-teachers or non-remote workers
- More conservative city: less nightlife, less international infrastructure than Da Nang
- Typhoon and flooding risk October-November`,
    faqs: [
      {
        q: 'What is expat life like in Hue, Vietnam?',
        a: 'Hue is a smaller, more traditional, and culturally rich expat experience than Da Nang or HCMC. The expat community is primarily language teachers, academics, and retirees. Life is genuinely immersive in Vietnamese culture, less expat-bubble than Da Nang. The trade-offs are a small social scene, limited international school and healthcare options, and a challenging climate (heavy rain October-November, very hot summers).',
      },
      {
        q: 'What is the cost of living in Hue?',
        a: 'Hue is among the cheapest major cities in Vietnam for expats. A comfortable single expat lifestyle typically costs $550-1,000/month. A 1BR apartment runs $200-400/month. Food is very affordable, particularly eating local (Hue cuisine is extraordinary and cheap). This is meaningfully cheaper than Da Nang, Nha Trang, or HCMC.',
      },
      {
        q: 'Is healthcare good in Hue for expats?',
        a: 'Hue has better healthcare than Hoi An or Phu Quoc, thanks to Hue Central Hospital (one of central Vietnam\'s largest public hospitals) and Hue University Hospital. However, there is no international-standard private hospital chain (no Vinmec) in Hue. For most expat healthcare needs, Hue Central is adequate. Specialist care or international-standard facilities means Da Nang (1 hour) or HCMC.',
      },
      {
        q: 'How is the weather in Hue?',
        a: 'Hue has one of the most challenging climates among Vietnam\'s expat cities. October and November are very wet: Hue receives more rainfall than any other major Vietnamese city during this period, with weeks of continuous rain and flooding risk. Summers (June-August) are very hot (up to 40°C). The best periods are February-April (spring, cool and dry) and May-June before peak summer heat.',
      },
      {
        q: 'What are the best things about living in Hue?',
        a: 'Hue\'s main draws are its extraordinary cultural depth (UNESCO Imperial Citadel, royal tombs, Perfume River), Vietnam\'s finest regional cuisine, very low cost of living, and a genuinely immersive Vietnamese cultural experience. It suits expats who want more than a beach resort or tech hub, those interested in Vietnamese history, traditional culture, and a slower, more authentic pace of life.',
      },
    ],
  },

  'efta-vietnam-free-trade-agreement': {
    slug: 'efta-vietnam-free-trade-agreement',
    title: 'EFTA-Vietnam Free Trade Agreement (VEFTA): Business Guide 2027',
    metaTitle: 'EFTA Vietnam Free Trade Agreement',
    subtitle: 'Status, tariff schedules, rules of origin, and what the Iceland-Liechtenstein-Norway-Switzerland deal means for trade and investment',
    excerpt:
      'The Viet Nam-EFTA Free Trade Agreement (VEFTA) was signed in Hanoi on 18 October 2026. Entry into force is still pending ratification. This guide explains the parties, negotiation timeline, main chapters, and practical steps for exporters, importers, and investors.',
    author: 'Vietnam Launchpad',
    date: '2026-10-19',
    lastUpdated: '2026-10-19',
    readTime: '14 min read',
    category: 'Work & Business',
    ctaTitle: 'Setting up to trade with EFTA markets?',
    ctaBody:
      'Vietnam Launchpad helps foreign investors register trading and service companies, obtain work permits, and navigate market entry. Book a consultation to align your structure with export or import plans.',
    ctaLink: '/services/company-setup',
    ctaLinkText: 'Company registration support',
    ctaSecondaryLink: '/contact',
    ctaSecondaryText: 'Book a free consultation',
    content: `## Status at a glance (19 October 2026)

| Item | Detail |
|---|---|
| Official names | **EFTA-Viet Nam Free Trade Agreement**; Vietnam's Ministry of Industry and Trade also uses **VEFTA** |
| Parties | **Viet Nam** and the four **EFTA** states: **Iceland**, **Liechtenstein**, **Norway**, and **Switzerland** |
| Negotiations concluded | **2 July 2026** (announced after the EFTA Ministerial meeting in Reykjavík, **22 June 2026**) |
| Signed | **18 October 2026** in **Hanoi** |
| Entry into force | **Pending** (not yet in force as of 19 October 2026) |
| Ratification | Under way in EFTA capitals and in Viet Nam; timing varies by country |

Until the agreement enters into force, normal MFN tariffs and existing rules apply. Businesses should use the signing period to map product lines against the published annex structure and prepare origin documentation processes.

---

## What is EFTA (and how is it different from the EU)?

The **European Free Trade Association (EFTA)** is an intergovernmental organisation whose current members are **Iceland**, **Liechtenstein**, **Norway**, and **Switzerland**. EFTA is **not** the European Union. Viet Nam already has a separate, in-force agreement with the EU: the **EU-Vietnam Free Trade Agreement (EVFTA)**. The new **EFTA-Viet Nam FTA** is an additional bridge to four high-income European economies with strong positions in pharmaceuticals, machinery, seafood, and financial services.

EFTA publishes the full agreement structure, including goods and services annexes, on its [Viet Nam trade relations page](https://www.efta.int/trade-relations/free-trade-network/viet-nam).

---

## Negotiation history

According to [EFTA](https://www.efta.int/trade-relations/free-trade-network/viet-nam) and [Vietnam's Ministry of Industry and Trade (MOIT)](https://moit.gov.vn/en/news/signing-of-the-free-trade-agreement-between-viet-nam-and-the-member-states-of-the-european-free-trade-association-efta-.html):

- Talks **launched on 2 July 2012** in Hanoi.
- **16 formal rounds** ran until **2018**, when negotiations slowed.
- Negotiations **relaunched on 8 September 2025** in Geneva and completed **five further rounds**.
- A **joint announcement on 2 July 2026** confirmed that legal text was agreed.
- The agreement was **signed in Hanoi on 18 October 2026**, in the presence of Viet Nam's top leadership and ministers from all four EFTA states.

MOIT notes that the two sides held **21 official negotiation rounds** in total across the two phases.

---

## Why the agreement matters for bilateral trade

**EFTA trade statistics (goods, 2025):** EFTA reports bilateral trade of about **EUR 4.8 billion** in 2025, with Viet Nam recording a surplus of about **EUR 2.5 billion** (Swiss data exclude trade in gold). EFTA's goods exports to Viet Nam were about **EUR 1.1 billion**; imports from Viet Nam about **EUR 3.7 billion**.

**MOIT figures:** MOIT states that Viet Nam-EFTA trade has averaged **nearly USD 2 billion annually**, with complementary trade structures. Viet Nam's main exports to EFTA include **seafood, footwear, textiles and garments, machinery and equipment, electronics and components**. Imports from EFTA include **machinery, industrial equipment, chemicals, pharmaceuticals, and production inputs**.

**Investment (MOIT, end 2025):** Switzerland had **234 projects** with registered capital above **USD 2.4 billion**; Norway had **62 projects** above **USD 201 million**. EFTA investors are active in manufacturing, food, pharmaceuticals, energy, and technology.

These numbers illustrate why market access and predictable rules matter for both Vietnamese exporters and EFTA suppliers.

---

## Main chapters and coverage

MOIT and EFTA describe VEFTA as a **comprehensive, modern agreement**. Confirmed areas include:

### Trade in goods

- **Tariff elimination or reduction** through country-specific schedules (see annex list below).
- **Rules of origin** and origin documentation.
- **Sanitary and phytosanitary (SPS)** measures and **technical barriers to trade (TBT)**.
- **Customs procedures** and **trade facilitation**.
- **Trade remedies** (anti-dumping, safeguards, etc.).
- Dedicated provisions on **pharmaceutical products and medical devices** (Annex 2I).
- Viet Nam **export duty** schedule (Annex 2E) and goods subject to **specific measures** (Annex 2G).

**Tariff annexes (each party's commitments):**

| Annex | Content |
|---|---|
| 2A | Viet Nam's tariff commitments on goods originating in EFTA states |
| 2B | Iceland's commitments on goods originating in Viet Nam |
| 2C | Norway's commitments on goods originating in Viet Nam |
| 2D | Switzerland's commitments on goods originating in Viet Nam (also relevant for Liechtenstein in the EFTA customs arrangement) |

EFTA does not publish a single headline percentage for all Viet Nam lines in its public summary. **Product-by-product rates and phase-out periods are in the annex schedules.** Do not rely on media round numbers for Viet Nam's offers to EFTA unless you have checked the legal text.

**Illustrative Norway-to-Viet Nam outcomes (official Norwegian government figures):** Norway's Ministry of Foreign Affairs states that about **half** of Norwegian goods exports to Viet Nam will be **tariff-free at entry into force**, rising to **more than 98% tariff-free within seven years**. For **seafood**, Viet Nam currently applies tariffs of up to **15%** on Norwegian salmon and mackerel; **salmon** is to enter **tariff-free when the agreement enters into force**, with **mackerel tariffs phased out over three years** ([regjeringen.no, 18 October 2026](https://www.regjeringen.no/en/whats-new/undertegnet-frihandelsavtale-med-vietnam-apner-nye-muligheter-for-norske-bedrifter/id3178346/)).

### Rules of origin

Annex **2F** sets the origin rules, with:

- **Appendix 2F-a:** product-specific rules
- **Appendix 2F-b:** specimen **VN-EFTA** certificate of origin
- **Appendix 2F-c:** origin declaration
- **Appendix 2F-d:** products under the territoriality principle (Article 11)

Exporters will need to confirm whether their goods qualify under the product-specific rules and whether a certificate or approved exporter declaration is required for each shipment.

### Trade in services and investment

The agreement includes **services schedules** (Annex 4E and related sector annexes on movement of natural persons, financial services, telecommunications, and maritime transport) and **investment commitments** (Annex 5A schedules per party). EFTA and Norway highlight **facilitated investment and services trade** as a core benefit; detailed sector openings are in the appendices for each country.

### Government procurement

**Annex 7A** covers government procurement, opening selected public buying to cross-border competition according to the agreed thresholds and entities list.

### Intellectual property

**Annex 9A** addresses protection of intellectual property, aligned with modern FTA practice and relevant international standards.

### Trade and sustainable development

Both MOIT and EFTA reference a **trade and sustainable development** chapter. Norway describes it as **ambitious** in its signing press release. The [Viet Nam government portal](https://www.vietnam.vn/en/mo-ra-giai-doan-hop-tac-moi-giua-viet-nam-va-cac-nuoc-efta) reports cooperation themes discussed by ambassadors, including **offshore wind**, **low-emission shipping**, **marine aquaculture**, **circular economy**, and **forest protection**, as part of the broader bilateral agenda alongside the FTA.

### Other topics

Confirmed in official summaries: **competition**, **SMEs**, **dispute settlement**, **cooperation and capacity building**, and **bilateral side letters** between each EFTA state and Viet Nam regarding Article 10.16.

---

## Entry into force and ratification (what we know)

- **EFTA:** The [EFTA Viet Nam page](https://www.efta.int/trade-relations/free-trade-network/viet-nam) lists **Date of Entry Into Force: Pending** as of the signing.
- **Switzerland:** [SECO](https://www.seco.admin.ch/en/free-trade-agreement-vietnam) records the agreement as **concluded on 2 July 2026** and points to EFTA for updates. The Swiss Ambassador told the Viet Nam government portal that **parliamentary ratification** is the priority and that a **referendum** is possible under Switzerland's direct democracy if citizens request one ([vietnam.vn, 18 October 2026](https://www.vietnam.vn/en/mo-ra-giai-doan-hop-tac-moi-giua-viet-nam-va-cac-nuoc-efta)).
- **Norway:** The Norwegian Ambassador stated that the agreement **enters into force three months after Viet Nam and at least one EFTA member complete ratification**, and that Norway will submit the agreement to **Parliament** ([vietnam.vn, 18 October 2026](https://www.vietnam.vn/en/mo-ra-giai-doan-hop-tac-moi-giua-viet-nam-va-cac-nuoc-efta)). Treat this procedural detail as **reported by Norway's ambassador** until the final legal text is published in your jurisdiction.

**Not yet confirmed in primary legal text on public pages reviewed:** exact ratification timelines for Iceland, Liechtenstein, and Viet Nam's National Assembly, and whether all four EFTA states must ratify before benefits apply to each market. Check EFTA and MOIT for updated notices.

---

## Practical implications for businesses

### Vietnamese exporters to EFTA

- **Prepare origin paperwork early.** Without a valid VEFTA origin certificate or declaration, preferential rates will not apply even after entry into force.
- **Map HS codes** against Annex 2B to 2D schedules for Iceland, Norway, and Switzerland (and Liechtenstein's channel through the Swiss customs union for goods).
- **Seafood, footwear, textiles, and electronics** are already important export lines to EFTA; MOIT expects the FTA to support diversification and value-chain upgrading.
- **Sustainable production** is increasingly relevant for EFTA consumers; official commentary highlights environmental and labour-related expectations in trade and sustainable development chapters.

### EFTA exporters and investors into Viet Nam

- **Pharmaceuticals, machinery, and chemicals** are major import categories today; tariff phase-downs will affect landed cost once schedules apply.
- **Norwegian seafood** gains a clear, published tariff trajectory for salmon and mackerel (see Norwegian government figures above).
- **Swiss and other EFTA manufacturers** with existing Viet Nam operations (MOIT cites long-standing investors such as in precision engineering, food, and pharma) can plan pricing and sourcing against Annex 2A Viet Nam commitments.
- **Services and investment** openings depend on each party's Annex 4E/5A schedules; financial, telecom, and maritime annexes merit review for regulated sectors.

### Setting up or expanding a company in Viet Nam

An FTA does **not** replace Viet Nam's **investment licensing**, **tax**, or **immigration** rules. Foreign traders typically need a Vietnamese **limited liability company** (or branch, where permitted) with the correct **VSIC codes** for import/export, plus **work permits** or investor exemptions for foreign staff.

See our [company setup in Vietnam guide](/guides/company-setup-vietnam) and [company registration service](/services/company-setup). For tax on cross-border income, EFTA home countries' **double taxation agreements** with Viet Nam remain relevant alongside customs preferences ([tax treaty overview](/tax-treaty)).

### Relationship to EVFTA and other agreements

Viet Nam participates in **ASEAN**, **RCEP**, **CPTPP**, **EVFTA**, and bilateral deals. **VEFTA is additive:** it does not replace EVFTA for EU trade. Businesses should choose the **preferential scheme** that applies to each destination market and prove origin under that agreement's rules.

---

## Official sources used on this page

| Topic | Source |
|---|---|
| Signature, negotiation timeline, annex list, 2025 trade values | [EFTA: Viet Nam](https://www.efta.int/trade-relations/free-trade-network/viet-nam) |
| Signing ceremony, VEFTA scope, trade and FDI figures | [MOIT (English)](https://moit.gov.vn/en/news/signing-of-the-free-trade-agreement-between-viet-nam-and-the-member-states-of-the-european-free-trade-association-efta-.html) |
| Negotiations concluded (July 2026) | [EFTA news, 2 July 2026](https://www.efta.int/media-resources/news/efta-and-viet-nam-conclude-negotiations-free-trade-agreement) |
| Switzerland/EFTA status page | [SECO](https://www.seco.admin.ch/en/free-trade-agreement-vietnam) |
| Norwegian export tariff outcomes (salmon, mackerel, 98% within seven years) | [Norwegian government, 18 Oct 2026](https://www.regjeringen.no/en/whats-new/undertegnet-frihandelsavtale-med-vietnam-apner-nye-muligheter-for-norske-bedrifter/id3178346/) |
| Ratification process (Norway Parliament; Switzerland referendum possibility; three-month entry into force statement) | [Viet Nam government portal (vietnam.vn), 18 Oct 2026](https://www.vietnam.vn/en/mo-ra-giai-doan-hop-tac-moi-giua-viet-nam-va-cac-nuoc-efta) |

*Last updated: 19 October 2026. Preferential tariffs apply only after entry into force. Verify HS codes, origin rules, and licensing with customs authorities and qualified advisers before shipping or investing.*`,
    faqs: [
      {
        q: 'Is the EFTA-Vietnam free trade agreement in force yet?',
        a: 'No. As of 19 October 2026, EFTA lists entry into force as pending. The agreement was signed in Hanoi on 18 October 2026 but still requires ratification by Viet Nam and EFTA member states before preferential tariffs apply.',
      },
      {
        q: 'Which countries are covered by the EFTA-Vietnam FTA?',
        a: 'Viet Nam and all four EFTA members: Iceland, Liechtenstein, Norway, and Switzerland. Vietnam\'s Ministry of Industry and Trade refers to the deal as VEFTA.',
      },
      {
        q: 'How is the EFTA-Vietnam FTA different from the EU-Vietnam EVFTA?',
        a: 'EVFTA is between Viet Nam and the European Union. The EFTA agreement is separate and covers Iceland, Liechtenstein, Norway, and Switzerland only. Businesses need to use the correct agreement and rules of origin for each destination market.',
      },
      {
        q: 'Where are the tariff elimination schedules published?',
        a: 'EFTA\'s Viet Nam page lists annexes 2A (Viet Nam commitments on EFTA goods), 2B-2D (Iceland, Norway, and Switzerland commitments on Vietnamese goods), and related origin annexes. Line-by-line duty rates are in those legal schedules, not in press summaries.',
      },
      {
        q: 'What should exporters do before the agreement enters into force?',
        a: 'Classify products by HS code, review the relevant annex schedules, design origin compliance (including whether a VN-EFTA certificate or origin declaration is needed), and confirm SPS/TBT requirements for food, seafood, and regulated goods. MOIT and EFTA ambassadors have publicly encouraged businesses to prepare during the ratification period.',
      },
      {
        q: 'Does the FTA change visa or company registration rules in Vietnam?',
        a: 'No. Market access for goods and services under the FTA is separate from immigration and investment licensing. Foreigners still need appropriate visas, work permits or investor exemptions, and a correctly registered Vietnamese entity to trade or operate locally.',
      },
    ],
  },

  'best-esim-vietnam': bestEsimVietnamGuide,

  'how-long-can-you-stay-in-vietnam': howLongGuide,
  'living-in-vietnam': livingInVietnamGuide,
};

export function getGuideBySlug(slug: string): Guide | null {
  return guidesData[slug] || null;
}

export function getAllGuides(): Guide[] {
  return Object.values(guidesData).sort(
    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );
}

export function getAllGuideSlugs(): string[] {
  return Object.keys(guidesData);
}

export function getGuidesByCategory(category: string): Guide[] {
  return getAllGuides().filter((g) => g.category === category);
}

export function getAllGuideCategories(): string[] {
  return [...new Set(getAllGuides().map((g) => g.category))];
}
