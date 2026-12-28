import type { Metadata } from '@/lib/metadata';
import { buildAlternates } from '@/lib/seo';
import { pageTitle } from '@/lib/pageTitle';
import { Link } from '@/i18n/config';
import AnimateOnScroll from '@/components/AnimateOnScroll';

export const metadata: Metadata = {
  title: pageTitle('Vietnam Compliance Calendar 2027'),
  description:
    'Complete Vietnam business compliance calendar for 2027. Monthly and quarterly tax deadlines, PIT withholding, VAT, provisional CIT, social insurance, public holidays and annual filing dates for foreign-owned companies.',
  keywords: [
    'Vietnam tax deadline 2027',
    'Vietnam compliance calendar',
    'Vietnam VAT filing deadline',
    'Vietnam PIT withholding deadline',
    'Vietnam social insurance deadline',
    'Vietnam CIT annual filing',
    'Vietnam business compliance',
    'Vietnam accounting deadlines',
  ],
  alternates: buildAlternates('/vietnam-compliance-calendar'),
};

type ObligationFreq = 'monthly' | 'quarterly' | 'annual' | 'one-off';
type ObligationTag = 'tax' | 'hr' | 'company' | 'pit';

interface Obligation {
  deadline: string;
  title: string;
  detail: string;
  freq: ObligationFreq;
  tags: ObligationTag[];
}

