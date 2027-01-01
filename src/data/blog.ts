export interface BlogPost {
  slug: string;
  title: string;
  /** Page title body, without the brand. Defaults to the title. */
  metaTitle?: string;
  excerpt: string;
  author: string;
  date: string;
  lastUpdated?: string;
  readTime: string;
  category: string;
  image?: string;
  content: string;
  /** Visible FAQ section, repeated here for FAQPage structured data. */
  faqs?: { q: string; a: string }[];
  /** Kept for reference only: no page, listing, sitemap or RSS entry. Its URL redirects in public/_redirects. */
  unpublished?: boolean;
}

export const blogPosts: Record<string, BlogPost> = {
  'what-changes-vietnam-1-january-2027': {
    slug: 'what-changes-vietnam-1-january-2027',
    title: 'What Changes in Vietnam on 1 January 2027',
    metaTitle: 'What Changes in Vietnam on 1 January 2027',
    excerpt: 'Resolution 59 takes effect, regional minimum wages rise, and Decree 393 is already in force. What actually changes on 1 January 2027, and what does not.',
    author: 'Vietnam Launchpad Team',
    date: '2027-01-01',
    lastUpdated: '2027-01-01',
    readTime: '6 min read',
    category: 'Visas & Immigration',
    content: `
1 January 2027 is a real date in several Vietnamese instruments, but only some of them create rights on the day. Here is what actually changes, what already changed in December, and what is still only direction.

## Resolution 59 Takes Effect, But No New Visa Opens

Resolution 59/2026/QH16, passed on 21 November 2026, takes effect on 1 January 2027 and runs to 31 December 2036. Article 11 provides for a controlled pilot of visa and residence rules for foreigners who work remotely, and for long-stay medical visitors.

That is a framework, not an application. A draft implementing decree was published for comment in December 2026, proposing stays of up to 12 months, but as of 1 January 2027 no signed decree, income level, fee, start date or application form had been published, and the pilot still needs its own Government decision. There is no digital nomad visa to apply for yet, and it is not a Golden Visa. See our [2027 visa changes update](/blog/vietnam-visa-changes-2027), [Golden Visa guide](/guides/golden-visa-vietnam), [digital nomads guide](/guides/digital-nomads) and [retirement guide](/guides/retirement).

## Decree 393 Is Already in Force

The foreign worker rules in Decree 393/2026/ND-CP took effect on 5 December 2026, replacing Decree 219/2025/ND-CP. January is when employers feel it in renewals: 18 work permit exemption cases, the VND 3 billion owner test, and the notice route for owners and spouses. See our [Decree 393 update](/blog/vietnam-work-permit-exemptions-decree-393-2026), [working in Vietnam guide](/guides/working-in-vietnam) and [company setup guide](/guides/company-setup-vietnam).

## Payroll Numbers Move on 1 January

Regional minimum wages rise under Decree 399/2026/ND-CP: Region I VND 5.70 million, Region II VND 5.08 million, Region III VND 4.45 million and Region IV VND 4.04 million a month. The unemployment insurance ceiling, 20 times the regional minimum wage, rises to VND 114 million in Region I. The social and health insurance cap stays at VND 50.6 million, based on the VND 2.53 million reference level in place since 1 July 2026.

Two new public holidays arrive later in 2027 under Law 52/2026/QH16, in force from 1 March 2027: 27 July and 24 November, taking the total to 13 paid days. Our [2027 compliance calendar](/vietnam-compliance-calendar) and [salary calculator](/tools/salary-calculator) carry the updated figures.

## Tax: Nothing New on the Day, Finalisation Is the Test

No new personal income tax rate starts on 1 January. The 5-bracket schedule and deductions of VND 15.5 million a month personal and VND 6.2 million per registered dependant applied across 2026, and dependants for 2026 had to be registered before 31 December 2026. Employer finalisation falls on 31 March 2027 and individual self-finalisation on 30 April 2027, with the calendar advising filing by 29 April because 30 April is Reunification Day. The business licence fee stays abolished. See our [personal income tax guide](/guides/taxes) and [compliance calendar](/vietnam-compliance-calendar).

## What Does Not Change

- The 90-day e-visa and the visa-free entry list are unchanged.
- Temporary Residence Card routes are unchanged. Investor DT visas still run to a maximum of 5 years, with a DT1 residence card of up to 10 years.
- Most employees still need a work permit or a documented exemption.
- The standard corporate income tax rate is still 20%.

If you are planning a move, a hire or a company setup this quarter, [book a free consultation](/contact) and we will map the route that exists today, not the one in the headlines.

---

*Published 1 January 2027. General information only, not legal or tax advice. Confirm current requirements before acting.*
    `
  },

  'vietnam-airbnb-apartment-rental-law-2027': {
    slug: 'vietnam-airbnb-apartment-rental-law-2027',
    title: "Is Airbnb Legal in Vietnam? The 2027 Apartment Rental Law: What's Official, and What Isn't",
    metaTitle: 'Is Airbnb Legal in Vietnam? 2027 Law',
    excerpt: "Vietnam's amended Housing Law lets apartments be rented for accommodation from 1 July 2027. What's legal now, what changes, and what is still to be set.",
    author: 'Vietnam Launchpad Team',
    date: '2026-11-24',
    lastUpdated: '2026-11-24',
    readTime: '19 min read',
    category: 'Housing & Real Estate',
    faqs: [
      {
        q: 'Is Airbnb legal in Vietnam right now?',
        a: 'Not nationally for apartments. The amended Housing Law allows apartments to be rented for accommodation from 1 July 2027. Until then, the 2023 Housing Law applies and Decree 339/2026/ND-CP fines the use of apartments for non-residential purposes. Ho Chi Minh City already allows apartments registered as tourist accommodation establishments.',
      },
      {
        q: 'When does the new apartment rental rule start?',
        a: 'On 1 July 2027. The National Assembly passed the amended Housing Law on 21 November 2026, with 467 of 485 deputies voting in favour. The gazetted text and the implementing rules have not been published yet.',
      },
      {
        q: 'What is the fine for renting an apartment as an Airbnb today?',
        a: 'Under Decree 339/2026/ND-CP, using an apartment for non-residential purposes carries a fine of VND 100 to 130 million for individuals and VND 200 to 260 million for organisations. The owner is also required to use the apartment for living again.',
      },
      {
        q: 'Can I legally run an Airbnb in Ho Chi Minh City?',
        a: "Only through the city's tourist apartment route. Under Decision 19/2026/QD-UBND, the apartment must be registered as a tourist accommodation establishment, and the operator must meet its tax, residence declaration, fire safety and other legal duties. If you are a foreigner, how you can operate is not yet settled, so get advice before you start.",
      },
      {
        q: 'Do I need to register my stay if I book an Airbnb in Vietnam?',
        a: 'Your host must declare your temporary residence to the police, not you. An electronic declaration must be made immediately on your arrival. A paper declaration must be made within 12 hours, or 24 hours in remote areas. Ask your host to confirm it has been done.',
      },
      {
        q: 'Can foreigners rent out their Vietnam apartment on Airbnb?',
        a: 'This is not settled. Today, a foreign owner can lease an apartment for living after giving written notice to the housing authority, and must pay tax on the rental income. Whether foreign owners get the new right to rent for accommodation from 1 July 2027, and how a foreigner can run short-stay rentals, is not yet confirmed in the published text.',
      },
      {
        q: 'How much tax do Airbnb hosts pay in Vietnam?',
        a: 'Household and individual businesses with revenue up to VND 1 billion a year pay no VAT or personal income tax, and e-invoices are required above that. We have not confirmed the rates for nightly apartment rentals, so we do not give figures. Check your own position before you start hosting.',
      },
      {
        q: 'Can foreigners still buy houses in Vietnam after 2027?',
        a: 'Apartments, yes: the cap of 30% of apartments per building and the 50-year term with one extension continue under the amended law. Houses are less certain. The amended Housing Law is reported to limit foreigners to apartments from 1 July 2027, but this is not yet confirmed in the gazetted text, and transition rules for existing owners are not known.',
      },
    ],
    content: `
On the morning of 21 November 2026, Vietnam's National Assembly passed the **amended Housing Law**. 467 of 485 deputies voted in favour. It takes effect on **1 July 2027**, and it allows apartments to be rented for accommodation, not only for people to live in.

The most important point for guests, hosts and owners: **nothing changes yet**. Until 1 July 2027, the 2023 Housing Law and the fines in Decree 339/2026/ND-CP still apply. The detailed rules that will decide which buildings qualify and how guests are managed have not been published.

Here is what is settled, what is not, and what it means if you are booking an Airbnb in Vietnam, renting long term, or own an apartment here.

## Is Airbnb legal in Vietnam? The short answer

Not yet, for apartments nationally. The amended Housing Law, passed on 21 November 2026, allows apartments to be rented for accommodation from 1 July 2027. Until then, the 2023 Housing Law applies and Decree 339 fines the use of apartments for non-residential purposes. Ho Chi Minh City already allows registered tourist apartments.

### When does the new law take effect?

On 1 July 2027. The National Assembly passed it on 21 November 2026, at the 2nd session of the 16th National Assembly.

### What exactly changed?

As reported, Article 3 now bans using apartments for non-residential purposes "except when rented out for living or accommodation", and Article 12 adds the owner's right to rent an apartment for accommodation. These article numbers come from press reports of the passed law. The final text has not yet been gazetted.

### What is the fine today?

Under Decree 339/2026/ND-CP, using an apartment for non-residential purposes carries a fine of VND 100 to 130 million for individuals and VND 200 to 260 million for organisations. The owner is also required to use the apartment for living again.

### Do foreign guests need to be registered?

Yes. The host declares a foreign guest's temporary residence to the police. An electronic declaration must be made immediately on arrival. A paper declaration must be made within 12 hours, or 24 hours in remote areas.

## What's official and what isn't yet

As of 24 November 2026, the gazetted text of the amended Housing Law has not been published. This post is based on the Government's report of the vote, the decrees and decisions already in force, and reputable press reports of the passed law. Each is listed in the Sources section below.

| Item | Status | Source |
|---|---|---|
| Passed on 21 November 2026, 467 of 485 deputies in favour | Official | Government portal, chinhphu.vn |
| Takes effect on 1 July 2027 | Official | Government portal, VnExpress, Tuoi Tre |
| 13 chapters and 129 articles | Official | Government portal |
| Apartments may be rented out for living or accommodation, reported as Article 3 | Official, article number as reported | VnExpress, Tuoi Tre |
| Owners' right to rent for accommodation, reported as Article 12 | Official, article number as reported | VnExpress, Bao Phap Luat |
| Accommodation rental subject to security and order conditions under the apartment management regulation | Official | VnExpress, 1thegioi, Bao Phap Luat |
| Foreign owners: up to 30% of apartments per building, 50 years plus one extension | Official | Tuoi Tre News, Bao Phap Luat |
| Current fines: VND 100 to 130 million for individuals, VND 200 to 260 million for organisations | In force since 26 August 2026 | Official Gazette, Decree 339/2026/ND-CP |
| Ho Chi Minh City tourist apartments must register as tourist accommodation establishments | In force since 25 April 2026 | Ho Chi Minh City Official Gazette, Decision 19/2026/QD-UBND |
| Paper declaration of foreign guests within 12 hours, or 24 hours in remote areas | In force | Law 47/2014/QH13, Article 33 |
| Electronic declaration of foreign guests immediately on arrival | Issued, dated 9 June 2026 | Circular 87/2026/TT-BCA, via LuatVietnam |
| No VAT or personal income tax on household and individual business revenue up to VND 1 billion a year | In force | Decree 141/2026/ND-CP, Government portal |
| Law number and signing date | Awaiting gazetted text | Not yet published |
| Final article numbers and wording | Awaiting gazetted text | Press reports only |
| Rules on building eligibility, fire safety and guest management | Not yet issued | No implementing decree published |
| Revised apartment management regulation | Not yet issued | No new circular published |
| Whether foreign owners get the right to rent for accommodation | Not yet confirmed in the published text | Press reports do not settle it |
| Which body foreign owners notify before leasing | Not yet confirmed | Draft text named the commune People's Committee |
| Foreigners limited to apartments from 1 July 2027 | Reported, pending gazetted text | Bao Phap Luat |
| Tax rates for nightly apartment rentals | Not yet confirmed by us | No figures given |
| A Hanoi rule on short stays in apartments | We have not found a 2026 Hanoi rule | None found |
| Whether Decree 339 will be amended to match the new law | Not yet issued | No amending decree published |

## What the amended Housing Law changes

### Before: a ban on non-residential use

Under the 2023 Housing Law, apartments may not be used for non-residential purposes. Renting an apartment out for people to live in is allowed. Renting it out for accommodation, the kind of stay people book through Airbnb, is not listed as a permitted use. That is the gap the amendment closes.

### After: renting for living or accommodation

As reported, the amended law keeps the ban on non-residential use but adds an exception for apartments rented out for living or accommodation (cho thue de o hoac luu tru). It also adds renting for accommodation to the rights of apartment owners, alongside living in the apartment and renting it out for living.

Earlier drafts used the words "short-term". That wording was removed from the final version, so the law permits renting for living or accommodation without a short-term limit.

### What "accommodation" means

The Vietnamese term is luu tru. Tuoi Tre reports that the Residence Law 2020 defines this kind of stay as one of under 30 days.

### Conditions still to come

The new right comes with conditions. Owners must meet security and order conditions under the regulation on the management and use of apartment buildings. The implementing decrees on which buildings qualify, fire safety and guest management have not been issued, and the market has to wait for them.

Industry voices have made suggestions. Le Hoang Chau, chair of the Ho Chi Minh City Real Estate Association (HoREA), has proposed higher management fees, residence registration, standard building rules, fire insurance and fire extinguishers for apartments used this way. These are proposals, not rules.

## Until 1 July 2027: what applies now

The new right does not apply yet. Until 1 July 2027, the 2023 Housing Law stays in force, and so do the fines.

Decree 339/2026/ND-CP on administrative penalties in construction and housing was issued and took effect on 26 August 2026. It replaced Decree 16/2022/ND-CP. Article 62(3)(d) fines "using an apartment for non-residential purposes, except renting it out for living under housing law":

- **Individuals:** VND 100 to 130 million. Household businesses are fined at the individual rate.
- **Organisations:** VND 200 to 260 million, double the individual amount.
- **Remedy:** the owner is required to use the apartment for living again.

In the view of Ho Chi Minh City lawyer Nguyen Hong Thao, as reported by Dan Tri, renting an apartment by the night is not automatically a breach. Authorities look at the actual use, the operating model, the length of stay, guest turnover and the services offered. This is a lawyer's opinion, not a ruling or official guidance.

It is not yet confirmed whether Decree 339 will be amended to match the new law.

## Ho Chi Minh City vs Hanoi

### Ho Chi Minh City

Ho Chi Minh City already has its own rule. Decision 19/2026/QD-UBND, issued on 11 April 2026 and in force since 25 April 2026, sets the city's regulation on managing and using apartment buildings. It replaced Decision 26/2025/QD-UBND and Binh Duong's Decision 16/2021.

Under Decision 19:

- Renting out a tourist apartment (can ho du lich) requires registering it as a tourist accommodation establishment and following tourism law. The city treats Airbnb-style stays as tourist accommodation, not ordinary housing rental.
- Operators must comply with housing, real estate business, tax, residence, security, e-commerce, tourism, sanitation and fire safety law.
- Operators must declare their tenants' temporary residence or stay, and make tenants follow the building rules.
- Apartments must be used in line with their type, function and approved design.
- Rental contracts can be written or electronic, and do not need to be notarised.

For more on the city, see our guide to [living in Ho Chi Minh City](/guides/ho-chi-minh-city).

### Hanoi

We have not found a 2026 Hanoi rule on short stays in apartments. VnExpress reports that Hanoi and Ho Chi Minh City had both moved to tighten short-term rental in apartments under the 2023 law. The national rules apply in Hanoi: the 2023 Housing Law and Decree 339 until 1 July 2027, then the amended law. Our guide to [living in Hanoi](/guides/hanoi) covers the city in more detail.

### Other cities

We are not stating a local rule for Da Nang or any other city, because we have not found one in official sources. The national rules apply.

## What hosts will need: registration, guests, fire safety

The full national requirements will come in the implementing decrees and a revised apartment management regulation. Neither has been issued. Here is what is clear now.

- **Building rules:** owners must meet security and order conditions under the apartment management regulation. Check your building's rules and its approved design and function before you list.
- **Guest declaration:** hosts must declare foreign guests' temporary residence. In Ho Chi Minh City, operators can do this in person or online through the National Public Service Portal, the Ministry of Public Security portal, the immigration website for declaring foreigners, or VNeID.
- **Fire safety and tax:** fire safety law and tax law already apply to rentals, and still will. Fire safety rules specific to short stays have not been published.
- **Registration:** in Ho Chi Minh City, tourist apartments must be registered as tourist accommodation establishments. National registration and licensing rules have not been published.
- **Household business:** under a 2021 decree, only Vietnamese citizens could register a household business. We have not confirmed whether that rule still applies under the current decree.

Nguyen Chi Thanh, vice chair of the Vietnam Association of Realtors (VARS), has called for unified guidance on which apartments qualify, guest registration and declaration, fire safety, insurance and tax. That is an industry call, not a rule.

If you are weighing a structure for a hosting business, our guide to [business registration types](/blog/vietnam-business-registration-types) explains the options, and our [accounting and bookkeeping](/services/accounting-bookkeeping) service can help once you are operating.

## Tax on apartment rental income

Rental income is taxable, and hosts must register for tax and declare it. Decree 141/2026/ND-CP, which amends Decree 68/2026/ND-CP, raised the revenue threshold for household and individual businesses from VND 500 million to VND 1 billion a year. Up to that threshold, no VAT or personal income tax is due. Above it, e-invoices are required.

We do not give tax rates for nightly apartment rentals here, because we have not yet confirmed them against the official text. For your own position, our [rental income tax filing](/services/tax-filing) service can help, and our post on the [2026 personal income tax changes](/blog/vietnam-pit-law-2026-changes) covers the wider rules.

## Foreigners as guests or renters

If you are staying somewhere in Vietnam, declaring your stay is your host's job, not yours.

- **Electronic declaration:** Circular 87/2026/TT-BCA of the Ministry of Public Security requires it to be made immediately on your arrival. It covers stays booked through digital accommodation platforms.
- **Paper declaration:** Article 33 of Law 47/2014/QH13 requires it to be made to the ward or commune police within 12 hours of your arrival, or 24 hours in remote areas.

The declaration is made by the owner, legal representative or an authorised person for the accommodation. Hotels, landlords and Airbnb hosts all have this duty. If you are in a private apartment, ask your host to confirm the declaration has been made.

Building rules apply to tenants and guests too. In Ho Chi Minh City, operators must make tenants follow them. If building management turns away short-stay guests, take it up with your host, and have a backup plan for your first nights.

Our guides to [your first week in Vietnam](/guides/first-week) and [renting an apartment in Vietnam](/guides/renting) cover registration and leases in more detail. If you are moving for longer, see [living in Vietnam](/guides/living-in-vietnam), the [cost of living in Vietnam](/guides/cost-of-living) and our [relocation assistance](/services/relocation-assistance) service. A long stay also needs the right visa: see our [temporary residence card](/guides/trc-vietnam) guide and [Vietnam visa changes 2027](/blog/vietnam-visa-changes-2027).

## Foreigners as owners or hosts

As reported, the amended law keeps the main rules for foreign buyers:

- Foreign individuals permitted to enter Vietnam can own apartments by buying or lease-purchasing commercial housing from developers, or by gift or inheritance, in projects outside defence and security areas.
- Foreigners can own up to 30% of the apartments in each building. In projects with several buildings, the cap applies to each building.
- Provinces publish lists of eligible projects after consulting the Ministry of National Defence and the Ministry of Public Security.
- Ownership runs for an agreed term of up to 50 years from the date of the certificate, with one extension of up to 50 years, subject to the building's remaining life.
- Foreigners married to Vietnamese citizens and living in Vietnam can own jointly, with the same rights as citizens.

Reported by Bao Phap Luat, pending the gazetted text:

- **Certificate:** a foreign owner's certificate is not attached to land use rights.
- **Apartments only:** foreigners will be limited to apartments from 1 July 2027. Transition rules for foreigners who already own houses are not known.

Not yet settled:

- **Leasing notice:** under Article 21 of the Housing Law 2023, a foreign individual owner can lease an apartment for purposes that are not prohibited, after giving written notice to the district-level housing management agency, and must pay tax on the rental income. The district level was abolished in the 2025 reform, so which body now receives that notice is not confirmed. A draft of the amended law named the commune-level People's Committee, but that was draft text.
- **Accommodation right:** it is not yet confirmed whether foreign owners get the new right to rent for accommodation.
- **Running short stays:** it is not yet confirmed how a foreigner can legally operate short-stay rentals.

For the buying side, see [can foreigners buy property in Vietnam](/guides/buying-property) and our guide to [registering property ownership](/guides/property-registration). We offer [property registration help](/services/property-registration), and if you are looking at a business route, our team can talk you through [setting up a company](/services/company-setup).

## What we'll update

> **We will update this post when:**
>
> - the law number and the gazetted text are published
> - implementing decrees on building eligibility, fire safety and guest management are issued
> - the revised apartment management regulation is issued
> - Decree 339 is amended, or confirmed unchanged
> - we confirm the date Circular 87/2026 took effect
> - Hanoi issues a rule on short stays in apartments
> - we confirm tax rates for nightly apartment rentals
> - the amended law takes effect on 1 July 2027
>
> Last updated: 24 November 2026.

## Frequently asked questions

### Is Airbnb legal in Vietnam right now?

Not nationally for apartments. The amended Housing Law allows apartments to be rented for accommodation from 1 July 2027. Until then, the 2023 Housing Law applies and Decree 339/2026/ND-CP fines the use of apartments for non-residential purposes. Ho Chi Minh City already allows apartments registered as tourist accommodation establishments.

### When does the new apartment rental rule start?

On 1 July 2027. The National Assembly passed the amended Housing Law on 21 November 2026, with 467 of 485 deputies voting in favour. The gazetted text and the implementing rules have not been published yet.

### What is the fine for renting an apartment as an Airbnb today?

Under Decree 339/2026/ND-CP, using an apartment for non-residential purposes carries a fine of VND 100 to 130 million for individuals and VND 200 to 260 million for organisations. The owner is also required to use the apartment for living again.

### Can I legally run an Airbnb in Ho Chi Minh City?

Only through the city's tourist apartment route. Under Decision 19/2026/QD-UBND, the apartment must be registered as a tourist accommodation establishment, and the operator must meet its tax, residence declaration, fire safety and other legal duties. If you are a foreigner, how you can operate is not yet settled, so get advice before you start.

### Do I need to register my stay if I book an Airbnb in Vietnam?

Your host must declare your temporary residence to the police, not you. An electronic declaration must be made immediately on your arrival. A paper declaration must be made within 12 hours, or 24 hours in remote areas. Ask your host to confirm it has been done.

### Can foreigners rent out their Vietnam apartment on Airbnb?

This is not settled. Today, a foreign owner can lease an apartment for living after giving written notice to the housing authority, and must pay tax on the rental income. Whether foreign owners get the new right to rent for accommodation from 1 July 2027, and how a foreigner can run short-stay rentals, is not yet confirmed in the published text.

### How much tax do Airbnb hosts pay in Vietnam?

Household and individual businesses with revenue up to VND 1 billion a year pay no VAT or personal income tax, and e-invoices are required above that. We have not confirmed the rates for nightly apartment rentals, so we do not give figures. Check your own position before you start hosting.

### Can foreigners still buy houses in Vietnam after 2027?

Apartments, yes: the cap of 30% of apartments per building and the 50-year term with one extension continue under the amended law. Houses are less certain. The amended Housing Law is reported to limit foreigners to apartments from 1 July 2027, but this is not yet confirmed in the gazetted text, and transition rules for existing owners are not known.

## Our recommendation

Treat 1 July 2027 as the start of a process, not the day every apartment can be listed. Until then, book registered accommodation, make sure your host declares your stay, and check your building's rules before you buy or list. [Talk to our team](/contact) if you want help with your situation.

## Sources

Primary sources:

- Government portal, chinhphu.vn (23 November 2026): [Thong qua Luat Nha o sua doi, report on the passage of the amended Housing Law (Vietnamese)](https://xaydungchinhsach.chinhphu.vn/thong-qua-luat-nha-o-sua-doi-119261121150950284.htm)
- Official Gazette (issued 26 August 2026): [Decree 339/2026/ND-CP on administrative penalties in construction and housing (Vietnamese)](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-339-2026-nd-cp-470389.htm), also on the [Government portal](https://xaydungchinhsach.chinhphu.vn/nghi-dinh-so-339-2026-nd-cp-quy-dinh-xu-phat-vi-pham-hanh-chinh-trong-linh-vuc-xay-dung-quan-ly-cong-trinh-ha-tang-ky-thuat-quan-ly-phat-trien-nha-kinh-doanh-bat-dong-san-119260905094343023.htm)
- Ho Chi Minh City Official Gazette (11 April 2026): [Decision 19/2026/QD-UBND, regulation on managing and using apartment buildings (Vietnamese)](https://congbao.hochiminhcity.gov.vn/cong-bao/van-ban/quyet-dinh/so/19-2026-qd-ubnd/ngay/11-04-2026/tai-ve/49189), also on [Thu Vien Phap Luat](https://thuvienphapluat.vn/van-ban/Bat-dong-san/Quyet-dinh-19-2026-QD-UBND-Quy-dinh-quan-ly-su-dung-nha-chung-cu-Ho-Chi-Minh-701803.aspx)
- Law 47/2014/QH13, Article 33, consolidated text 62/VBHN-VPQH (23 March 2026): [consolidated law (PDF, Vietnamese)](https://www.vplsdms.vn/upload/post/D33_L62_2026_QH15.pdf), with a summary on [LawNet (English)](https://lawnet.vn/en/laws/what-are-the-new-regulations-on-declaration-of-temporary-residence-of-foreigners-in-vietnam-applied-108267.html)
- Government portal, chinhphu.vn (8 May 2026): [Full text of Decree 141/2026/ND-CP raising the revenue threshold to VND 1 billion (Vietnamese)](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-141-2026-nd-cp-nang-nguong-doanh-thu-khong-phai-chiu-thue-len-1-ty-dong-119260504154326455.htm)
- Housing Law 27/2023/QH15, Article 21: [LuatVietnam (English)](https://english.luatvietnam.vn/dat-dai/housing-law-no-27-2023-qh15-284800-d1.html) and [Hethongphapluat (English)](https://hethongphapluat.com/law-no-27-2023-qh15-dated-december-27-2023-on-housing/dieu-21)
- Decree 339/2026/ND-CP, Articles 2, 5 and 62: [Hethongphapluat, Article 62 (Vietnamese)](https://hethongphapluat.com/nghi-dinh-339-2026-nd-cp-quy-dinh-xu-phat-vi-pham-hanh-chinh-trong-linh-vuc-xay-dung-quan-ly-cong-trinh-ha-tang-ky-thuat-quan-ly-phat-trien-nha-kinh-doanh-bat-dong-san/dieu-62) and [Thu Vien Phap Luat (Vietnamese)](https://thuvienphapluat.vn/van-ban/Vi-pham-hanh-chinh/Nghi-dinh-339-2026-ND-CP-xu-phat-vi-pham-hanh-chinh-trong-linh-vuc-xay-dung-723438.aspx)
- LuatVietnam (24 June 2026): [Circular 87/2026/TT-BCA of the Ministry of Public Security, dated 9 June 2026, on methods of declaration and receipt of information (English)](https://english.luatvietnam.vn/circular-no-87-2026-tt-bca-dated-june-09-2026-of-the-ministry-of-public-security-providing-for-the-methods-of-declaration-and-receipt-of-information-437955-doc1.html)

Press reports:

- VnExpress (23 November 2026): [Can ho chung cu duoc cho thue luu tru (Vietnamese)](https://vnexpress.net/can-ho-chung-cu-duoc-cho-thue-luu-tru-5147754.html)
- Bao Phap Luat Viet Nam (November 2026): [Amended Housing Law clarifies apartment ownership and limits for foreigners (Vietnamese)](https://dnbeta.baophapluat.vn/luat-nha-o-sua-doi-phan-dinh-ro-quyen-so-huu-chung-cu-va-gioi-han-mua-nha-cua-nguoi-nuoc-ngoai.html)
- Tuoi Tre News (21 November 2026): [Foreigners allowed to own up to 30% of apartments in each condominium building (English)](https://news.tuoitre.vn/foreigners-allowed-to-own-up-to-30-of-apartments-in-each-condominium-building-in-vietnam-103261121152438446.htm)
- Tuoi Tre News (23 November 2026): [report on the passed law and apartment rentals (English)](https://news.tuoitre.vn/vietnam-legalizes-short-term-apartment-rentals-103261123143439286.htm)
- Tuoi Tre (22 November 2026): [Luat Nha o sua doi chinh thuc cho phep su dung can ho chung cu de cho thue luu tru (Vietnamese)](https://tuoitre.vn/luat-nha-o-sua-doi-chinh-thuc-cho-phep-su-dung-can-ho-chung-cu-de-cho-thue-luu-tru-100261122102130507.htm)
- 1thegioi (23 November 2026): [Notable changes in the new Housing Law (Vietnamese)](https://1thegioi.vn/nhung-thay-doi-dang-chu-y-co-tac-dong-lon-nhat-tai-luat-nha-o-moi-261971.html)
- Tuoi Tre (17 May 2026): [Luu tru ngan ngay trong chung cu TP.HCM: quy dinh moi (Vietnamese)](https://tuoitre.vn/dulichtphcm/luu-tru-ngan-ngay-trong-chung-cu-tp-hcm-quy-dinh-moi-va-nhung-dieu-can-biet-107113553.htm)

Opinion, draft and background:

- Legal opinion. Dan Tri (12 September 2026): [Cho thue can ho theo ngay: truong hop nao bi phat 130 trieu dong (Vietnamese)](https://dantri.com.vn/bat-dong-san/cho-thue-can-ho-theo-ngay-truong-hop-nao-bi-phat-130-trieu-dong-20260912105550190.htm)
- Draft text, not the passed law. Thu Vien Phap Luat (draft dated 9 September 2026): [Luat Nha o, draft (Vietnamese)](https://thuvienphapluat.vn/van-ban/Bat-dong-san/Luat-Nha-o-725984.aspx)
- 2021, under a since-replaced decree. Thu Vien Phap Luat (11 November 2021): [Can foreigners set up a household business in Vietnam? (Vietnamese)](https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/nguoi-nuoc-ngoai-co-duoc-thanh-lap-ho-kinh-doanh-tai-viet-nam-khong-1396.html)

---

*Last updated: 24 November 2026. The gazetted text of the amended Housing Law and its implementing rules have not been published, and the rules can change. This post is general information, not legal advice. Confirm the current position with official sources, your building management and the local authorities before you book, buy or list an apartment.*
    `,
  },
  'vietnam-visa-changes-2027': {
    slug: 'vietnam-visa-changes-2027',
    title: "Vietnam Visa Changes 2027: What's Official, and What Isn't",
    metaTitle: 'Vietnam Visa Changes 2027 Explained',
    excerpt: "Vietnam's current visa rules still apply: the 90-day e-visa, the existing visa-free list and border runs are unchanged. Resolution 59/2026/QH16 takes effect on 1 January 2027, but it sets direction and pilots rather than opening a new visa you can apply for.",
    author: 'Vietnam Launchpad Team',
    date: '2026-11-23',
    lastUpdated: '2026-11-23',
    readTime: '8 min read',
    category: 'Visas & Immigration',
    faqs: [
      {
        q: 'Has Vietnam passed a digital nomad visa?',
        a: 'No. Resolution 59/2026/QH16 directs a controlled study and pilot of visa and residence rules for foreigners working remotely. That is the closest official move yet toward a digital nomad visa, but no such visa exists today and no pilot rules have been published.',
      },
      {
        q: 'When do the new rules start?',
        a: 'The resolution takes effect on 1 January 2027 and runs until 31 December 2036. The Government still has to issue implementing guidance, and the date any pilot actually opens is unknown.',
      },
      {
        q: 'Can I stay longer than 90 days from 1 January 2027?',
        a: 'Not on the basis of this resolution alone. It does not set any stay lengths. Until implementing rules are published and take effect, the e-visa is still valid for up to 90 days and longer stays still need a visa type that fits your purpose, such as work, investment or marriage, and usually a temporary residence card.',
      },
      {
        q: 'Which countries will be visa-free?',
        a: 'Unknown. The resolution directs Vietnam to expand bilateral visa exemptions for key source markets and markets with strong growth potential and high spending power, but no countries have been named. The current visa-free list still applies.',
      },
      {
        q: 'Do I need to leave Vietnam to apply?',
        a: 'Nobody knows yet. The resolution as reported does not say whether a change of status inside Vietnam will be allowed, or whether you will need to apply from another country. Do not assume you can convert a tourist e-visa into a new long-stay or remote-worker visa from inside Vietnam.',
      },
      {
        q: 'Do current e-visa and visa-free rules still apply?',
        a: 'Yes. The e-visa of up to 90 days, single or multiple entry, is still open to all nationalities, the existing visa-free stays still apply, and exiting and re-entering is still the current way to start a new e-visa stay.',
      },
    ],
    content: `
On the morning of Saturday 21 November 2026, Vietnam's National Assembly passed **Resolution No. 59/2026/QH16 on a number of specific mechanisms and policies for the development of tourism in Vietnam**. 468 of 480 delegates voted in favour (93.79%). It takes effect on **1 January 2027** and runs until **31 December 2036**.

The most important point for travellers and expats: **nothing about your visa changes yet**. The 90-day e-visa, the current visa-free list and the usual exit-and-re-enter pattern all still apply. The resolution tells the Government what direction to take. It does not itself create a new visa type, and the implementing rules have not been published.

Here is what the resolution actually says, what it does not say, and what long-stayers should do in the meantime.

## What is Resolution 59/2026/QH16?

It is a tourism-development resolution, not a standalone immigration law. It was passed at the 2nd Session of the 16th National Assembly, has 14 articles, and puts into law Politburo Resolution 26-NQ/TW of 22 August 2026 on making tourism a key economic sector.

Visa facilitation is one part of it. The Government is directed to issue implementing guidance, and the Ministry of Culture, Sports and Tourism is to monitor implementation.

As of 23 November 2026, the full official text had not yet appeared on the Government's public document database. This post is based on official and reputable press reports of the vote, listed in the Sources section below. Their wording on the visa provisions is consistent.

## What changes (direction only)

The reported visa provisions point in three directions:

**1. More bilateral visa exemptions.** Vietnam is to expand bilateral visa exemptions for visitors from key source markets and from markets with strong growth potential and high spending power. No countries are named.

**2. More flexible treatment of certain travellers.** Visa policy is to be more flexible and set market by market, with priority for long-stay visitors, returning and repeat visitors, and travellers who combine a trip with official business, conferences or international seminars.

**3. Controlled pilots for remote workers and health travellers.** Vietnam is to conduct a controlled study or pilot of visa and residence policies for foreigners working remotely. A similar pilot covers visitors coming for medical treatment, rehabilitation, resort or wellness stays and extended health care.

The remote-worker pilot is the closest official move yet toward a digital nomad visa. But it is a pilot to be studied and designed, not a visa that exists today. Vietnam still has no official digital nomad visa.

### What about accompanying family?

Thanh Nien reported more detail on the health pilot on 23 November 2026. According to its report, foreigners coming for medical treatment, rehabilitation, resort stays or long-term health care, **and the people accompanying them**, may be considered for a pilot of more convenient visa and residence arrangements, based on confirmation from a qualified receiving facility and the competent authority.

The shorter official summaries (VnExpress, Tuoi Tre, Vietnam News and VOV / the Vietnam National Administration of Tourism) name the medical, rehabilitation and long-stay wellness visitors, but do not mention accompanying family in that sentence. Treat the family point as reported, not confirmed, until the implementing rules are out.

## What does not change

Until implementing rules are issued and take effect, the current rules stay in place:

- **E-visa:** up to 90 days, single or multiple entry, open to all nationalities. Apply on the official portal, [evisa.gov.vn](https://evisa.gov.vn).
- **Visa-free entry:** the existing visa-free list and stay lengths still apply. Many listed countries get 45 days, and some get shorter stays. Check your nationality on our [Vietnam visa requirements page](/visa).
- **Border runs:** exiting and re-entering is still the current way to start a new e-visa stay.
- **No digital nomad visa:** remote workers are still in the same position described in our [digital nomad guide](/guides/digital-nomads).

This resolution is also **not a Golden Visa programme**. It does not create an investor or long-stay residence visa of the kind discussed since 2025. For that story, see our [Golden Visa update](/blog/vietnam-golden-visa-2026-update).

## What is still unknown

The resolution as reported does not answer any of these questions:

- **Which countries** will get new visa-free entry
- **How long** visitors will be allowed to stay
- **Who is eligible** for the remote-worker and health pilots, including which nationalities
- **Income, insurance or other requirements**
- **Fees**
- **The application process** and where to apply
- **Whether you can change status inside Vietnam**, or must leave and apply from another country
- **When the pilots will actually open**. The resolution takes effect on 1 January 2027, but implementing rules have not been published

Anyone quoting stay lengths, income thresholds or fees for a new Vietnam remote-worker visa right now is guessing.

## Advice for long-stayers

**Do not wait for the pilots, and do not assume you can convert your status in-country.** It is not confirmed whether a new long-stay or remote-worker visa could be obtained from inside Vietnam. Some existing routes already require applying from outside the country, and the resolution as reported does not say how the new pilots will work. Plan as though you may need to leave Vietnam and apply from abroad, until the rules say otherwise.

In the meantime, keep using the legal pathways that exist today:

- **E-visa cycle:** rolling 90-day e-visas with exits in between. Simple, and still the default for many remote workers. Our [e-visa service](/services/evisa) can help with applications.
- **Special Visa Exemption Card (SVEC):** for eligible nationals, a 5-year, multiple-entry card with stays of up to 90 days each. It saves repeated applications but is not residency.
- **Work permit and TRC:** if you are employed by a Vietnamese entity. See our [working in Vietnam guide](/guides/working-in-vietnam) and [work permit service](/services/work-permit).
- **Investment TRC:** for those investing in a Vietnamese company. See our [company setup guide](/guides/company-setup-vietnam) and [TRC guide](/guides/trc-vietnam).
- **Marriage TRC:** if you are married to a Vietnamese citizen. See our [marriage registration and TRC service](/services/marriage-registration).

If you are planning a longer stay, our [TRC application service](/services/trc-application) and [retirement guide](/guides/retirement) cover the options in more detail.

## Frequently asked questions

### Has Vietnam passed a digital nomad visa?

No. Resolution 59/2026/QH16 directs a controlled study and pilot of visa and residence rules for foreigners working remotely. That is the closest official move yet toward a digital nomad visa, but no such visa exists today and no pilot rules have been published.

### When do the new rules start?

The resolution takes effect on 1 January 2027 and runs until 31 December 2036. The Government still has to issue implementing guidance, and the date any pilot actually opens is unknown.

### Can I stay longer than 90 days from 1 January 2027?

Not on the basis of this resolution alone. It does not set any stay lengths. Until implementing rules are published and take effect, the e-visa is still valid for up to 90 days and longer stays still need a visa type that fits your purpose, such as work, investment or marriage, and usually a temporary residence card.

### Which countries will be visa-free?

Unknown. The resolution directs Vietnam to expand bilateral visa exemptions for key source markets and markets with strong growth potential and high spending power, but no countries have been named. The current visa-free list still applies.

### Do I need to leave Vietnam to apply?

Nobody knows yet. The resolution as reported does not say whether a change of status inside Vietnam will be allowed, or whether you will need to apply from another country. Do not assume you can convert a tourist e-visa into a new long-stay or remote-worker visa from inside Vietnam.

### Do current e-visa and visa-free rules still apply?

Yes. The e-visa of up to 90 days, single or multiple entry, is still open to all nationalities, the existing visa-free stays still apply, and exiting and re-entering is still the current way to start a new e-visa stay.

## Our recommendation

Treat 1 January 2027 as the start of a process, not the day new visas open. Keep your current visa legal, plan with the pathways that exist now, and watch for the implementing rules. We will update this post when they are published.

[Talk to our team](/contact) or [book a consultation](/services/consultation) if you want help choosing a long-term option, or start with our [Vietnam visa requirements page](/visa).

## Sources

- Vietnam News (22 November 2026): [report on the visa provisions (English)](https://vietnamnews.vn/politics-laws/1804915/viet-nam-widens-visa-exemptions-trialling-long-stay-visas-for-remote-workers-medical-tourists.html)
- VnExpress (21 November 2026): [report on the vote (Vietnamese)](https://vnexpress.net/quoc-hoi-thong-qua-loat-chinh-sach-dac-thu-phat-trien-du-lich-5147501.html)
- Tuoi Tre (21 November 2026): [report on the vote (Vietnamese)](https://tuoitre.vn/quoc-hoi-thong-qua-co-che-dac-thu-mo-them-du-dia-phat-trien-du-lich-viet-nam-100261121203732469.htm)
- Voice of Vietnam / VOV (21 November 2026): [report on the vote (Vietnamese)](https://vov.vn/du-lich/thong-qua-nghi-quyet-ve-mot-so-co-che-chinh-sach-dac-thu-phat-trien-du-lich-post1352216.vov)
- Vietnam National Administration of Tourism: [report on the resolution (Vietnamese)](https://vietnamtourism.gov.vn/post/68789)
- Thanh Nien (23 November 2026), for the accompanying-persons detail: [report on the resolution (Vietnamese)](https://thanhnien.vn/cao-toc-cho-du-lich-chinh-thuc-mo-185261122204215222.htm)
- Current e-visa rules: [evisa.gov.vn](https://evisa.gov.vn)

---

*Last updated: 23 November 2026. Implementing rules for Resolution 59/2026/QH16 have not been published, and visa rules can change. Confirm current requirements with the Vietnam Immigration Department, the official e-visa portal or your nearest Vietnamese embassy before you travel or make plans.*
    `
  },

  'why-are-vietnamese-houses-so-thin-and-tall': {
    slug: 'why-are-vietnamese-houses-so-thin-and-tall',
    title: 'Why Are Vietnamese Houses So Thin and Tall? The Tube House Explained',
    metaTitle: 'Why Vietnamese Houses Are Thin and Tall',
    excerpt: 'Walk down any street in Hanoi or Ho Chi Minh City and you\'ll notice the same striking pattern: houses just 3-4 metres wide, shooting up five or six floors. This is the nha ong - the tube house - and its shape has a fascinating origin rooted in taxes, inheritance, and feng shui.',
    author: 'Vietnam Launchpad Team',
    date: '2026-04-12',
    readTime: '5 min read',
    category: 'Living in Vietnam',
    content: `
Walk down any street in Hanoi's Old Quarter or through a Ho Chi Minh City neighbourhood and the architecture hits you immediately. Buildings just 3 or 4 metres wide, stacked five, six, sometimes seven storeys high, pressed shoulder-to-shoulder like books on a shelf. Bright tiles, balconies, spiral staircases visible through open windows.

This is the **nha ong** - literally "tube house" or "tunnel house" - and it is one of the most distinctive and practical architectural forms in the world. Its shape is not aesthetic coincidence. It has four deeply practical origins.

## 1. Tax Was Charged on Street Frontage

This is the main reason. For centuries - through the Nguyen dynasty and then the French colonial period - land tax in Vietnamese cities was calculated based on the **width of the plot facing the street**, not its total area.

A plot 4 metres wide was taxed far less than one 10 metres wide, regardless of how deep it ran. The rational response: build narrow. Extend as deep as possible into the block. Go up, not out.

French colonial administrators continued the same system, calling it *taxe fonciere* and assessing it on facade width. The incentive was locked in across generations of urban development. Even after the tax rules changed, the urban fabric had already been shaped - and land had already been subdivided accordingly.

## 2. Inheritance Divided Land Into Strips

Vietnamese tradition - and later Vietnamese law - requires land to be divided equally among heirs, typically among sons in older practice. In a city where every plot already faced a street, division happened **vertically**: the land was sliced into narrow strips front-to-back rather than divided across its depth.

Over two or three generations, a modest 12-metre frontage becomes three 4-metre plots. Each heir still has street access. Each plot is still buildable. Each becomes a tube house.

This pattern repeated itself across every old Vietnamese city. The Old Quarter of Hanoi - 36 Streets - was originally organised by craft guilds, each guild occupying a street of shops. The plots were already narrow by design. Inheritance made them narrower still.

## 3. Phong Thuy: Feng Shui Rewarded the Shape

**Phong thuy** (the Vietnamese equivalent of feng shui) added cultural reinforcement to the economic logic. A narrow entrance leading to a deeper, wider interior was considered auspicious - like a fish trap or a jar: easy for wealth to enter, hard for it to escape.

A wide, open facade was seen as letting fortune "leak out" to the street. The ideal home had a narrow **mat tien** (street face) but expanded inward. Many tube houses feature a central **gieng troi** - a sky well or internal courtyard - designed to draw light and air deep into the house while keeping the front narrow.

The result: a home that is economically sensible, legally cheaper to own, and spiritually correct.

## 4. Mat Tien - Street Frontage as Status and Commerce

In Vietnamese cities, having **mat tien** (a street-facing property) was not just convenient - it was the difference between running a business and not. The ground floor of almost every tube house in a commercial area was a shop, a workshop, or a food stall.

People were willing to build extremely narrow buildings specifically to preserve that street access. A 2.5-metre-wide shopfront is still a shopfront. You can sell from it. Your family lives above.

The value of mat tien persists today. Plots without street access - tucked into alleys (hem) - sell for significantly less than equivalent street-facing properties.

## What It's Like to Live in One

For expats renting or buying in Vietnam, tube houses are everywhere - and they are more liveable than they look from the outside.

**The layout:** Ground floor is often parking or a workspace. Each floor above typically contains one or two rooms. A narrow staircase (sometimes spiral) runs the height of the building. The top floor or rooftop is the most prized space - light, views, often a garden or terrace.

**Light:** The middle floors of a deep tube house can be dark. Good ones have a sky well or internal light shaft. Check this before renting.

**The stairs:** There is no avoiding them. Elevators in residential tube houses are rare except in newer, premium builds. Living on the fourth floor means using the stairs every day.

**Sound:** Walls between neighbouring tube houses are often shared and thin. Street noise travels easily. Earplugs and a white noise machine are standard expat purchases.

**The rooftop:** The best feature. Most tube houses have rooftop access. In HCMC and Hanoi, rooftop decks have become social spaces, often with a hammock, some plants, and a view across the city's sea of identical rooftops.

## The Tube House Today

Modern tube houses have evolved considerably. In wealthier neighbourhoods you'll find versions with floor-to-ceiling glass facades, polished concrete interiors, internal gardens, and dramatic double-height living rooms squeezed into 4-metre widths. Vietnamese architects have built an international reputation for inventive tube house design precisely because the constraints are so demanding.

Minimum plot width regulations now apply in most Vietnamese cities - typically 3.5 to 4 metres - but older neighbourhoods were built long before these rules and remain as narrow as ever.

The tube house is Vietnam's most honest piece of architecture: shaped entirely by the economic, legal, and cultural forces of the society that built it.

---

*Moving to Vietnam? Our guides cover [renting](/guides/renting), [buying property](/guides/buying-property), and [cost of living](/guides/cost-of-living) across Hanoi, Ho Chi Minh City, and Da Nang.*
    `,
  },
  'how-to-convert-drivers-license-vietnam': {
    slug: 'how-to-convert-drivers-license-vietnam',
    title: 'How to Convert Your Driver\'s License in Vietnam: Complete Guide 2026',
    metaTitle: "Convert Your Driver's License in Vietnam",
    excerpt: 'Everything expats need to know about driving legally in Vietnam - from International Driver\'s Licenses for tourists to full license conversion for TRC holders.',
    author: 'Vietnam Launchpad Team',
    date: '2025-01-19',
    readTime: '8 min read',
    category: 'Living in Vietnam',
    content: `
Driving in Vietnam can be an incredible way to explore this beautiful country - from the winding mountain roads of Ha Giang to the coastal highways of Central Vietnam. But before you hop on a motorbike or rent a car, you need to understand the legal requirements for driving as a foreigner.

This guide covers everything you need to know about driving legally in Vietnam, whether you're a short-term visitor or a long-term resident.

## The Two Paths: IDL vs License Conversion

The first thing to understand is that Vietnam has **two different systems** for foreign drivers, depending on your visa status:

### Option 1: International Driver's License (IDL) - For Short-Term Visitors

If you're in Vietnam on a **tourist visa, business visa, or any short-term stay (under 3 months)**, you can legally drive using an International Driver's License (also called an International Driving Permit or IDP).

**Key points about IDL:**
- Must be obtained **before** arriving in Vietnam
- Valid only when paired with your original home country license
- Accepted for both cars and motorbikes (if your home license covers them)
- Not valid for TRC holders or long-term residents

**How to get an IDL:**
Your home country's automobile association (AAA in the US, AA in the UK, CAA in Canada, etc.) can issue an IDL. The process typically takes 1-2 weeks and costs $15-30 USD.

> **Pro tip:** Get your IDL before coming to Vietnam. While we can assist with the process, it's much easier to obtain from your home country.

### Option 2: Vietnamese License Conversion - For TRC Holders

If you hold a **Temporary Residence Card (TRC)** or plan to stay in Vietnam long-term, you **must** convert your foreign license to a Vietnamese driver's license. An IDL is not valid for TRC holders.

**Why conversion is required:**
- Vietnamese law requires residents to hold Vietnamese licenses
- Insurance claims may be denied if driving on an IDL with a TRC
- Police can fine you for driving without proper documentation
- You cannot register a vehicle in your name without a Vietnamese license

## License Conversion: Step-by-Step Process

Converting your foreign license to a Vietnamese license is straightforward - no driving test required for most nationalities!

### Step 1: Check Your Eligibility

Vietnam has reciprocal agreements with **over 70 countries**, allowing direct license conversion without a driving test. Eligible countries include:

- **North America:** USA, Canada
- **Europe:** UK, Germany, France, Netherlands, Italy, Spain, Sweden, and most EU countries
- **Asia-Pacific:** Australia, New Zealand, Japan, South Korea, Singapore
- **Others:** Many more - [contact us](/contact) to verify your country

**Requirements:**
- Valid TRC or residency status in Vietnam
- Valid foreign driver's license (minimum 3 months remaining validity)
- License must be in good standing (not suspended or revoked)

### Step 2: Gather Required Documents

You'll need:
1. **Valid passport** (original + copy)
2. **TRC card** (original + copy)
3. **Original foreign driver's license** (you will surrender this)
4. **Passport photos** (4x6cm, white background, 6 photos)
5. **Proof of residence** (lease agreement or utility bill)
6. **Health certificate** (obtained from approved clinic in Vietnam)

### Step 3: Document Translation & Notarization

Your foreign driver's license and any non-Vietnamese documents must be:
- Translated into Vietnamese by a certified translator
- Notarized by a Vietnamese notary public

This typically takes 2-3 days. We handle all translations and notarizations as part of our service.

### Step 4: Complete the Health Check

Vietnam requires a basic health check for all driver's license applicants. This includes:
- Vision test
- Color blindness test
- Basic physical examination
- Blood pressure check

The health check takes about 30 minutes and costs approximately 300,000 VND (~$12 USD). We coordinate appointments at approved clinics.

### Step 5: Submit Application

All documents are submitted to the **Department of Transportation (DOT)**. The application includes:
- Completed application forms
- All translated/notarized documents
- Health certificate
- Your original foreign license (surrendered)
- Application fee (approximately 500,000 VND)

Processing typically takes **5-7 working days**.

### Step 6: Receive Your Vietnamese License

Once approved, you'll receive a Vietnamese driver's license card. The license is typically valid for **10 years** from the date of issuance.

## License Classes in Vietnam

Your Vietnamese license class depends on what you held in your home country:

| Class | Vehicles Covered |
|-------|------------------|
| A1 | Motorbikes up to 175cc |
| A2 | Motorbikes over 175cc |
| B | Passenger cars (manual) |
| B2 | Passenger cars (automatic) |
| C | Trucks |
| D | Buses |

**Most popular:** Class A1 for motorbikes and Class B2 for cars.

## The Surrender Rule: What Happens to Your Original License?

**Important:** When you convert to a Vietnamese license, you must **surrender your original foreign license**. It will be retained by Vietnamese authorities.

**What you can do:**
1. **Before conversion:** Contact your home country's motor vehicle department about getting a duplicate or replacement license
2. **Some countries** (like the US) allow you to apply for a replacement license while abroad
3. **Keep copies** of your original license for your records

This is a common concern, but it's a legal requirement. Plan ahead if you might need your home license in the future.

## Common Mistakes to Avoid

### 1. Driving on an Expired IDL
IDLs are typically valid for 1 year. If you're on multiple short trips, make sure your IDL is still valid.

### 2. Using an IDL with a TRC
This is illegal. Once you have a TRC, you must convert to a Vietnamese license within a reasonable timeframe.

### 3. Driving Without Proper Documentation
Always carry:
- Your Vietnamese license (or IDL + home license for short-term visitors)
- Passport or TRC
- Vehicle registration (if you own the vehicle)
- Insurance documents

### 4. Expired Foreign License
Your foreign license must be valid at the time of conversion. If it's expired, you may need to renew it first or take a Vietnamese driving test.

### 5. Waiting Too Long to Convert
Don't wait until you get stopped by police. Start the conversion process soon after receiving your TRC.

## Practical Tips for Driving in Vietnam

### Motorbike Tips
- Start with an automatic scooter if you're new to motorbikes
- Always wear a helmet (it's the law)
- Stay in the right lane unless overtaking
- Expect the unexpected - defensive driving is essential

### Car Tips
- Horn usage is normal and expected (not aggressive)
- Be prepared for motorbikes weaving through traffic
- Larger vehicles often have "right of way" regardless of rules
- Consider hiring a driver initially to learn local driving culture

### Insurance
- Comprehensive insurance is highly recommended
- Verify your insurance covers foreign license holders (or get Vietnamese coverage)
- Keep insurance documents in your vehicle

## How We Can Help

At Vietnam Launchpad, we specialize in making the license conversion process simple and stress-free.

**Our Driver's License Service includes:**
- Eligibility verification for your country
- Complete document translation and notarization
- Health check appointment coordination
- Application preparation and submission
- Follow-up with Department of Transportation
- License pickup and delivery
- Guidance on Vietnam traffic rules

**Timeline:** 1-2 weeks total
**No driving test required** (for eligible countries)

[**Get Started with License Conversion →**](/services/drivers-license)

## Frequently Asked Questions

**Q: Can I drive a motorbike with just a car license?**
A: No. In Vietnam (unlike some countries), you need a separate motorbike license. If you only have a car license from home, you can only convert to a car license. To drive motorbikes, you'll need to either:
- Convert a motorbike license from your home country, OR
- Take a Vietnamese motorbike driving test

**Q: How much does license conversion cost?**
A: Total costs include our service fee plus government fees (approximately 500,000 VND for government fees). [Contact us](/contact) for current pricing.

**Q: What if my country isn't on the reciprocal agreement list?**
A: You'll need to take a Vietnamese driving test. This includes both written (in Vietnamese or English) and practical exams. We can help coordinate this process.

**Q: Can I rent a car or motorbike without a Vietnamese license?**
A: Rental companies have varying policies. Some accept IDLs for short-term rentals, but many require a Vietnamese license, especially for motorbikes. Having a Vietnamese license opens up more options.

**Q: Is my Vietnamese license valid in other countries?**
A: For driving abroad, you should obtain an International Driving Permit based on your Vietnamese license. Vietnam is a signatory to the 1968 Vienna Convention, so your license may be recognized in other signatory countries.

**Q: What happens if I'm caught driving without proper documentation?**
A: Penalties include:
- Fines (typically 1-5 million VND)
- Vehicle confiscation (temporary)
- Potential issues with insurance claims
- Complications with visa/TRC renewal in severe cases

## Ready to Drive Legally in Vietnam?

Don't risk fines, insurance issues, or legal complications. Get your driver's license conversion handled professionally.

**For TRC holders:** [Start your license conversion today →](/services/drivers-license)

**For short-term visitors:** Make sure you have a valid IDL before arriving, or [contact us](/contact) for guidance.

**Questions?** [Get in touch](/contact) for a free consultation about your driving documentation needs.

---

*Last updated: January 2026. Regulations can change. Always verify current requirements with official sources or professional consultants.*
    `
  },
  'how-to-legally-teach-english-in-vietnam': {
    slug: 'how-to-legally-teach-english-in-vietnam',
    unpublished: true,
    title: 'How to Legally Teach English in Vietnam: Work Permit and TRC Steps',
    metaTitle: 'How to Legally Teach English in Vietnam',
    excerpt: 'How to teach English legally in Vietnam: the qualifications you need, the employer-sponsored work permit and TRC, and mistakes that risk your status.',
    author: 'Vietnam Launchpad Team',
    date: '2025-01-09',
    lastUpdated: '2026-12-03',
    readTime: '10 min read',
    category: 'Work Permits',
    content: `
Teaching English in Vietnam legally requires proper documentation and an understanding of local regulations. This guide walks through the qualifications, documents, work permit and TRC steps in order.

> We don't offer job placement or recruitment. If you already have a job offer, we can help with the work permit, TRC and visa paperwork.

## Legal Requirements Overview

To teach English legally in Vietnam, you need three essential documents:

1. **Work Permit** - Legal authorization to work
2. **Temporary Residence Card (TRC)** - Long-term residency
3. **Valid Passport & Visa** - Entry and stay authorization

**Important:** Teaching without a work permit is illegal and can result in deportation, fines, and being banned from re-entering Vietnam.

## Minimum Qualifications Required

### Educational Requirements
- **Degree:** a college degree (cao đẳng) or higher in any field is the standard for language centre teachers under Circular 21/2018/TT-BGDĐT Article 18. International schools and universities may set higher requirements.
- **Teaching certificate:** a suitable teaching certificate, such as a TEFL, TESOL or CELTA, is required. Most schools ask for at least 120 hours.
- **Teaching experience:** preferred but not always required for entry-level positions.

### What About Experience Instead of a Degree?
Decree 393/2026/ND-CP, in force from 5 December 2026, lets experts qualify with a university degree or equivalent and at least 2 years' relevant experience (Article 4.3(a)), or with at least 5 years' relevant experience (Article 4.3(e)). Article 4.3(e) does not require a degree. This is a general expert category, not a teaching workaround. An expert who teaches at an education institution must also meet the education sector standards (Article 4.3(đ)), so language centre teachers still need the Circular 21 degree and teaching certificate.

## Step-by-Step Process to Teach Legally

### Step 1: Have a Job Offer From a Licensed Employer

A work permit is employer-sponsored, so you need a confirmed job offer from a Vietnamese employer (school, language centre or university) before a work permit application can be filed. The employer applies on your behalf.

**Check the employer before you sign:**
- Registered business with legal authority to hire foreigners
- Willing to sponsor your work permit
- Clear contract terms and salary

**Red flags:**
- Promises to "handle everything" without explaining the work permit process
- Asks you to start teaching before your work permit is approved
- Unclear or missing contract terms
- Unusually low pay or excessive working hours

### Step 2: Prepare Required Documents

**For Work Permit Application:**
1. Valid passport (minimum 6 months validity)
2. Degree certificate, college level or higher (notarised and legalised)
3. Criminal record certificate issued no more than 6 months before the work permit is filed (Decree 393/2026 Article 19.4), notarised and legalised
4. Health certificate from Vietnamese hospital
5. 2 passport-sized photos (4x6cm, white background)
6. Work contract from Vietnamese employer
7. CV/Resume

**Document Legalization Process:**
Your degree and criminal background check must be:
1. Notarized in your home country
2. Authenticated by your country's foreign affairs department
3. Legalized by the Vietnamese embassy/consulate in your country

This process can take 4-8 weeks, so start early!

### Step 3: Apply for Work Permit

Your employer submits the work permit application at least 10 working days and no more than 60 days before your expected start date (Decree 393/2026/ND-CP Article 23.1). Once the dossier is complete, the authority has **10 working days** to issue the permit. If it refuses, it must reply in writing within 3 working days (Article 23.3).

**Official government fee:** VND 600,000 for an application filed in person or by post, or VND 0 for one filed online.

### Step 4: Obtain Temporary Residence Card (TRC)

Once you have your work permit, you can apply for a TRC, which allows you to stay in Vietnam for up to 2 years.

**Timeline:** 5 working days from a complete application, once your work permit is approved

**Official government fee:** USD 145 for a TRC valid for up to 2 years. Longer cards have higher official fees.

**Benefits of TRC:**
- No need for visa runs
- Can open Vietnamese bank accounts
- Can register motorbike ownership
- Shows stability to landlords
- Required for long-term contracts

### Step 5: Keep Your Status Valid

With your work permit and TRC in place, you can teach legally for the employer named on your permit. Keep both documents current and start renewals early (see Renewal Process below).

## Common Scenarios & Solutions

### Scenario 1: "I'm already in Vietnam on a tourist visa"
You can convert to a work permit, but you'll need to:
1. Have a job offer from a licensed employer who will sponsor your work permit
2. Apply for a business visa (3 months)
3. Complete work permit application process while in Vietnam
4. Convert to TRC once work permit is approved

### Scenario 2: "Can I teach at multiple schools?"
No, work permits are employer-specific. Teaching at multiple locations requires either:
- Your employer operates multiple branches (you can teach at their locations)
- You obtain multiple work permits (rare and complicated)

Most teachers stick to one primary employer and may do private tutoring (though technically this is a gray area).

### Scenario 3: "What about online teaching?"
If you're teaching for a foreign company (not Vietnamese) while physically in Vietnam, this exists in a legal gray area. Technically, you're working remotely for a foreign employer, which doesn't require a Vietnamese work permit. However, if you're teaching Vietnamese students for a Vietnamese company, you need a work permit.

## Salary Expectations (Legal Positions)

**Language Centers:**
- $18-25 USD per hour
- 15-25 hours per week typical
- Total: $1,100-$2,500/month

**International Schools:**
- $1,500-$3,500 USD per month (salary)
- Benefits: housing allowance, health insurance, visa sponsorship
- Higher requirements (teaching license, experience)

**Universities:**
- $1,200-$2,000 USD per month
- Fewer hours, longer holidays
- More stable, academic environment

**Private Tutoring (supplemental income):**
- $20-40 USD per hour
- Weekend/evening availability increases rates

## Benefits of Teaching Legally

### Employment Protections
- Protection under Vietnamese labour law
- Proper contracts with legal recourse
- A clear record with the authorities when you renew your work permit
- References and work history documentation

### Personal Benefits
- Peace of mind (no deportation risk)
- Access to banking and financial services
- Ability to rent apartments legally
- Health insurance options
- Social insurance contributions (retirement benefits)

### Visa & Immigration Benefits
- No visa runs required
- Multi-year residence
- Can sponsor family members for dependent visas
- Can purchase property (with TRC)

## Common Mistakes to Avoid

### 1. Working Illegally
**Never** start teaching before your work permit is approved. Schools that pressure you to start early are not looking out for your interests.

### 2. Fake Degrees or Certificates
Using fake qualifications is illegal and will result in deportation and potential criminal charges. Always use legitimate credentials.

### 3. Not Keeping Original Documents
Keep original copies of:
- Work permit
- TRC card
- Passport
- Employment contract
- Degree certificates

### 4. Ignoring Contract Terms
Read your contract carefully. Understand:
- Working hours and overtime
- Holidays and vacation time
- Termination clauses
- Benefits and allowances

### 5. Not Planning for Document Timing
Start the document legalisation process **before** arriving in Vietnam. How long it takes depends on your home country, and it is difficult to do from Vietnam. Decree 393 does not set a time for this.

## Renewal Process

Work permits are valid for **2 years** (matching your contract length). To renew:

1. Plan so the renewal can be filed at least 10 working days and no more than 90 days before your permit expires (Decree 393/2026/ND-CP Article 29.1)
2. Provide updated documents (new health check, possibly new background check)
3. Renew employment contract
4. Submit renewal application
5. Receive your renewed work permit: the authority has 5 working days from a complete dossier (Article 29.3)

Many teachers renew with the same employer, which simplifies the process.

## How We Can Help

At Vietnam Launchpad, we handle work permit and TRC applications for English teachers who already have a job offer from a licensed employer. We don't offer job placement or recruitment.

**Our Services Include:**
- Eligibility assessment
- Document preparation guidance
- Translation and notarization services
- Work permit application submission
- TRC application
- Health check coordination
- Follow-up with authorities
- Renewal reminders and assistance

**Official processing times:** 10 working days for the work permit and 5 working days for the TRC, each from a complete dossier. Document preparation comes first, and how long it takes varies by country.

Already have an offer? [Contact us](/contact) for a free consultation about your work permit and TRC.

## Frequently Asked Questions

**Q: Can I teach in Vietnam without a degree?**
A: Not without any degree. Language centre teachers need a college degree (cao đẳng) or higher plus a suitable teaching certificate (Circular 21/2018/TT-BGDĐT Article 18). Decree 393/2026/ND-CP has a general expert category for people with at least 5 years' relevant experience (Article 4.3(e), which does not require a degree), but it is not a teaching workaround: an expert who teaches at an education institution must also meet the education sector standards (Article 4.3(đ)). International schools and universities may require more.

**Q: Do I need to be a native English speaker?**
A: No. Circular 21/2018/TT-BGDĐT sets two standards for foreign teachers at language centres. Native-speaker teachers need a college degree or higher and a suitable teaching certificate (Article 18.5). Other foreign teachers need one of three combinations: a college degree or higher in foreign language teaching; a college degree or higher in a foreign language plus a teaching certificate; or a college degree or higher in any field, plus language proficiency at level 5 or equivalent on Vietnam's 6-level foreign language framework, plus a teaching certificate (Article 18.6). Circular 21 does not list countries, so ask your employer which standard it will apply to you.

**Q: Can I get a work permit before finding a job?**
A: No. A work permit is employer-sponsored, so you need a job offer from a licensed employer first. The employer must apply on your behalf.

**Q: What happens if I teach illegally?**
A: Penalties include:
- Deportation
- Fines (can be substantial)
- Ban from re-entering Vietnam (1-5 years or permanent)
- Criminal record in Vietnam
- Employer faces fines and potential closure

**Q: Can my spouse work if I have a work permit?**
A: Your spouse can get a dependent visa based on your TRC, but they need their own work permit to work legally. They cannot work based on your work permit alone.

**Q: Is it worth going through the legal process?**
A: Yes. Teaching on a valid work permit and TRC protects you from deportation, fines and re-entry bans, gives you a contract with legal recourse under Vietnamese labour law, and lets you stay without visa runs.

## Final Thoughts

Teaching English in Vietnam legally takes patience and proper documentation, but it protects you, your employer and your right to stay in the country.

The key is to:
1. Start document preparation early
2. Check that your employer is licensed to sponsor foreign teachers
3. Get professional help with work permits
4. Never compromise on legal status

Already have a job offer from a licensed school? [Contact Vietnam Launchpad](/contact) for help with your work permit and TRC application. We don't offer job placement or recruitment.

---

*Visa and work permit regulations can change. Always verify current requirements with official sources or professional consultants.*
    `
  },

  'vietnam-pit-law-2026-changes': {
    slug: 'vietnam-pit-law-2026-changes',
    title: "Vietnam's New PIT Law 2026: What Changed and What It Means for Expats",
    metaTitle: 'Vietnam PIT Law 2026: What Changed',
    excerpt: "Law No. 109/2025/QH15 brought the biggest personal income tax reforms in Vietnam since 2012. Here is what actually changed, what stayed the same, and what expats need to do now.",
    author: 'Vietnam Launchpad Team',
    date: '2026-01-08',
    lastUpdated: '2026-12-29',
    readTime: '7 min read',
    category: 'Finance & Tax',
    content: `
**Update, 29 December 2026:** The implementing rules are now settled. Deductions are VND 15.5 million a month personal and VND 6.2 million per dependant (Resolution 110/2025/UBTVQH15), the five new brackets in Article 9 of Law 109/2025/QH15 apply to the whole 2026 tax year, and Decree 253/2026/ND-CP plus Circular 87/2026/TT-BTC cover the detail. Dependant registration for 2026 must be completed before 31 December 2026 under Decree 253/2026/ND-CP, Article 48(2)(a), so the safe date to finish is 30 December 2026. See our updated [Vietnam Personal Income Tax guide](/guides/taxes) for the full tables.

Vietnam's personal income tax rules changed significantly in 2026. **Law No. 109/2025/QH15**, passed in late 2025, introduced the country's most substantial PIT reforms since 2012. If you are living and working in Vietnam, here is what you need to know.

## The Core Change: Raised Deduction Thresholds

The most significant practical change for most expats is an **increase in personal and dependent deduction amounts**. These deductions reduce your taxable income before progressive rates are applied.

The previous personal deduction amount had not been updated since 2013, despite significant inflation and wage growth in Vietnam during that period. The 2026 reform acknowledges this gap.

**What this means in practice:** For expats earning in the mid-to-upper income range, the raised deductions will result in lower effective tax rates compared to 2025, even if gross income stays the same. The benefit is most pronounced for middle-income earners.

The amounts are confirmed: VND 15.5 million a month for the taxpayer and VND 6.2 million per dependant, applying from 1 January 2026.

## New Rules for Remote and Digital Income

The 2026 law introduces **clearer language on income sourcing for remote workers** - an area that was previously ambiguous. Key clarifications:

- Income is generally considered Vietnam-sourced if the work is physically performed from Vietnam, regardless of where the employer is located
- Income for work performed outside Vietnam (even if paid by a Vietnamese entity) is generally foreign-sourced
- The Ministry of Finance is expected to issue additional guidance specifically on remote worker taxation in 2026

**The 183-day rule is unchanged.** Spend 183+ days in Vietnam in a calendar year and you are a tax resident subject to progressive rates on worldwide income.

## High-Tech and Innovation Sector Incentives

A new category of **preferential tax treatment** has been introduced for qualifying professionals working in high-technology sectors, digital businesses, and innovation. The qualifying criteria are set out in Decree 253/2026/ND-CP, in force since 1 July 2026.

If you work in technology, software development, or research and development, monitor this development - it could meaningfully reduce your effective tax rate.

## What Did NOT Change

- **The 183-day tax residency threshold** - unchanged
- **The progressive rates** - still 5% to 35%, but now across five brackets instead of seven
- **Non-resident flat rate** - still 20% on Vietnam-sourced income
- **The basic mechanics** of how employment income is taxed - employer withholds monthly, annual reconciliation by April 30

## What Expats Should Do Now

1. **If you have a Vietnamese tax code and file annually:** Your employer should be applying updated deduction amounts from January 2026. Check with your HR/payroll department that they have updated their calculations.

2. **If you self-assess (remote workers, self-employed):** Review your estimated liability for 2026 under the new deduction amounts. Consider whether your current setup remains optimal.

3. **If you are on the 183-day borderline:** The rules governing residency are unchanged. Keep tracking your days carefully.

4. **If you are a US citizen:** The 2026 PIT changes affect your Vietnamese obligations but your US filing requirements are unchanged. FEIE, FTC, FBAR, and FATCA all continue to apply.

## Get Specific Advice

Tax reform creates both risks and opportunities. The specifics of how the 2026 changes apply to your situation depend on your employment structure, income sources, residency status, and home country tax treaty.

Our consultants can walk through your specific situation and help you understand what the 2026 changes mean for you.

[Book a tax consultation](/contact) or see our comprehensive [Vietnam Tax Guide for Expats](/guides/taxes).

---

*Published January 2026. Updated 17 December 2026 with the confirmed deduction amounts and implementing decree.*
    `
  },

  'vietnam-golden-visa-2026-update': {
    slug: 'vietnam-golden-visa-2026-update',
    title: "Vietnam Golden Visa 2027: What We Know (And What We Don't)",
    metaTitle: 'Vietnam Golden Visa 2027: What We Know',
    excerpt: "Vietnam has no Golden Visa programme in January 2027. Resolution 59 sets up a remote-worker pilot framework, but no application is open. Here is the current status and what to do instead.",
    author: 'Vietnam Launchpad Team',
    date: '2026-04-01',
    lastUpdated: '2027-01-01',
    readTime: '5 min read',
    category: 'Visas & Immigration',
    content: `
The Vietnam Golden Visa has been circulating in expat discussions for over a year. As of 1 January 2027, the honest answer is: **it does not exist as an official, accessible programme**.

**Update, 1 January 2027:** Resolution 59/2026/QH16, passed on 21 November 2026, took effect today. It provides for a controlled pilot of visa and residence rules for foreigners who work remotely. This is not a Golden Visa programme. A draft implementing decree was published for comment in December 2026, but no signed decree, income level, fee, start date or application form had been published as of 1 January 2027, and current visa rules still apply. [Read our update on the 2027 visa changes](/blog/vietnam-visa-changes-2027) and our [Golden Visa guide](/guides/golden-visa-vietnam) for the investor routes that do exist.

Here is the full picture.

## What Was Proposed

In **April 2025**, Vietnam's Tourism Advisory Board formally recommended introducing a Golden Visa programme, specifically to attract high-earning remote workers, long-term tourists, and investors who would otherwise choose Thailand, Malaysia, or the Philippines for their extended stays.

The proposal described a potential long-stay visa (reportedly 5-10 years) for people who could demonstrate financial means, clean legal record, and in some versions, a minimum investment threshold.

## What Happened After the Proposal

As of 1 January 2027:

- **No Golden Visa legislation has been passed**
- **No application process exists**
- **No official government announcement** has confirmed timelines, requirements, or qualifying criteria
- The proposal is still in discussion-and-consultation phase within government

Vietnam's legislative process moves carefully and sometimes slowly. Immigration reform requires coordination across multiple ministries. A gap of 12+ months between proposal and any practical implementation is normal.

## What Does Exist: The SVEC

While the Golden Visa proposal stalled, Vietnam did introduce a meaningful alternative: the **Special Visa Exemption Card (SVEC)**, created by Decree No. 221/2025/ND-CP in August 2025.

Key details:
- **5-year validity**
- **Multiple entry**
- **Up to 90 days per stay**
- Reduces the administrative burden of repeated visa applications for qualifying nationals

The SVEC is not a residency option - you still cannot stay more than 90 consecutive days and the 183-day tax residency threshold still applies. But for frequent Vietnam visitors from eligible nationalities, it is a genuine improvement.

## What Long-Term Expats Should Do Right Now

Do not wait for the Golden Visa. For anyone wanting genuine long-term residency in Vietnam in 2027, the reliable options are:

**Option 1: Investment TRC**
Invest in a Vietnamese company or approved vehicle to obtain an Investment Visa leading to TRC (1-5 years depending on investment level). The most secure and flexible long-term option for those with capital.

**Option 2: Work Permit + TRC**
Get employed by a Vietnamese entity, obtain a work permit, then apply for TRC. Standard route for employed expats.

**Option 3: Marriage TRC**
If married to a Vietnamese citizen, apply for TRC through your marriage. Valid up to 3 years.

**Option 4: E-Visa Cycle**
For those comfortable with quarterly exits, rolling 90-day e-visas remain the simplest approach for shorter-term or nomadic stays.

## When the Golden Visa Might Happen

Realistically, for any Golden Visa programme to be operational:
- Legislation would need to pass (National Assembly sessions are in May/June and October/November)
- Implementing regulations would follow (typically 6-12 months after legislation)
- Application systems would need to be built

No opening date has been announced for a Golden Visa programme, and the Resolution 59 pilot still needs implementing rules and a Government decision. We will update this post when there is meaningful progress.

## Our Recommendation

Do not put your Vietnam plans on hold waiting for a visa that may or may not arrive on the timeline you need. The existing pathways - particularly the investment TRC route - offer genuine stability and are available now.

[Talk to our team](/contact) about which long-term option fits your situation, or read our [full Retirement in Vietnam guide](/guides/retirement) and [TRC Application service page](/services/trc-application) for detailed information.

---

*Last updated: 1 January 2027. We monitor Vietnamese immigration developments closely and update our content when meaningful changes occur.*
    `
  },

  'vietnam-visa-overstay-fines': {
    slug: 'vietnam-visa-overstay-fines',
    title: 'Vietnam Visa Overstay: Fines, Consequences, and What To Do',
    metaTitle: 'Vietnam Visa Overstay Fines',
    excerpt: 'Overstaying your Vietnam visa - even by one day - can result in fines and other consequences. Here is exactly what happens, how much it costs, and how to avoid it.',
    author: 'Vietnam Launchpad Team',
    date: '2026-04-12',
    lastUpdated: '2026-10-27',
    readTime: '6 min read',
    category: 'Visas & Immigration',
    content: `
Visa overstays happen more often than people expect. A missed flight, a hospital stay, a bureaucratic delay in a paperwork chain - suddenly you are past your permitted date. Vietnam does not treat this lightly, but the consequences are tiered and proportionate to the length of the overstay. Understanding what to expect - and acting quickly - makes a significant difference.

> **Disclaimer:** Fine amounts and procedures are set by Vietnamese government decree and are subject to change. The figures in this article reflect Decree 282/2025/ND-CP (effective 15 December 2025), which replaced the earlier Decree 144/2021. Always verify current amounts with the Vietnam Immigration Department (Cuc Quan ly Xuat nhap canh) or a qualified immigration advisor before making decisions.

## The Fine Structure

Vietnam\'s overstay fines are tiered by duration. The ranges under Article 21 of Decree 282/2025/ND-CP (effective 15 December 2025) are:

| Overstay Duration | Fine (VND) |
|---|---|
| Under 16 days | 500,000 - 2,000,000 |
| 16 days to under 30 days | 5,000,000 - 10,000,000 |
| 30 days to under 60 days | 10,000,000 - 15,000,000 |
| 60 days to under 90 days | 15,000,000 - 20,000,000 |
| 90 days to under 180 days | 20,000,000 - 25,000,000 |
| 180 days to under 1 year | 25,000,000 - 30,000,000 |
| 1 year or more | 30,000,000 - 40,000,000 |

Source: [Decree 282/2025/ND-CP, Article 21 (official gazette PDF)](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/10/46543/59667-1-20251583-1584282-2025-nd-cp.pdf).

Last verified: 27 October 2026.

The bands rise with the length of the overstay, and the top band is 30,000,000 to 40,000,000 VND.

## Beyond the Fine

Article 21 of Decree 282/2025/ND-CP also allows expulsion (deportation) as an additional penalty. Authorities can apply it for overstays of 16 days or more, the bands from clause 4 up, depending on how serious the violation is and any mitigating or aggravating circumstances. It is not automatic. For anything beyond a short overstay, speak to Immigration or a qualified advisor about your specific case.

## What Can Happen at the Airport if You Have Overstayed

There is no single published airport procedure for overstays, so what happens depends on the officer, the airport and your case. Government travel advice from the UK and Australia warns that you can be stopped when you try to leave, fined, and in some cases held or prevented from leaving until a fine is dealt with.

What you should expect:

1. Your entry and exit dates are checked when you leave, so an overstay is likely to be picked up.
2. The fine is a penalty decision from Immigration. Under Decree 282/2025/ND-CP Article 21 the amount falls within a band set by the number of days you overstayed.
3. Fines are normally paid under the penalty decision, at the State Treasury or into the bank account named in it, and you keep the receipt. Ask Immigration exactly how and where to pay in your case, rather than assuming you can pay at the airport.
4. You may be stopped from leaving until the penalty is dealt with. In some cases, expulsion can also be applied.

This can add extra time to your departure, so allow plenty of time if you know you have overstayed.

## What To Do If You Realise You Have Overstayed

Do not ignore it and hope it goes unnoticed. Dates are checked when you leave, and sorting it out before you get to the airport is usually easier.

**For a short overstay:**

- Go to the Immigration Management Division of the police in the province or city where you are staying and tell them about the overstay
- Ask how and where to pay the fine under the penalty decision. This is usually the State Treasury or a bank account named in the decision
- Keep all receipts and paperwork

**For a longer or more complicated overstay:**

- Contact the Vietnam Immigration Department (Cuc Quan ly Xuat nhap canh) or the provincial immigration office to arrange your exit
- Do not try to leave the country before the matter is settled
- Get help from a local immigration consultant or legal advisor. A longer overstay is where professional advice can save you time and reduce your risk

**Do not offer anyone money to get around the process.** It is illegal in Vietnam and can make your situation worse.

## How To Avoid Overstays

Prevention is straightforward:

**Calendar reminders.** Set a reminder 14 days before your visa expiry date and again at 7 days. If you are on a 90-day e-visa, your expiry date is on your visa document - mark it in your phone immediately on arrival.

**Know your visa type.** Tourist e-visas, business visas, and exempt-entry visas all have different validity periods and conditions. A 90-day e-visa does not automatically renew. Many overstays happen because someone assumed they had more time than they did.

**Ask about extending before expiry.** Vietnam does not give automatic extensions, and extensions are only possible before your current visa expires. If you know you need more time, ask before the expiry date, not after.

**Consider long-term residency.** If you are spending significant time in Vietnam, a Temporary Residence Card (TRC) eliminates the visa expiry problem entirely. TRC holders do not manage recurring visa renewals. Our TRC service handles the full application process.

## Genuine Emergencies

Immigration officers have some discretion over the amount of a fine and over additional penalties such as expulsion, taking into account mitigating circumstances. A serious illness needing hospital care or a documented natural disaster are the kinds of circumstances you can raise. This does not guarantee any reduction or waiver. If you are in this situation, keep all records (hospital records, airline correspondence, police reports) and contact Immigration early rather than waiting.

## The Long-Term Solution: TRC

If you are spending three months or more per year in Vietnam, or if you are building a life here, the Temporary Residence Card is the cleanest solution to visa management. TRC holders have legal residency status, no recurring visa deadlines to manage, and significantly reduced friction with banking, property, and employment.

We handle TRC applications for investors, employed expats, and foreign spouses of Vietnamese citizens. If you are tired of tracking visa dates, [talk to our team about TRC eligibility](/services/trc-application).

---

*Published April 2026. Fine amounts reflect Decree 282/2025/ND-CP (effective 15 December 2025). Vietnamese immigration regulations can change. Verify current fine amounts and procedures with the Vietnam Immigration Department or a qualified advisor before acting on this information.*
    `
  },

  'can-you-work-on-marriage-trc-vietnam': {
    slug: 'can-you-work-on-marriage-trc-vietnam',
    title: 'Can You Work on a Marriage TRC in Vietnam? Work Permits Explained',
    metaTitle: 'Can You Work on a Marriage TRC?',
    excerpt: 'A marriage TRC gives you the right to live in Vietnam long-term - but it does not automatically give you the right to work. Here is what you can and cannot do, and how to get a work permit once you have your marriage TRC.',
    author: 'Vietnam Launchpad Team',
    date: '2026-04-11',
    readTime: '6 min read',
    category: 'Visas & Immigration',
    content: `
This is one of the most common questions we get from foreign spouses who have just received their Temporary Residence Card based on marriage to a Vietnamese citizen. The short answer: **a marriage TRC gives you the right to live in Vietnam - not the automatic right to work.**

Here is the full picture.

## What a Marriage TRC Actually Grants

A marriage-based TRC (issued under the family relationship route) grants you:

- **Legal long-term residency** in Vietnam for up to 5 years (renewable)
- The right to enter and exit Vietnam freely without separate visa applications
- Access to Vietnamese banking, vehicle ownership, and property purchasing rights
- The ability to enrol children in local schools
- A stable immigration status that does not depend on any employer

What it does **not** grant:

- **Automatic authorization to work for a Vietnamese employer or entity**

This distinction matters. Residency and employment authorization are governed by separate laws in Vietnam, and having one does not imply the other.

---

## Do You Need a Work Permit with a Marriage TRC?

**Not a full one. Foreign nationals married to a Vietnamese citizen and residing in Vietnam are exempt.**

Under Vietnamese labor law (Labor Code 2019 and Decree 219/2025/ND-CP, which replaced Decree 152/2020/ND-CP in August 2025), foreign nationals working in Vietnam for Vietnamese employers generally require a **work permit (Giay Phep Lao Dong)** issued by the Ministry of Labor, Invalids and Social Affairs (MOLISA). Article 154 of the Labor Code exempts foreign nationals married to a Vietnamese citizen who live in Vietnam. Your employer files a notice with the labor authority at least 3 working days before you start.

The TRC itself does not authorize work. The marriage is what gives you the exemption.

**Update:** Decree 393/2026/ND-CP replaces Decree 219/2025/ND-CP on 5 December 2026. Until then, the current rules apply.

---

## Exceptions: When You Do Not Need a Work Permit

There are specific exemptions that apply to marriage TRC holders:

**1. Married to a Vietnamese citizen**
If you are married to a Vietnamese citizen and live in Vietnam, you do not need a work permit. Decree 393/2026/ND-CP keeps this from 5 December 2026.

**2. Owner or board member of your own Vietnamese company**
If you own an LLC or contribute capital to it, and your contribution is at least VND 3 billion, you can be exempt from the standard work permit requirement. The same goes for the chair or a board member of a joint-stock company who has contributed at least VND 3 billion. Being the legal representative (Nguoi Dai Dien Theo Phap Luat) is not enough on its own. You would hold the marriage TRC for residency and operate your business through the company structure. Decree 393/2026/ND-CP keeps this test from 5 December 2026. Your company files a notice at least 3 working days before you start. You do not apply for an exemption certificate.

**3. Work permit exemption categories**
Other professional categories are exempt from work permits but may need an **Exemption Certificate** (Giay Xac Nhan Khong Thuoc Dien Cap Giay Phep Lao Dong). These include:
- Internal corporate transfers in the 11 WTO service sectors (for multinationals)
- Certain education staff, ODA project consultants, journalists and volunteers
- Relatives of foreign diplomatic mission members, where a treaty allows it

**4. Working for a foreign employer (remote work)**
If you are employed by a foreign company and your work is performed for that foreign company - not for a Vietnamese entity - the Vietnamese work permit requirement technically does not apply. Many foreign spouses work remotely for employers in their home country under this arrangement.

**Important caveat:** The 2026 PIT Law introduced clearer rules on income sourcing. If you are physically in Vietnam performing work, that income may be considered Vietnam-sourced for tax purposes regardless of where your employer is based. Tax obligations and work permit requirements are separate questions - you can have one without the other.

---

## How to Get a Work Permit When You Have a Marriage TRC

If you are not covered by an exemption, the process is largely the same as for any foreign national, with one practical advantage: you already have your residency document sorted, which removes one variable from the timeline.

**Standard work permit process for marriage TRC holders:**

1. **Secure a job offer** from a Vietnamese employer - the employer applies on your behalf, not you
2. **Prepare your documents:**
   - Valid passport
   - Marriage TRC (copy)
   - Degree certificate (notarised, apostilled, and legalized for Vietnam - or notarised translation if already in Vietnam)
   - Criminal background check (from your home country, within 6 months, apostilled)
   - Health certificate from a Vietnamese hospital
   - CV and relevant professional qualifications
3. **Employer submits application** to the local MOLISA office
4. **Processing time:** Approximately 10-20 working days
5. **Work permit issued** - valid for up to 2 years, tied to the specific employer

**Does having a marriage TRC speed up the work permit?**
Not significantly in terms of government processing time, but it simplifies your overall situation: you do not need to coordinate TRC and work permit applications simultaneously, and your right to remain in Vietnam is not dependent on the work permit being approved.

---

## Practical Scenarios

**"I have a marriage TRC and want to work at a language school."**
You do not need a full work permit. The school files the notice for you. Our [work permit service](/services/work-permit) can handle the paperwork end-to-end.

**"I have a marriage TRC and do freelance design work for clients in my home country."**
The work permit requirement is unlikely to apply since you are working for foreign clients, not a Vietnamese entity. You should however be aware of your Vietnamese personal income tax obligations if you are tax resident (183+ days per year).

**"I have a marriage TRC and want to start my own business in Vietnam."**
Set up a Vietnamese company. You do not need a separate work permit, and being a legal representative on its own is not what counts: your marriage exempts you, and so does a contribution of at least VND 3 billion as an owner or member. See our [company setup service](/services/company-setup).

**"I have a marriage TRC and my spouse's family business wants to employ me."**
You do not need a full work permit. The family business is a Vietnamese entity, but your marriage to a Vietnamese citizen exempts you. The business files a notice before you start.

---

## Summary

| Situation | Work Permit Required? |
|---|---|
| Employed by Vietnamese company or school | **Yes**, unless an exemption applies |
| Married to a Vietnamese citizen and living in Vietnam | No (notice only) |
| Owner or board member with VND 3 billion or more contributed | No (notice only) |
| Remote work for foreign employer | Generally no (tax obligations still apply) |
| Freelancing for non-Vietnamese clients | Generally no |
| Volunteering for registered NGO | Depends on arrangement |

---

## Questions About Your Situation?

Every situation is slightly different. If you are unsure whether your planned work arrangement requires a work permit, [contact us for a consultation](/contact). We deal with marriage TRC and work permit combinations regularly and can give you a clear answer based on your specific circumstances.

---

*Published April 2026, updated October 2026. Vietnamese labor law and work permit regulations are subject to change. Confirm current requirements with a licensed professional before making employment decisions.*
    `
  },

  'vietnam-business-registration-types': {
    slug: 'vietnam-business-registration-types',
    title: 'Vietnam Business Registration Types: LLC, JSC, Rep Office and What Foreigners Can Own',
    metaTitle: 'Vietnam Business Registration Types',
    excerpt: 'Vietnam has six main business structures available to foreign investors - each with different ownership rules, liability, capital requirements, and tax treatment. Here is a plain-English breakdown of all of them.',
    author: 'Vietnam Launchpad Team',
    date: '2026-04-12',
    lastUpdated: '2026-11-24',
    readTime: '10 min read',
    category: 'Business & Company Setup',
    content: `
Vietnam has six main business structures available to foreign investors. Each comes with different ownership rules, liability exposure, capital requirements, and administrative burden. Choosing the wrong structure early can mean costly restructuring later, so it pays to understand your options before you start.

This guide covers all six structures under the Enterprise Law 2020 and Investment Law 2020 (as updated through 2024), with a plain-English explanation of what each one means in practice.

---

## 1. Limited Liability Company (LLC / Cong ty TNHH)

The LLC is the most common structure for foreign investors entering Vietnam. It comes in two forms.

### Single-Member LLC (Cong ty TNHH mot thanh vien)

One owner, which can be a foreign individual or a foreign company. The owner can hold 100% of the charter capital, making this the cleanest structure for solo foreign-invested projects.

Liability is limited to the amount of registered capital. The owner is not personally responsible for debts beyond their capital contribution. Governance is straightforward: no board of shareholders meetings, no complex share transfer mechanics.

### Multi-Member LLC (Cong ty TNHH hai thanh vien tro len)

Between 2 and 50 members. Members hold capital contributions rather than shares. Transferring your stake to an outsider requires offering existing members first right of refusal and following a formal approval process.

This structure suits joint ventures where two or more parties (including a mix of foreign and Vietnamese investors) want to run a business together with defined ownership percentages.

**Key facts for both LLC types:**
- No universal minimum charter capital for general trading or services businesses, but capital must be sufficient for actual operations
- Industry-specific minimums apply in regulated sectors (see Charter Capital section below)
- Cannot issue shares or list on a stock exchange
- Simpler governance than a Joint Stock Company

---

## 2. Joint Stock Company (JSC / Cong ty Co phan)

A JSC requires at least three shareholders and issues shares rather than capital contributions. Shares can be transferred freely unless the company charter restricts it, and a JSC can eventually list on the Ho Chi Minh Stock Exchange or Hanoi Stock Exchange.

**Governance is more complex:**
- General Meeting of Shareholders (highest authority)
- Board of Directors (management oversight)
- Supervisory Board or independent auditors (depending on structure)

Certain licensed industries require the JSC structure. Banks, insurance companies, and securities firms operating in Vietnam must register as JSCs. For most other foreign investors, the additional administrative burden rarely justifies choosing a JSC over an LLC unless you are raising capital from multiple investors or planning a future IPO.

---

## 3. Partnership (Cong ty Hop danh)

A partnership requires at least two general partners who carry unlimited personal liability for the firm\'s obligations. Limited partners can also participate but cannot manage the business.

Partnerships cannot issue securities. They are rarely used by foreign investors, largely because unlimited liability makes the structure unattractive compared to an LLC. The main use case is professional services firms where regulations require this form.

---

## 4. Private Enterprise (Doanh nghiep tu nhan)

A private enterprise is 100% owned by a single individual and carries unlimited personal liability. This structure is only available to Vietnamese citizens. Foreign nationals cannot register a private enterprise.

---

## 5. Representative Office (Van phong dai dien)

A representative office is not a legal entity. It cannot conduct commercial activities, sign contracts on behalf of the parent company, generate revenue, or issue invoices in Vietnam.

**What a rep office can do:**
- Promote the parent company\'s products and services
- Conduct market research
- Act as a liaison between Vietnamese partners and the foreign parent
- Build relationships ahead of a full market entry

The setup process is simpler and faster than registering a full company, and ongoing compliance requirements are lighter. For foreign companies that want to test the Vietnamese market before committing to a full investment, a rep office is a sensible first step.

Foreign staff working at a rep office still require valid work permits.

---

## 6. Branch Office (Chi nhanh)

A branch is an extension of the foreign parent company, not a separate legal entity. Unlike a rep office, a branch can conduct business activities and sign contracts in Vietnam.

The catch is that the parent company carries unlimited liability for everything the branch does. Branches are also sector-restricted. Vietnam only permits branches in specific industries, such as banking, legal services, and some trading sectors. For most manufacturing or services businesses, a branch is not an option.

The majority of foreign investors go with an LLC rather than a branch for precisely these reasons.

---

## Foreign Ownership Limits and Restricted Industries

Under the Investment Law and Vietnam\'s WTO commitments, some industries restrict or prohibit foreign ownership. The current position is roughly as follows.

**Generally open to 100% foreign ownership:**
- Manufacturing and processing
- IT and software development
- E-commerce platforms
- Business consulting and management services
- Restaurant, food and beverage, and hospitality
- General trading (with some product-specific conditions)

**Conditional or restricted sectors:**
- Real estate: foreigners can own apartments and villas on 50-year renewable terms but cannot own land; development projects require Vietnamese joint venture partners in some cases. From 1 July 2027, the amended Housing Law is reported to limit foreign ownership to apartments, removing villas and other landed houses, but the gazetted text has not yet been published. If you are thinking of hosting short-term guests, note that under a 2021 decree only Vietnamese citizens could register a household business. Whether that rule still applies under the current decree is not yet confirmed in the published text we have checked. See our post on the [apartment rental law 2027](/blog/vietnam-airbnb-apartment-rental-law-2027).
- Education: up to 100% foreign ownership is permitted but requires licensing
- Healthcare: licensed, subject to conditions
- Media and publishing: joint ventures with Vietnamese partners required
- Telecommunications: foreign ownership capped at 49%
- Transportation: limits vary by mode (aviation, road, maritime each have specific rules)
- Banking and finance: foreign strategic investors in domestic banks are capped at 30%; foreign banks can establish 100% foreign-owned banks subject to licensing
- Agriculture: conditional, with land use restrictions

**Prohibited entirely:**
- National defense and security-related industries
- Activities involving state secrets
- Production of toxic chemicals and certain controlled substances
- Some forms of gambling (licensed casinos are permitted under specific conditions)

Always check the current conditional business investment list published by the Ministry of Planning and Investment before finalising your business plan. The list is updated periodically.

---

## IRC vs ERC: The Two Certificates You Need

Foreign-invested companies in Vietnam need two separate certificates before they can operate.

**Investment Registration Certificate (IRC)**
Issued by the Department of Planning and Investment (DPI) of the relevant province, or by the Ministry of Planning and Investment for larger projects. The IRC approves your investment project, confirms the investment amount, and lists permitted business activities.

**Enterprise Registration Certificate (ERC)**
Issued by the Business Registration Office under the DPI. The ERC formally registers your company as a legal entity with a tax code.

You apply for the IRC first, then the ERC. Total timeline is typically 15 to 30 business days from submitting a complete application, though it varies by province and industry.

---

## Charter Capital: What You Need to Know

There is no universal minimum charter capital for general trading or services companies. However:

- **Real estate**: minimum 20 billion VND
- **Banking**: much higher thresholds set by the State Bank of Vietnam
- **Insurance**: varies by type of insurer
- **Other licensed sectors**: check sector-specific regulations

Even where no legal minimum exists, your declared capital should reflect what the business actually needs to operate. Authorities can reject permit applications or flag under-capitalised companies during audits.

Once your ERC is issued, you must transfer your registered charter capital into the company\'s foreign direct investment bank account within **90 days**. Missing this deadline can result in administrative penalties.

---

## Which Structure Is Right for You?

For most foreign investors, the answer is a **Single-Member LLC**. It offers full foreign ownership, limited liability, and the simplest ongoing governance requirements.

A Multi-Member LLC makes sense for joint ventures with Vietnamese or other foreign partners. A JSC becomes relevant if you are raising capital from a wide investor base or operate in a sector that legally requires it.

Rep offices suit companies that want a legal presence for business development without committing to a full investment. Branches are niche, useful mainly in sectors where they are specifically permitted.

---

## Ready to Register Your Vietnam Company?

Our [company setup service](/services/company-setup) covers everything from structure advice and document preparation to IRC and ERC applications. We handle the paperwork so you can focus on building the business.

[Get in touch](/contact) to discuss your specific situation and get a clear timeline and cost estimate.

---

*Published April 2026. Business registration regulations, foreign ownership limits, and sector-specific requirements in Vietnam change regularly. This article is for general information only and does not constitute legal or investment advice. Verify current requirements with a qualified adviser before making any decisions.*
    `
  },
  'banking-in-vietnam-expats-guide': {
    slug: 'banking-in-vietnam-expats-guide',
    title: 'Banking in Vietnam for Expats: What You Can Do on Each Visa Type',
    metaTitle: 'Banking in Vietnam for Expats',
    excerpt: 'Can you open a Vietnamese bank account on a tourist visa? What about sending money home? Your visa type determines almost everything about your banking options in Vietnam. Here is a complete breakdown.',
    author: 'Vietnam Launchpad Team',
    date: '2026-04-12',
    readTime: '8 min read',
    category: 'Finance & Money',
    content: `
Can you open a Vietnamese bank account on a tourist visa? What about sending money home? Your visa type determines almost everything about your banking options in Vietnam. Here is a complete breakdown.

## Why Your Visa Type Matters for Banking

Vietnamese banks are required to verify legal residency status before opening accounts or processing certain transactions. This is not optional policy on the bank\'s part - it flows from State Bank of Vietnam regulations. Your visa determines what accounts you can open, whether you can send money abroad, and which products are available to you.

The good news: the more established your residency status, the more access you get. The bad news: tourist-visa banking in Vietnam is genuinely limited.

## Banking by Visa and Status Type

### Tourist Visa (DL) / E-Visa

If you are in Vietnam on a tourist visa or e-visa, your banking options are minimal:

- **Cannot open a bank account** at Vietnamese banks - this is legally prohibited, not just a bank policy
- **Can use foreign cards at ATMs** - VISA and Mastercard are widely accepted at major bank ATMs
- **ATM withdrawal limits** typically 2 to 5 million VND per transaction, with daily limits around 10 to 20 million VND
- **No ability to send VND abroad**
- **International cards are the practical solution** - Wise Debit and Revolut are the most popular options among tourists

If you are staying more than a few weeks, load up a Wise account before arriving. It gives you real exchange rates and lets you withdraw at Vietnamese ATMs without excessive fees.

### Business Visa (DN)

A business visa opens a small crack in the door, but not much more:

- Some banks will open a VND current account with a business visa plus proof of a company relationship (invitation letter, contract, etc.)
- Limited products - typically no savings accounts, no international transfers
- **Inconsistent** - this varies significantly by bank branch and even by individual manager discretion
- Not a recommended long-term banking route - a TRC or work permit gives far better access

If you are in Vietnam on a DN visa regularly, push for TRC status. It makes banking (and much else) considerably easier.

### Work Permit Holders (with Valid Visa)

Holding a valid work permit changes the picture considerably:

- Can open a **full VND current account** at most major banks
- Can open a **USD foreign currency account**
- Can **receive salary directly** to a Vietnamese bank account
- Can **remit salary abroad** - up to 100% of after-tax income, with proof of work permit and salary
- Access to **savings accounts and term deposits**
- Online and mobile banking available
- Some banks offer foreigner-friendly English service (HSBC, Standard Chartered, Techcombank)

The salary remittance right is significant. If you are earning in Vietnam and want to send money home regularly, a work permit plus TRC gives you a legal, documented path to do that.

### TRC Holders (Temporary Residence Card)

TRC holders have the broadest banking access available to foreigners:

- **Full banking access** - equivalent to Vietnamese citizens in most practical respects
- Can open VND and foreign currency accounts
- Can **remit funds abroad** - salary, business income, investment returns
- Access to all retail banking products
- Easier mortgage and loan eligibility (though still harder than for Vietnamese nationals)
- Can receive property-related payments directly into account

If you are planning to stay in Vietnam long-term, getting your TRC sorted is probably the single biggest improvement you can make to your practical financial life here.

### Business Owners / Foreign-Invested Company

If you have set up a foreign-invested enterprise (FIE) in Vietnam:

- Company can open **corporate accounts in VND and USD**
- Outward remittance permitted for legitimate business expenses, profit repatriation, and salary payments
- **Profit repatriation requires a completed annual audit and tax clearance certificate** - you cannot simply move profits offshore without this
- Capital accounts (for investment capital) and current accounts (for operating expenses) are kept separate and have different rules

Many business owners discover the profit repatriation requirement only when they try to send money home. Do not skip the annual audit.

## Which Banks Are Most Expat-Friendly

Not all Vietnamese banks are equal when it comes to serving foreigners. Here is a practical ranking:

- **HSBC Vietnam** - Full English service, international wire transfers are straightforward, higher minimum balances required
- **Standard Chartered** - English service, strong international focus, fewer branches but solid for expats
- **Techcombank** - Best Vietnamese bank for English-language digital banking; the app is excellent and widely used by expats
- **Vietcombank (VCB)** - Largest Vietnamese bank with the widest ATM network; English internet banking available; a solid everyday choice
- **BIDV** - Widely used, strong ATM network, functional English internet banking
- **VPBank** - Good mobile app, improving English service
- **MB Bank** - Popular with younger expats for app quality and ease of use

Avoid smaller local banks with Vietnamese-only interfaces if you cannot read Vietnamese. You will struggle with OTP messages, customer service, and statement interpretation.

## Opening a Bank Account: What You Need

For TRC or work permit holders, most banks require:

1. **Passport** (original and copy)
2. **Valid Vietnamese visa or TRC** (original and copy)
3. **Work permit** (if applicable)
4. **Proof of address** - lease agreement or hotel confirmation letter
5. **Initial deposit** - varies by bank, typically 0 to 500,000 VND
6. **Tam Tru (temporary residence registration)** - some banks require this, others do not

Get a **Vietnamese SIM card before going to open an account**. You will need a local phone number for the OTP verification that is central to Vietnamese mobile banking. Without a local number, you cannot complete setup.

{{holafly:banking}}

## Sending Money Abroad

This is where the rules get more specific:

- **TRC or work permit holders remitting salary** - you need payslips, work permit, tax identification code, and recent bank statements. Keep these documents current.
- **Business owners repatriating profit** - requires completed annual audit and tax clearance. Budget time for this: the audit process takes weeks, not days.
- **No restriction on bringing money into Vietnam** - incoming transfers are straightforward regardless of visa status
- **Wire transfers via Vietnamese banks** - possible but slow and expensive. Wise is widely recommended for regular international transfers due to better rates and speed.
- **Western Union and MoneyGram** - available at post offices and some bank branches for cash-based transfers

## Practical Tips

- **Get a Vietnamese SIM before opening your account** - needed for OTP and mobile banking setup
- **Set up e-banking and mobile app immediately** - most transaction approvals now require app confirmation; without it, you lose significant functionality
- **Keep a foreign card as backup** - a Wise Debit card or similar is useful when you travel, when systems are down, or when you need a currency other than VND
- **Vietnamese banks charge for international ATM withdrawals** - some foreign bank accounts (especially Wise and Charles Schwab) refund these fees; factor this into your banking setup

For a broader picture of what things cost day-to-day, see our [cost of living guide](/guides/cost-of-living).

Have questions about your specific situation? [Contact us](/contact) and we can point you in the right direction.

---

*Disclaimer: Banking regulations and individual bank policies change regularly. This article reflects the general framework as of April 2026. Always verify current requirements directly with your chosen bank and a qualified financial or legal advisor before making decisions.*
    `
  },

  'vietnam-work-permit-exemptions-decree-393-2026': {
    slug: 'vietnam-work-permit-exemptions-decree-393-2026',
    title: 'Vietnam Work Permit Exemptions 2026: Who Is Exempt Under Decree 393',
    metaTitle: 'Work Permit Exemptions Under Decree 393',
    excerpt: 'Decree 393/2026/ND-CP replaces Decree 219 on 5 December 2026 and lists 18 cases where a foreign worker does not need a work permit. Here is who is exempt and what paperwork still applies.',
    author: 'Vietnam Launchpad Team',
    date: '2026-10-26',
    readTime: '7 min read',
    category: 'Visas & Immigration',
    content: `
Decree 393/2026/ND-CP replaces Decree 219/2025/ND-CP on 5 December 2026. It lists 18 cases where a foreign worker does not need a work permit in Vietnam. Until that date, the current rules stay in force.

This post covers who is exempt, how the company owner and short-term rules work, what paperwork exempt workers still file, and what is new compared with Decree 219. You can also run your own case through our [work permit checker](/tools/work-permit-checker).

## When does Decree 393/2026 take effect?

Decree 393/2026/ND-CP takes effect on 5 December 2026. It was signed on 20 October 2026 and replaces Decree 219/2025/ND-CP. It has five chapters and 37 articles. Provincial People's Committees are the competent authorities for work permits and exemption certificates (Article 5).

## Who is exempt from a work permit in Vietnam?

Article 8 of the decree lists 18 exempt cases. In plain English, they are:

1. Cases carried over from Labour Code Article 154, clauses 3 to 8. These include heads of representative offices or projects, people in charge of international organisations or foreign NGOs, people who enter Vietnam for under 3 months to offer services, people who come to deal with urgent and complex technical problems, foreign lawyers licensed to practise in Vietnam, foreigners married to a Vietnamese citizen and living in Vietnam, and cases exempted by a treaty.
2. Owners or capital-contributing members of a limited liability company with contributed capital of VND 3 billion or more.
3. Chairpersons or board members of a joint stock company with contributed capital of VND 3 billion or more.
4. People entering Vietnam to give professional or technical consultancy, or do other work, on programmes and projects funded by ODA, non-refundable aid or concessional loans.
5. Foreign journalists confirmed by the Ministry of Foreign Affairs.
6. People sent by a competent foreign body to teach or manage at education institutions set up at the request of foreign diplomatic missions or intergovernmental organisations, or under treaties Vietnam has joined.
7. Foreign students and trainees studying in Vietnam or abroad who have an internship agreement or job invitation from an employer in Vietnam, and trainees on Vietnamese seagoing ships.
8. Relatives of foreign mission staff who may work in Vietnam under a treaty.
9. People with official (service) passports who come to work for state agencies or political or socio-political organisations.
10. People responsible for setting up a commercial presence in Vietnam.
11. Volunteers who are unpaid, work under a treaty and are confirmed by a foreign diplomatic mission or international organisation in Vietnam.
12. People entering Vietnam to carry out international agreements signed by central or provincial agencies.
13. Short-term workers, and intra-company transferees within the 11 WTO service sectors listed in the decree.
14. Foreigners in education. This covers people in joint education or training programmes, research, technology transfer or international education projects approved or signed by the authorities, and people on cooperation programmes between a foreign and a Vietnamese education institution. It also covers people with a master's degree or higher in STEM, science, technology, digital transformation, finance, economics or business administration who teach or research, people with a doctorate teaching or researching at vocational or higher education, and professors and associate professors teaching or researching at vocational or higher education.
15. Foreign workers confirmed by a ministry, a ministerial-level agency or a provincial People's Committee.
16. People entering Vietnam on the special visa exemption card under Decree 221/2025/ND-CP.
17. Experts working in fields on the Prime Minister's strategic technology and strategic technology product lists, and their relatives.
18. Foreign workers brought in under the Prime Minister's decision on the national programme to develop artificial intelligence human resources.

## Do company owners and board members need a work permit?

Not if they meet the VND 3 billion test. Owners or capital-contributing members of a limited liability company, and chairpersons or board members of a joint stock company, are exempt when contributed capital is VND 3 billion or more. This is the same threshold as under Decree 219.

Owners and board members who meet the test file a notice, not an exemption certificate application. Under Article 10, clause 4, the employer notifies the authority at least 3 working days before the start date.

Being the legal representative on its own is not enough. If you do not meet the capital test, you should expect to need a work permit. Our [company setup service](/services/company-setup) and the [company setup guide](/guides/company-setup-vietnam) explain how capital and roles are set up.

## What counts as short-term work?

In the decree, short-term work means managers, executives, experts or technical workers working for one or more Vietnamese employers for no more than 90 days in total in a calendar year. The calendar year runs from 1 January to 31 December.

There is a catch. If there is an employment relationship and you are paid, a work permit application is required (Article 8, clause 13a). So a short stay is not a way around the rules for paid employment.

## Are foreigners married to Vietnamese citizens exempt?

Yes. Foreign nationals married to a Vietnamese citizen and living in Vietnam are exempt from a work permit. The exemption sits in Article 154 of the Labour Code, and Decree 393 pulls in Article 154, clauses 3 to 8. It is not on its own line in the decree's list of 18 cases, but it is covered through that first item.

Your employer files a notice at least 3 working days before you start. Our post on [working on a marriage TRC](/blog/can-you-work-on-marriage-trc-vietnam) covers the spouse situation in more detail.

## Does exempt mean no paperwork?

Not always. Exempt workers do not need a work permit, but they either need an Exemption Certificate or must send a notice. The route depends on the case.

For the certificate route, the employer files 10 working days to 60 days before the start date. The authority issues the certificate within 5 working days of a complete file. It is valid for up to 2 years.

For the notice route, the employer notifies the authority at least 3 working days before the start date. The decree puts these in the notice-only group:

- Owners and board members who meet the VND 3 billion test
- Foreigners married to a Vietnamese citizen and living in Vietnam
- Foreign lawyers licensed in Vietnam
- People who come for under 3 months to offer services or fix urgent technical problems
- Accredited journalists
- Relatives of mission staff
- People setting up a commercial presence
- Short-term workers
- Some education cases
- Holders of the special visa exemption card

Other cases need a certificate. If you are not sure which route applies, ask the authority or a licensed professional.

For workers who are not exempt, a work permit application is filed 10 working days to 60 days before the start date. It is decided within 10 working days and is valid for up to 2 years. Our [work permit service](/services/work-permit) can handle this for you.

## What is new compared with Decree 219?

Three cases are new. These are the special visa exemption card, strategic technology experts and their relatives, and the AI talent programme.

Two other things changed:

- Education exemptions are now spelled out as specific cases.
- Intra-company transferees are now defined as managers, executives and experts. Technical workers are no longer listed in that definition. Documents already issued for technical workers stay valid until they expire. They can be renewed as experts if the person meets the experience rule.

## What rules apply until 5 December 2026?

Decree 219/2025/ND-CP applies until 5 December 2026. Do not apply the new list to work that starts before that date.

Article 35 covers the switch. Work permits and exemption certificates issued under Decree 219/2025 keep working until they expire. Applications filed before 5 December 2026 are still decided under Decree 219.

## How can you check your own situation?

Start with our [work permit checker](/tools/work-permit-checker). It gives you a quick read on whether you are likely to need a permit.

Then read the [working in Vietnam guide](/guides/working-in-vietnam) and the [company setup guide](/guides/company-setup-vietnam) if you own or plan to own a company. If you are on a spouse visa, see the [marriage TRC post](/blog/can-you-work-on-marriage-trc-vietnam) and the [TRC guide](/guides/trc-vietnam).

If you want a licensed professional to look at your case, see our [work permit service](/services/work-permit) or [contact us](/contact).

---

*Published October 2026. Decree 393/2026/ND-CP takes effect on 5 December 2026 and Vietnamese work permit rules are subject to change. Confirm current requirements with a licensed professional before making employment decisions.*
    `
  }
};

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const post = blogPosts[slug];
  return post && !post.unpublished ? post : null;
}

export function getAllBlogPosts(): BlogPost[] {
  return Object.values(blogPosts).filter((post) => !post.unpublished).sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllBlogSlugs(): string[] {
  return Object.keys(blogPosts).filter((slug) => !blogPosts[slug].unpublished);
}