const MONTHS = [
  {
    month: 'January',
    obligations: [
      {
        deadline: '1 Jan',
        title: 'New Year Holiday',
        detail: 'Public holiday, Friday 1 January 2027.',
        freq: 'annual',
        tags: ['company'],
      },
      {
        deadline: '20 Jan',
        title: 'Monthly VAT Declaration - December',
        detail: 'VAT return for December (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '1 Feb',
        title: 'Q4 2026 Quarterly VAT and PIT',
        detail: 'Quarterly VAT and PIT withholding for Q4 2026. The statutory date, 31 January, is a Sunday, so the deadline shifts to Monday 1 February.',
        freq: 'quarterly',
        tags: ['tax', 'pit'],
      },
      {
        deadline: '1 Feb',
        title: 'Q4 2026 Provisional CIT Payment',
        detail: 'Provisional CIT for Q4 2026, shifted from Sunday 31 January to Monday 1 February. Together the four 2026 provisional payments must cover at least 80% of the final liability.',
        freq: 'quarterly',
        tags: ['tax'],
      },
      {
        deadline: 'No date',
        title: 'No Business Licence Fee',
        detail: 'The annual business licence fee was abolished from 1 January 2026 (Resolution 198/2025/QH15). Nothing is due in January.',
        freq: 'annual',
        tags: ['company', 'tax'],
      },
      {
        deadline: '31 Jan',
        title: 'Social Insurance - December Payment',
        detail: 'Monthly SI/HI/UI contributions for December.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'February',
    obligations: [
      {
        deadline: '4 to 10 Feb',
        title: 'Tet Holiday',
        detail: 'Lunar New Year falls on Saturday 6 February 2027. Public sector offices close Thursday 4 to Wednesday 10 February (Notice 11483/TB-BNV). Private employers choose one of three five-day options and must notify staff at least 30 days ahead. Plan February filings around the break.',
        freq: 'annual',
        tags: ['company', 'hr'],
      },
      {
        deadline: '22 Feb',
        title: 'Monthly VAT Declaration - January',
        detail: 'VAT return for January (monthly filers). 20 February is a Saturday, so the deadline shifts to Monday 22 February.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '28 Feb',
        title: 'Social Insurance - January Payment',
        detail: 'Monthly SI/HI/UI contributions for January.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'March',
    obligations: [
      {
        deadline: '22 Mar',
        title: 'Monthly VAT Declaration - February',
        detail: 'VAT return for February (monthly filers). 20 March is a Saturday, so the deadline shifts to Monday 22 March.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '31 Mar',
        title: 'Annual CIT Finalisation',
        detail: 'Submit the annual CIT return for 2026 and pay any shortfall after provisional payments.',
        freq: 'annual',
        tags: ['tax'],
      },
      {
        deadline: '31 Mar',
        title: 'Employer PIT Finalisation',
        detail: 'Employers finalise 2026 PIT for employees who authorise the company to finalise on their behalf. Individuals who self-finalise have until 30 April.',
        freq: 'annual',
        tags: ['pit'],
      },
      {
        deadline: '31 Mar',
        title: 'Audited Financial Statements (FDI companies)',
        detail: 'Foreign-invested companies submit audited financial statements within 90 days of fiscal year end. For a 31 December year end, that is 31 March.',
        freq: 'annual',
        tags: ['company'],
      },
      {
        deadline: '31 Mar',
        title: 'Social Insurance - February Payment',
        detail: 'Monthly SI/HI/UI contributions for February.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'April',
    obligations: [
      {
        deadline: '16 Apr',
        title: 'Hung Kings Holiday',
        detail: 'Public holiday, Friday 16 April 2027.',
        freq: 'annual',
        tags: ['company'],
      },
      {
        deadline: '20 Apr',
        title: 'Monthly VAT Declaration - March',
        detail: 'VAT return for March (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '29 Apr',
        title: 'Q1 Quarterly VAT and PIT',
        detail: 'Quarterly VAT and PIT withholding for Q1. The statutory date, 30 April, is Reunification Day, a public holiday. File by Thursday 29 April to be safe, or confirm the shift with your tax office.',
        freq: 'quarterly',
        tags: ['tax', 'pit'],
      },
      {
        deadline: '29 Apr',
        title: 'Q1 Provisional CIT Payment',
        detail: 'Provisional CIT for Q1. 30 April is a public holiday, so pay by 29 April or confirm the shifted date.',
        freq: 'quarterly',
        tags: ['tax'],
      },
      {
        deadline: '29 Apr',
        title: 'Individual PIT Finalisation',
        detail: 'Individuals who self-finalise 2026 PIT must file by 30 April, which is a public holiday in 2027. File by 29 April or confirm the shift. This is also where medical and tuition deductions are claimed.',
        freq: 'annual',
        tags: ['pit'],
      },
      {
        deadline: '30 Apr',
        title: 'Social Insurance - March Payment',
        detail: 'Monthly SI/HI/UI contributions for March.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'May',
    obligations: [
      {
        deadline: '1 May',
        title: 'Labour Day Holiday',
        detail: 'Public holiday, Saturday 1 May 2027, following Reunification Day on Friday 30 April.',
        freq: 'annual',
        tags: ['company'],
      },
      {
        deadline: '20 May',
        title: 'Monthly VAT Declaration - April',
        detail: 'VAT return for April (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '31 May',
        title: 'Social Insurance - April Payment',
        detail: 'Monthly SI/HI/UI contributions for April.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'June',
    obligations: [
      {
        deadline: '21 Jun',
        title: 'Monthly VAT Declaration - May',
        detail: 'VAT return for May (monthly filers). 20 June is a Sunday, so the deadline shifts to Monday 21 June.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '30 Jun',
        title: 'Social Insurance - May Payment',
        detail: 'Monthly SI/HI/UI contributions for May.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'July',
    obligations: [
      {
        deadline: '20 Jul',
        title: 'Monthly VAT Declaration - June',
        detail: 'VAT return for June (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '27 Jul',
        title: 'War Invalids and Martyrs Day',
        detail: 'New public holiday from 2027 under Law 52/2026/QH16, Tuesday 27 July.',
        freq: 'annual',
        tags: ['company', 'hr'],
      },
      {
        deadline: '2 Aug',
        title: 'Q2 Quarterly VAT and PIT',
        detail: 'Quarterly VAT and PIT withholding for Q2. 31 July is a Saturday, so the deadline shifts to Monday 2 August.',
        freq: 'quarterly',
        tags: ['tax', 'pit'],
      },
      {
        deadline: '2 Aug',
        title: 'Q2 Provisional CIT Payment',
        detail: 'Provisional CIT for Q2, shifted from Saturday 31 July to Monday 2 August.',
        freq: 'quarterly',
        tags: ['tax'],
      },
      {
        deadline: '31 Jul',
        title: 'Social Insurance - June Payment',
        detail: 'Monthly SI/HI/UI contributions for June.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'August',
    obligations: [
      {
        deadline: '20 Aug',
        title: 'Monthly VAT Declaration - July',
        detail: 'VAT return for July (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '31 Aug',
        title: 'Social Insurance - July Payment',
        detail: 'Monthly SI/HI/UI contributions for July.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'September',
    obligations: [
      {
        deadline: '2 to 5 Sep',
        title: 'National Day Holiday',
        detail: 'National Day, Thursday 2 and Friday 3 September 2027, with the public sector break running 2 to 5 September.',
        freq: 'annual',
        tags: ['company'],
      },
      {
        deadline: '20 Sep',
        title: 'Monthly VAT Declaration - August',
        detail: 'VAT return for August (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '30 Sep',
        title: 'Social Insurance - August Payment',
        detail: 'Monthly SI/HI/UI contributions for August.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'October',
    obligations: [
      {
        deadline: '20 Oct',
        title: 'Monthly VAT Declaration - September',
        detail: 'VAT return for September (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '1 Nov',
        title: 'Q3 Quarterly VAT and PIT',
        detail: 'Quarterly VAT and PIT withholding for Q3. 31 October is a Sunday, so the deadline shifts to Monday 1 November.',
        freq: 'quarterly',
        tags: ['tax', 'pit'],
      },
      {
        deadline: '1 Nov',
        title: 'Q3 Provisional CIT Payment',
        detail: 'Provisional CIT for Q3, shifted from Sunday 31 October to Monday 1 November.',
        freq: 'quarterly',
        tags: ['tax'],
      },
      {
        deadline: '31 Oct',
        title: 'Social Insurance - September Payment',
        detail: 'Monthly SI/HI/UI contributions for September.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'November',
    obligations: [
      {
        deadline: '22 Nov',
        title: 'Monthly VAT Declaration - October',
        detail: 'VAT return for October (monthly filers). 20 November is a Saturday, so the deadline shifts to Monday 22 November.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '24 Nov',
        title: 'Vietnam Culture Day',
        detail: 'New public holiday from 2027 under Law 52/2026/QH16, Wednesday 24 November.',
        freq: 'annual',
        tags: ['company', 'hr'],
      },
      {
        deadline: '30 Nov',
        title: 'Social Insurance - October Payment',
        detail: 'Monthly SI/HI/UI contributions for October.',
        freq: 'monthly',
        tags: ['hr'],
      },
    ] as Obligation[],
  },
  {
    month: 'December',
    obligations: [
      {
        deadline: '20 Dec',
        title: 'Monthly VAT Declaration - November',
        detail: 'VAT return for November (monthly filers: prior-year revenue over VND 50 billion). Payment due same day.',
        freq: 'monthly',
        tags: ['tax'],
      },
      {
        deadline: '30 Dec',
        title: 'Dependant Registration Deadline (safe date)',
        detail: 'Register PIT dependants and submit supporting documents before 31 December 2027 for them to count in the 2027 tax year, so finish by 30 December 2027 to be safe (Decree 253/2026/ND-CP, Article 48(2)(a)).',
        freq: 'annual',
        tags: ['pit'],
      },
      {
        deadline: '31 Dec',
        title: 'Social Insurance - November Payment',
        detail: 'Monthly SI/HI/UI contributions for November.',
        freq: 'monthly',
        tags: ['hr'],
      },
      {
        deadline: '31 Jan 2028',
        title: 'Q4 Quarterly VAT, PIT and Provisional CIT',
        detail: 'Q4 obligations fall on 31 January 2028, not in December. Do not pay Q4 provisional CIT early by mistake; plan January cash flow for it.',
        freq: 'quarterly',
        tags: ['tax', 'pit'],
      },
    ] as Obligation[],
  },
];

const TAG_STYLES: Record<ObligationTag, string> = {
  tax: 'bg-blue-100 text-blue-700',
  hr: 'bg-purple-100 text-purple-700',
  company: 'bg-amber-100 text-amber-700',
  pit: 'bg-emerald-100 text-emerald-700',
};

const TAG_LABELS: Record<ObligationTag, string> = {
  tax: 'VAT / CIT',
  hr: 'HR / SI',
  company: 'Company',
  pit: 'PIT',
};

const FREQ_STYLES: Record<ObligationFreq, string> = {
  monthly: 'bg-gray-100 text-gray-600',
  quarterly: 'bg-indigo-50 text-indigo-600',
  annual: 'bg-rose-50 text-rose-600',
  'one-off': 'bg-orange-50 text-orange-600',
};

const complianceCalendarSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Vietnam Compliance Calendar 2027',
  url: 'https://www.vietnamlaunchpad.com/vietnam-compliance-calendar',
  description:
    'Monthly compliance deadlines for businesses operating in Vietnam: VAT, PIT, CIT, social insurance, and annual filings.',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vietnamlaunchpad.com' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Vietnam Compliance Calendar',
        item: 'https://www.vietnamlaunchpad.com/vietnam-compliance-calendar',
      },
    ],
  },
};

export default function ComplianceCalendarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(complianceCalendarSchema) }}
      />
    <div className="min-h-screen">
      <main id="main" tabIndex={-1}>

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-primary-950 text-white pt-32 pb-16 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px]" />
          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-white/70 mb-6">
                <svg className="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Free Resource
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4 leading-tight">
                Vietnam Business<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-primary-400">
                  Compliance Calendar 2027
                </span>
              </h1>
              <p className="text-xl text-white/60 mb-6">
                Every tax, HR, and filing deadline your Vietnam business needs to hit in 2027, with weekend and holiday shifts worked out. Last updated December 2026.
              </p>

              {/* Legend */}
              <div className="flex flex-wrap gap-2">
                {(Object.keys(TAG_LABELS) as ObligationTag[]).map((tag) => (
                  <span key={tag} className={`px-3 py-1 rounded-full text-xs font-semibold ${TAG_STYLES[tag]}`}>
                    {TAG_LABELS[tag]}
                  </span>
                ))}
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700">Annual</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">Quarterly</span>
              </div>
            </div>
          </div>
        </section>

        {/* Important notes */}
        <section className="bg-amber-50 border-b border-amber-100">
          <div className="container mx-auto px-4 md:px-8 py-4">
            <p className="text-sm text-amber-800">
              <strong>How filing works in 2027:</strong> Monthly VAT applies where prior-year revenue is over VND 50 billion. Quarterly VAT applies at VND 50 billion or under, and to new companies in their first year. PIT withholding has been declared quarterly since 1 July 2026 (Circular 89/2026/TT-BTC). Provisional CIT is paid quarterly with no return. Deadlines that fall on weekends or public holidays shift to the next working day, and the shifted dates are shown below. The business licence fee was abolished from 2026, so nothing is due in January. All times are Vietnam local time (ICT, UTC+7).
            </p>
          </div>
        </section>

        {/* Calendar */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto space-y-10">
              {MONTHS.map((m) => (
                <AnimateOnScroll key={m.month}>
                  <div>
                    <h2 className="text-xl font-display font-bold text-gray-900 mb-4 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </span>
                      {m.month}
                    </h2>
                    <div className="rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-50">
                      {m.obligations.map((ob, i) => (
                        <div key={i} className={`flex gap-4 p-5 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                          <div className="shrink-0 w-20 text-center">
                            <span className="text-sm font-bold text-primary-700 bg-primary-50 px-2 py-1 rounded-lg block">
                              {ob.deadline}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="text-sm font-semibold text-gray-900">{ob.title}</h3>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${FREQ_STYLES[ob.freq]}`}>
                                {ob.freq}
                              </span>
                              {ob.tags.map((tag) => (
                                <span key={tag} className={`px-2 py-0.5 rounded-full text-xs font-medium ${TAG_STYLES[tag]}`}>
                                  {TAG_LABELS[tag]}
                                </span>
                              ))}
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">{ob.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Ongoing monthly obligations */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <AnimateOnScroll>
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Ongoing Monthly Obligations</h2>
                <p className="text-gray-500 text-sm mb-6">These apply every month for most businesses in Vietnam.</p>
              </AnimateOnScroll>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: 'VAT Declaration', deadline: '20th monthly, quarter-end quarterly', desc: 'Monthly filers (prior-year revenue over VND 50 billion) file by the 20th of the following month. Quarterly filers file by the last day of the month after the quarter.', tag: 'tax' as ObligationTag },
                  { title: 'PIT Withholding', deadline: 'Quarterly, month after quarter', desc: 'PIT withholding is declared quarterly since 1 July 2026, by the last day of the month after the quarter. Employers finalise by 31 March, individuals by 30 April.', tag: 'pit' as ObligationTag },
                  { title: 'Social Insurance', deadline: 'Last day of month', desc: 'Pay SI (17.5% employer + 8% employee), HI (3% + 1.5%), and UI (1% + 1%) for each enrolled employee.', tag: 'hr' as ObligationTag },
                  { title: 'Provisional CIT', deadline: 'Last day of month after quarter', desc: 'Quarterly provisional CIT payment, no return. The four payments must cover at least 80% of the final liability or 0.03% daily late interest applies to the shortfall. Q4 falls on 31 January.', tag: 'tax' as ObligationTag },
                  { title: 'Payroll Records', deadline: 'Ongoing', desc: 'Maintain monthly payroll records, labor contracts, and timesheets. Required for audit and SI compliance.', tag: 'hr' as ObligationTag },
                  { title: 'Invoice Management', deadline: 'Ongoing', desc: 'Issue and receive VAT invoices (e-invoices mandatory for most businesses). Report issued invoices monthly.', tag: 'tax' as ObligationTag },
                ].map((item, i) => (
                  <AnimateOnScroll key={i} animation="fade-up">
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${TAG_STYLES[item.tag]}`}>
                          {TAG_LABELS[item.tag]}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-primary-700 mb-2">Due: {item.deadline}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Payroll numbers and sources */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
              <AnimateOnScroll>
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Payroll Numbers for 2027</h2>
                <p className="text-gray-500 text-sm mb-6">Regional minimum wages rise on 1 January 2027 (Decree 399/2026/ND-CP): Region I VND 5.70 million, Region II VND 5.08 million, Region III VND 4.45 million, Region IV VND 4.04 million a month. The social and health insurance salary cap is VND 50.6 million (reference level VND 2.53 million, Decree 161/2026/ND-CP). The unemployment insurance cap is 20 times the regional minimum wage, VND 114 million in Region I. Contribution rates: Vietnamese staff, employer 21.5% and employee 10.5%; foreign staff, employer 20.5% and employee 9.5%, with no unemployment insurance.</p>
                <p className="text-gray-500 text-sm">Sources: Law on Tax Administration 108/2025/QH15 and Decree 252/2026/ND-CP for deadlines, Resolution 198/2025/QH15 for the abolished licence fee, Circular 89/2026/TT-BTC for quarterly PIT, Notice 11483/TB-BNV for Tet, Law 52/2026/QH16 for the new holidays, Decree 399/2026/ND-CP for minimum wages. This calendar is general information, not tax advice. Confirm shifted holiday dates with your tax office. See also our <Link href="/guides/taxes" className="text-primary-700 font-medium">Vietnam Personal Income Tax guide</Link> and <Link href="/guides/company-setup-vietnam" className="text-primary-700 font-medium">company setup guide</Link>.</p>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/images/backgrounds/vietnam-landscape.jpg')` }} />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-800/90 to-slate-900/95" />
          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <AnimateOnScroll animation="scale" className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-display font-bold text-white mb-4">
                Let Us Handle Your Compliance
              </h2>
              <p className="text-lg text-white/70 mb-8">
                Never miss a deadline. Our accounting team files your VAT, PIT withholding and social insurance, and handles your annual CIT and PIT finalisation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-white text-primary-700 px-8 py-4 rounded-full text-base font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Free Consultation
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/services/accounting-bookkeeping"
                  className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full text-base font-bold hover:bg-white/20 transition-all duration-300"
                >
                  Accounting Service
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

      </main>
    </div>
    </>
  );
}
