/* =====================================================================
   CONTENT FILE: edit this file to change your site and publish posts.
   ---------------------------------------------------------------------
   1. Change SITE below to your own name, title and tagline.
   2. To publish a post, copy one of the objects in POSTS, paste it at
      the TOP of the list, and change the fields.
   3. "body" uses simple formatting:
        ## Heading         ### Smaller heading
        **bold**  *italic*  [link text](https://example.com)
        - bullet item      1. numbered item
        > quotation
        ---                (a dividing line)
        ::: box            (starts a shaded box; end it with :::)
        | a | b |          (table rows; the first row is the header)
   ===================================================================== */

const SITE = {
  title: "Thoughts",
  initials: "Th",
  tagline: "Thinking out loud about society, water, land, settlements and governance, and teaching the research methods behind good evidence.",
  author: "Luvuyo Jalisa",
  authorInitials: "LJ",
  authorBio: "I'm Luvuyo Jalisa, a writer and researcher working on water, land, human settlements and governance. I publish a weekly opinion piece and plain-language guides to research methods, so that more people can read, question and produce evidence.",
  subscribeBlurb: "A Weekly Brief on key developments and a weekly opinion, plus guides on methods, research and systematic reviews. Free, no spam, unsubscribe any time.",
  // Newsletter sign-ups. provider: "substack" or "buttondown".
  // username: your Substack address name (NAME.substack.com) or your Buttondown username.
  newsletter: { provider: "substack", username: "luvuyojalisa" }
};

const SECTIONS = [
  { id: "opinions",    name: "Weekly Opinions",     desc: "A short opinion every week on the issues shaping how we live together." },
  { id: "brief",       name: "Weekly Brief",        desc: "Every week: the key developments in water, land, human settlements and governance, with sources." },
  { id: "water",       name: "Water Issues",        desc: "Access, scarcity, sanitation, pricing and who decides where water goes." },
  { id: "land",        name: "Land Issues",         desc: "Tenure, ownership, restitution, reform, and the politics of the ground beneath us." },
  { id: "settlements", name: "Human Settlements",   desc: "Housing, informal settlements, cities, towns and the right to a decent place to live." },
  { id: "governance",  name: "Governance",          desc: "Institutions, accountability, public participation and leadership." },
  { id: "methods",     name: "Methodologies",       desc: "How to design a study: questions, methods, sampling and ethics.", learn: true },
  { id: "research",    name: "Research",            desc: "Reading, critiquing and writing research, explained plainly.", learn: true },
  { id: "reviews",     name: "Systematic Reviews",  desc: "How evidence is gathered, appraised and combined, step by step.", learn: true }
];

/* The recommended reading order on the "Learn research" page (post ids). */
const LEARN_PATH = ["research-question", "choosing-a-method", "read-a-paper", "which-review", "systematic-review-steps"];

const POSTS = [
{
  id: "weekly-brief-2026-12-25",
  section: "brief",
  title: "Weekly Brief: Fire in Alexandra, water back in Nama Khoi, and mayors chase R484 billion",
  dek: "The 19 December Alexandra fires and the housing grant directive that followed, water restored in Nama Khoi, new mayors' debt drives, the Expropriation Act still waiting to start, and new evidence syntheses.",
  date: "2026-12-25",
  body: `
*Weekly Brief: compiled from public sources and reviewed by Luvuyo Jalisa before publication. Covers 19 to 24 December 2026.*

## This week at a glance
- Two fires in Alexandra on 19 December killed a woman and left nearly 50 families homeless. On 22 December the national Department of Human Settlements directed Johannesburg to use its informal settlements grant to help them.
- The Department of Water and Sanitation says water has been restored to all areas of Nama Khoi in the Northern Cape after outages from October.
- Newly elected mayors have launched debt-collection drives. Consumers owe municipalities R484.5 billion, and councils collect 63.9% of what they bill.
- Two years after it was signed, the Expropriation Act still has no commencement date.

## Human Settlements
### Alexandra fires: a death, displaced families, and a grant directive
Two separate fires in Alexandra, north of Johannesburg, on 19 December killed a woman and destroyed about 15 shacks, affecting nearly 50 families. Early reports gave higher counts. On 22 December the national Department of Human Settlements directed the City of Johannesburg to use part of the 1% allocation in its 2026/27 Informal Settlements Upgrading Programme Grant for emergency help: building materials, temporary residential units, emergency accommodation and repairs. The department did not say how much money is involved or when the help must be delivered. It said illegal electricity connections are suspected as the cause, but this has not been confirmed. [The National, 23 December](https://thenational.co.za/news/2026-12-23-joburg-ordered-to-fast-track-emergency-housing-for-alexandra-fire-victims/)

SASSA provided hot meals, mattresses, blankets and emergency financial support to displaced families. [IOL, 21 December](https://iol.co.za/news/south-africa/2026-12-21-alexandra-fire-sassa-steps-in-with-hot-meals-mattresses-and-emergency-relief-for-displaced-families/) The Gauteng government also announced a permanent disaster command council after the fire. [Inside Metros, 21 December](https://insidemetros.co.za/2026/12/21/gauteng-establishes-permanent-disaster-command-council-following-fatal-alex-fire/)

Fires in dense informal settlements recur every summer. The 1% emergency allocation exists for exactly this, but how quickly it reaches families is the real test.

## Water
### Supply restored in Nama Khoi, but the system is fragile
The Department of Water and Sanitation says water has been restored to all affected areas of Nama Khoi Local Municipality in the Northern Cape, after disruptions that ran from October into December. It linked the outages to recurring pipe bursts and ageing regional infrastructure. It warned that weekend pipeline failures still forced temporary cuts for repairs, and that reservoirs were at about 40% in most areas. Tankers remain on standby, and the department is meeting weekly with Vaal Central Water and the municipality. [SAnews](https://www.sanews.gov.za/south-africa/water-supply-restored-across-nama-khoi-communities)

## Governance
### New mayors go after unpaid municipal bills
Mayors elected after the November local government elections have launched debt-collection drives in Johannesburg, Tshwane, Nelson Mandela Bay, eThekwini and Msunduzi, including cutting water and electricity to non-paying properties. The October medium-term budget put consumer debt owed to municipalities at R484.5 billion by June 2026, with councils collecting only 63.9% of what they bill. The report warns that closing a hole of nearly half a trillion rand "will take more than festive theatre". [Moneyweb, 23 December](https://www.moneyweb.co.za/news/south-africa/new-mayors-go-to-war-against-municipal-non-payers/)

Collection matters, because municipalities that do not collect cannot pay Eskom or water boards. Cut-offs must still follow due process, and many households cannot pay. The indigent register is part of the answer.

## Land
### The Expropriation Act still awaits a start date
*Status check, older than this week but important.* The Expropriation Act 13 of 2024 was signed in December 2024 and published in January 2025. It comes into force only when the President proclaims a date in the Gazette, and no such proclamation has been made. Until then, expropriations still fall under the 1975 Act. Court challenges by the DA, AfriForum and others are still pending. [Expropriation Act, 2024 (Laws.Africa)](https://lawlibrary.org.za/akn/za/act/2024/13/eng@2025-01-24)

## New articles and research
- **Meta-review:** *Reducing community violence: a meta-review* (2026, 16 December). Campbell Systematic Reviews, 22(4), open access. [Campbell Systematic Reviews](https://www.scilit.com/sources/5999). It brings together 169 systematic reviews. A "review of reviews" is a good example of how evidence synthesis scales up when a field has too many reviews for any single one to settle the question. See the [systematic review guide](#post-systematic-review-steps).
- **Systematic review (older, very relevant):** *Climate shocks, smallholder migration and settlement in water catchment areas of Sub-Saharan Africa: a systematic review of linked socioeconomic and land-use association* (2026, 18 November). Frontiers in Water. [Read it](https://www.frontiersin.org/journals/water/articles/10.3389/frwa.2026.2004775/full). It follows PRISMA 2020 with a prespecified protocol. It connects all four themes of this site: climate pressure moves people, people settle in catchments, and that changes land use and water.

## Recently on Thoughts
- [Weekly Brief, 18 December](#post-weekly-brief-2026-12-18): Johannesburg's water crisis, the Hope Street ruling and the Earl Street judgment.
- [Systematic reviews, step by step](#post-systematic-review-steps): a plain-language walk through the method.

## Questions to watch
1. How much of Johannesburg's informal settlements grant reaches Alexandra's families, and how quickly?
2. Will Nama Khoi's supply hold through the summer peak, with reservoirs at about 40%?
3. Do the mayors' debt drives protect indigent households and follow due process?
4. When will the President proclaim a start date for the Expropriation Act, and will the court rulings come first?
`
},

{
  id: "weekly-brief-2026-12-18",
  section: "brief",
  title: "Weekly Brief: Joburg's taps run dry as the world pledges billions for water",
  dek: "Johannesburg's supply crisis, a Cape Town eviction ruling, a court challenge to expropriation, the Coalitions Bill, and new research on audits, restitution spending and sanitation.",
  date: "2026-12-18",
  body: `
*Weekly Brief: compiled from public sources and reviewed by Luvuyo Jalisa before publication.*

## This week at a glance
- Johannesburg Water reported severe bulk supply constraints across several systems, and Cosmo City residents described going up to two weeks without reliable water.
- The 2026 UN Water Conference closed in Abu Dhabi with billions in financing pledges and a new four-country aquifer agreement in West Africa.
- The Western Cape High Court ordered 226 Hope Street occupiers out of three central Cape Town buildings by 31 March 2027.
- Public comment on the municipal "Coalitions Bill" closed on 15 December; hearings start in February 2027.
- A legal challenge to expropriation without compensation in Nelson Mandela Bay also targets the 2024 Expropriation Act.

## Water
### Johannesburg's bulk supply falters
Johannesburg Water said several central systems (Palmiet, Swartkopjes and Eikenhof) had faced severe incoming supply constraints since about 9 December, leaving parts of Central Johannesburg, Commando, Randburg, Roodepoort and Soweto with low pressure or no water. A power incident at Rand Water's Eikenhof facility on 11 December slowed recovery, and some reservoirs remained critically low. At the same time, City Power reported 4,308 outstanding electricity fault calls. [Sowetan, 14 December](https://www.sowetan.co.za/news/2026-12-14-joburg-residents-face-prolonged-power-and-water-outages/)

### Cosmo City: "We cannot bathe, we cannot cook"
Residents of Cosmo City described up to two weeks without reliable water. One resident of Extension 6 reported eight days without supply, with water being sold at R30 for 20 litres, and residents protested the previous week. Johannesburg Water attributed the pressure to high consumption, limited bulk supply and low reservoir levels. [The National, 14 December](https://thenational.co.za/news/2026-12-14-we-cannot-bathe-we-cannot-cook-cosmo-city-residents-demand-reliable-water/)

### UN Water Conference ends with financing pledges
The 2026 UN Water Conference, co-hosted by the United Arab Emirates and Senegal, closed on 10 December with close to 12,000 participants. Outcomes included US$43.2 billion in financing announced by the UAE, a Water.org coalition aiming to mobilise US$10 billion for 100 million people, and an agreement by Senegal, The Gambia, Guinea-Bissau and Mauritania to jointly manage the Senegal-Mauritania Aquifer Basin. The conference's own leadership stressed that pledges must now become delivery. [United Nations, 10 December](https://www.un.org/sustainabledevelopment/blog/2026/12/closing-press-release-2026-un-water-conference/)

## Land
### Expropriation without compensation goes to court in Nelson Mandela Bay
*Reported 8 December.* Sakeliga has asked the Eastern Cape High Court to set aside Nelson Mandela Bay Municipality's decision to expropriate two properties in Bethelsdorp without compensation, reportedly for a new township development. It also wants the 2024 Expropriation Act declared unconstitutional. The Act is not yet in force because it awaits a commencement date, and a ruling on separate DA and AfriForum challenges, heard in the Western Cape High Court in August, is still pending. [EWN, 8 December](https://www.ewn.co.za/2026/12/08/npo-sakeliga-challenges-expropriation-without-compensation-in-eastern-cape-court)

## Human Settlements
### Hope Street occupiers ordered out by March 2027
The Western Cape High Court has ordered the eviction of 226 named occupiers from three Hope Street buildings in central Cape Town by 31 March 2027. Households that accept temporary emergency accommodation cannot be evicted until the City provides it. The City has offered 40 serviced sites at Wolwerivier, about 30 km from the CBD. Residents, many of them women-headed households, say moving there would cut them off from jobs and schools. In her judgment, Judge Melanie Holderness pointed to "the enduring legacy of spatial apartheid". [The National, 12 December](https://thenational.co.za/news/2026-12-12-more-than-200-hope-street-occupiers-face-eviction-from-cape-town-buildings/)

## Western Cape again!!
On 17 December 2026, the Western Cape High Court set aside the Independent Appeal Tribunal’s 6 May 2024 decision blocking social housing for 150 families on the City-owned Earl Street site in Woodstock, reinstating Heritage Western Cape’s conditional approval. The three-judge bench held that the Tribunal acted ultra vires and failed to perform the mandatory balancing exercise under section 38(3)(d) of the NHRA, stressing—in line with Adonisi—that heritage legislation exists to safeguard genuine cultural significance, not “to preserve suburban exclusivity or insulate neighbouring property values from constitutionally mandated spatial integration”.

I will be following the Portfolio Committee on Human Settlements to see whether they have this on their radar 

### Housing and water, linked at the global level
At the UN Water Conference, UN-Habitat cited its 2026 SDG 11 report's estimate that 1.16 billion people live in slums, within a wider group of more than 3 billion people who lack adequate housing. It argued that progress on urban drinking water is closely tied to chronic underinvestment in upgrading informal settlements. [UN-Habitat](https://unhabitat.org/2026unwc)

## Governance
### Coalitions Bill: comments closed, hearings in February
Written submissions on the Local Government: Municipal Structures Amendment Bill, informally called the "Coalitions Bill", closed on 15 December 2026. The Bill would set rules for coalition arrangements, dispute resolution and executive structures in hung councils. Committee hearings are expected from February 2027, and the Bill will not be in force before the local government elections. [Acts Online](https://www.acts.co.za/news/blog/2026/11/coalition-bill-national-assembly-call-for-submissions)

### Water services licensing under discussion
*Reported 7 December.* The Water Services Amendment Bill, currently out for public consultation, could make licensing of water services providers compulsory. That would push struggling municipalities to review how they deliver water and sanitation, including through the Section 78 process of the Municipal Systems Act. [Infrastructure News, 7 December](https://infrastructurenews.co.za/2026/12/07/water-services-amendment-bill-moves-section-78-into-the-spotlight/)

## New articles and research
- **Report:** Auditor-General of South Africa (2026). *Consolidated general report on local government audit outcomes 2024-25 (MFMA)*. [AGSA](https://mfma-2025.agsa.co.za/pages/overview). This is the last general report before the local government elections. It concludes that councils of the current administration made "limited progress" on governance and service delivery, while noting fewer repeat disclaimed opinions and more timely financial statements.
- **Report:** Portfolio Committee on Land Reform and Rural Development (2026, 19 November). *Preliminary Budgetary Review and Recommendations Report*. [Parliament of South Africa](https://www.parliament.gov.za/press-releases/media-statement-land-reform-committee-adopts-preliminary-budgetary-review-and-recommendations-report). The department spent 75.1% of R10.468 billion, leaving R2.603 billion unspent, mostly money meant for restitution beneficiaries. It met 15 of its 23 targets, its lowest in five years, settled 239 land claims against a target of 281, and allocated 35,539 hectares against 44,000. The findings are provisional until audited.
- **Systematic review:** Russo Rickson, B., et al. (2026). *Psychosocial facilitators and barriers in sanitation facility ownership and utilisation in resource-poor settings: A systematic review*. Cureus. [Read it](https://www.cureus.com/articles/555789-psychosocial-facilitators-and-barriers-in-sanitation-facility-ownership-and-utilisation-in-resource-poor-settings-a-systematic-review). Thirty studies, reported to PRISMA 2020 and appraised with MMAT. Owning a toilet doesn't guarantee using it: water scarcity, poor maintenance, social norms and cultural beliefs all shape use. The authors call for behaviour-change work alongside infrastructure. It's a useful worked example for the [systematic review guide](#post-systematic-review-steps).
- **Journal article:** Wittmann, C. D., de Louw, P. G. B., et al. (2026). *Drought mitigation as a driver of flood hazard: Assessing the trade-offs induced by natural water retention measures*. Journal of Flood Risk Management. [doi:10.1111/jfr3.70296](https://doi.org/10.1111/jfr3.70296). Studying lowland catchments, the authors show that holding more water in the landscape to fight drought can raise local and downstream flood hazard. This is a reminder that water policy has to plan for droughts and floods together.

## Recently on Thoughts
- [Systematic reviews, step by step](#post-systematic-review-steps): a plain-language walk through the method at the top of most evidence hierarchies.
- [Water is not only scarce. It is unevenly shared](#post-water-access-not-scarcity): why the difference between physical and economic water scarcity matters.
- [Who owns the ground beneath us? A primer on land tenure](#post-land-tenure-primer): understanding the range of land rights.

## Questions to watch
1. Beyond water tankers, what is Johannesburg's plan to restore reliable bulk supply, and who gets water first while it is short?
2. Will the Hope Street households be offered accommodation close to the work and schools they depend on, or moved 30 km away?
3. Will the courts rule on the Expropriation Act before it takes effect, and can restitution spending catch up with the backlog?
`
},
{
  id: "systematic-review-steps",
  section: "reviews",
  title: "Systematic reviews, step by step",
  dek: "A plain-language walk through the method that sits at the top of most evidence hierarchies, and why its rules exist.",
  date: "2026-11-30",
  featured: true,
  body: `
A systematic review answers a focused question by finding **all** the relevant studies, judging how trustworthy each one is, and combining what they found, using methods written down *before* you start. Writing the methods down first is the whole point. It stops us from picking the studies that agree with us.

::: box
**In one sentence:** a literature review tells you what an author found interesting; a systematic review tells you what the evidence says, and shows its working.
:::

## 1. Ask a focused question
Vague questions produce unmanageable reviews. Frameworks help you break a question into searchable parts:

| Framework | Best for | Parts |
|---|---|---|
| PICO | Interventions | Population, Intervention, Comparison, Outcome |
| PEO | Exposures and experiences | Population, Exposure, Outcome |
| SPIDER | Qualitative evidence | Sample, Phenomenon of Interest, Design, Evaluation, Research type |

*Example (PICO):* In informal settlements (P), does in-situ upgrading (I), compared with relocation (C), improve household access to water and sanitation (O)?

## 2. Write and register a protocol
The protocol sets out your question, inclusion criteria, search strategy and analysis plan. Register it publicly (for example on PROSPERO, or on the Open Science Framework for topics outside health) so that readers can check whether you changed course after seeing the data.

## 3. Search widely
- Search several databases, not one (for example Scopus, Web of Science, and subject databases).
- Include **grey literature**: government reports, NGO evaluations and theses. In water, land and settlements research, a lot of evidence never reaches journals.
- Combine synonyms with OR and concepts with AND, and record every search string and date.

## 4. Screen in two stages
First titles and abstracts, then full texts, each checked against your inclusion criteria. Ideally two people screen independently and settle disagreements by discussion. Record the numbers at each stage. These numbers become your **PRISMA flow diagram**.

## 5. Extract the data
Use a standard form: study design, setting, population, intervention, outcomes and results. Pilot the form on two or three studies first.

## 6. Appraise risk of bias
Not every study deserves equal weight. Use a recognised tool that matches the study design (for example RoB 2 for randomised trials, ROBINS-I for non-randomised studies, CASP checklists for qualitative studies).

## 7. Synthesise
- **Meta-analysis:** combine results statistically when studies are similar enough.
- **Narrative synthesis:** group and compare findings systematically when they are not.
- **Thematic or meta-synthesis:** for qualitative evidence.

Then rate how certain you are in each finding, for example using GRADE (or GRADE-CERQual for qualitative findings).

## 8. Report transparently
Follow the **PRISMA 2020** checklist so that someone else could repeat your review and get the same studies.

---

**Next in this series:** choosing between scoping, rapid and systematic reviews. Have a question about your own review? Reply to the newsletter; I'll answer the common ones in a future post.
`
},
{
  id: "opinion-week-48",
  section: "opinions",
  title: "We keep mistaking delivery for development",
  dek: "Counting houses built and taps installed tells us what was spent. It doesn't tell us whether lives improved.",
  date: "2026-11-23",
  body: `
*Sample opinion drafted as a starting point. Luvuyo: rewrite it or delete it before sharing the site.*

Every budget speech has a list: units built, kilometres of pipe laid, title deeds handed over. These numbers matter. But they measure **outputs**, and we too often present them as **outcomes**.

A tap that works for three days a week isn't access to water. A house built forty kilometres from work isn't a home that improves a family's life. A title deed that a family can't afford to register again when it's inherited isn't secure tenure.

## What we should count instead
- **Reliability:** how many hours a day does the service actually work?
- **Affordability:** what share of household income does it take?
- **Location:** what can people reach from where they now live?
- **Voice:** did the people affected help shape the decision?

> Development is what people can do and be. Delivery is only one of the means.

None of this means slowing down delivery. It means being honest about what success looks like, and building that honesty into how we monitor programmes and report on them.
`
},
{
  id: "water-access-not-scarcity",
  section: "water",
  title: "Water is not only scarce. It is unevenly shared",
  dek: "The difference between physical and economic water scarcity changes what solutions we look for.",
  date: "2026-11-16",
  body: `
When we hear "water crisis", we picture dry dams. Sometimes that's the story. Often, though, the water exists and the problem is getting it to people fairly and reliably.

## Two kinds of scarcity
- **Physical scarcity:** there isn't enough water in the system to meet demand, even with good management.
- **Economic scarcity:** there is enough water, but no money, infrastructure or institutional ability to deliver it to everyone.

The two need very different responses. Physical scarcity calls for demand management, reuse and hard trade-offs between users. Economic scarcity calls for investment, maintenance, and fixing the institutions that are meant to deliver.

## The leaks we don't see
Utilities track **non-revenue water**: water that's treated and pumped but never billed, whether it's lost to leaks, theft or bad metering. Every litre lost has already cost money to clean and move. Fixing the system we have is often cheaper than building new supply.

## Questions worth asking about your area
1. Is the shortage physical, economic, or both?
2. Who gets served first when supply is cut, and who decides?
3. How much water is lost before it reaches a tap?
4. Do the people most affected have a seat where decisions are made?

::: box
**Research tip:** when you write about water, say which kind of scarcity you mean and give your source. That one habit sharpens the whole debate.
:::
`
},
{
  id: "land-tenure-primer",
  section: "land",
  title: "Who owns the ground beneath us? A primer on land tenure",
  dek: "Ownership isn't a yes-or-no question. Understanding the range of land rights is the first step to fair land policy.",
  date: "2026-11-09",
  body: `
"Land tenure" means the rules, written or unwritten, that decide who can use land, for how long, and under what conditions. Many debates go wrong because we treat tenure as a choice between "owns a title deed" and "has nothing".

## A continuum of rights
In practice, rights fall along a range:

- Informal occupation, with no recognised rights
- Occupation that is recognised or tolerated
- Customary or communal tenure
- Leasehold and rental
- Registered freehold

UN-Habitat and others describe this as the **continuum of land rights**. What matters most to a family is often not the formal category but whether their tenure is **secure**: whether they can be removed without warning.

## Why it matters
- **Investment:** people improve land they're confident they'll keep.
- **Gender:** women's rights are often the least written down, especially through marriage and inheritance.
- **Restitution and reform:** handing land over without secure, recorded rights can recreate insecurity.

> Secure tenure isn't the same as a title deed, and a title deed doesn't always mean secure tenure.

## For researchers
When you study land, find out how people *experience* their tenure, not just what the register says. Mixed methods, combining registry data with household interviews, are especially useful here.
`
},
{
  id: "informal-settlements",
  section: "settlements",
  title: "Informal settlements are not a failure of people",
  dek: "They're a response to housing systems that didn't make room. Policy works better when it starts there.",
  date: "2026-11-02",
  body: `
Informal settlements are often described as problems to clear. A more useful view is that they show people solving a housing problem the formal system left unsolved: finding land close to work, schools and transport, at a price they can pay.

## Upgrade or relocate?
Broadly, governments have two options:

| Approach | Strengths | Risks |
|---|---|---|
| **In-situ upgrading** | Keeps social networks and access to jobs; usually less disruptive | Density and site conditions can limit what's possible |
| **Relocation** | Can provide formal housing on safer land | Often moves people far from work and support networks |

The evidence generally favours upgrading where the site is safe, with relocation as a last resort that's planned *with* residents.

## Principles that hold up
1. **Participation from the start,** not consultation at the end.
2. **Incremental improvement:** basic services first, then tenure and housing over time.
3. **Location matters as much as the structure.**

*I'll be writing a systematic review on upgrading outcomes in this space. Follow along in the Systematic Reviews section.*
`
},
{
  id: "accountability-chain",
  section: "governance",
  title: "Accountability is a chain, not a slogan",
  dek: "For accountability to work, information, answerability and consequences all have to connect.",
  date: "2026-10-26",
  body: `
"We need more accountability" is easy to say. It helps to break it into the links that have to be in place for it to work.

## Three links
1. **Information:** citizens and oversight bodies can see what was promised, budgeted and delivered.
2. **Answerability:** officials have to explain and justify their decisions in a public forum.
3. **Consequences:** poor performance or wrongdoing leads to real sanctions, and good performance is recognised.

If one link breaks, the chain fails. Plenty of information with no consequences produces cynicism. Consequences without information produce scapegoats.

## Where citizens come in
- Ward committees, public hearings and budget consultations are formal routes. Use them, and keep a record of them.
- Social audits let communities check delivery against what was promised.
- Independent media and researchers turn raw data into information people can use.

> Leadership is tested by what happens when nobody is watching, and governance is about building systems so that someone always is.
`
},
{
  id: "research-question",
  section: "methods",
  title: "How to write a good research question",
  dek: "Every good study begins with a question that is clear, focused and answerable. Here's how to get there.",
  date: "2026-10-19",
  body: `
Most struggling research projects have the same root cause: the question was never pinned down. A good question decides your method, your data and your analysis.

## Test your question with FINER
- **F**easible: can you answer it with the time, money and access you have?
- **I**nteresting: does anyone (beyond you) need the answer?
- **N**ovel: does it add something, even if only a new setting?
- **E**thical: can you answer it without harming participants?
- **R**elevant: will it inform policy, practice or theory?

## From topic to question
| Stage | Example |
|---|---|
| Topic | Water in informal settlements |
| Narrower | Women's experience of water access in informal settlements |
| Question | How do women in informal settlements in [city] manage household water when municipal supply is interrupted? |

Notice that the final version names a population, a phenomenon and a setting. That makes it researchable.

::: box
**Exercise:** write your question, then underline the population, the issue and the place. If any of them is missing, the question is still a topic.
:::
`
},
{
  id: "choosing-a-method",
  section: "methods",
  title: "Qualitative, quantitative or mixed? Let the question choose",
  dek: "Methods aren't loyalties. They're tools, and each answers a different kind of question.",
  date: "2026-10-12",
  body: `
Researchers sometimes describe themselves as "a qualitative person" or "a numbers person". It's better to let the research question decide.

| If your question asks… | Consider | Typical tools |
|---|---|---|
| *How many? How much? Is there a difference?* | Quantitative | Surveys, experiments, secondary data, statistics |
| *How? Why? What is it like?* | Qualitative | Interviews, focus groups, observation, document analysis |
| *Both: what is happening, and why?* | Mixed methods | A survey followed by interviews, or the reverse |

## Common mixed-methods designs
- **Explanatory sequential:** numbers first, then interviews to explain surprising results.
- **Exploratory sequential:** interviews first, then a survey to test how widely the themes apply.
- **Convergent:** both at once, compared at the end.

## A note on rigour
Qualitative research isn't "softer". It has its own standards: credibility, transferability, dependability and confirmability. Quantitative research relies on validity, reliability and generalisability. Name the standards you're holding yourself to.
`
},
{
  id: "read-a-paper",
  section: "research",
  title: "How to read a research paper without reading it all",
  dek: "A practical order for reading academic papers, and the questions to ask at each stage.",
  date: "2026-10-05",
  body: `
You don't have to read a paper from start to finish. Read it in passes, and stop as soon as you know whether it's useful.

## Pass 1: Five minutes
1. Title and abstract
2. Headings
3. Figures and tables
4. The conclusion

*Decision: is this relevant to my question?*

## Pass 2: Twenty minutes
Read the introduction (what gap is being filled?) and the discussion (what do the authors claim, and what do they admit are limitations?).

## Pass 3: The methods, critically
This is where you decide whether to believe it.
- Who was studied, and how were they chosen?
- Was the sample big enough, and was it representative?
- Do the methods actually answer the stated question?
- Who funded the study? Are there conflicts of interest?

> A finding is only as strong as the method that produced it.

::: box
**Keep a reading log:** citation, question, method, main finding, limitations, and how it relates to your work. In six months you'll be glad you did.
:::
`
},
{
  id: "which-review",
  section: "reviews",
  title: "Narrative, scoping, systematic or meta-analysis: which review do you need?",
  dek: "Different kinds of literature review answer different questions. Choosing the wrong one wastes months.",
  date: "2026-09-28",
  body: `
"Literature review" covers several quite different methods. Here's how they compare.

| Review type | Purpose | Searching | Appraisal | Synthesis |
|---|---|---|---|---|
| **Narrative** | Overview or argument | Selective | Usually none | Descriptive |
| **Scoping** | Map what exists and find gaps | Comprehensive | Usually none | Charting and mapping |
| **Rapid** | Timely evidence for a decision | Streamlined | Simplified | Summary |
| **Systematic** | Answer a focused question | Comprehensive | Yes, formal | Narrative or statistical |
| **Meta-analysis** | Pool results statistically | Comprehensive | Yes, formal | Statistical |

## A quick decision guide
- New topic and you don't know what's out there? **Scoping review** (report it with PRISMA-ScR).
- A clear question about whether something works? **Systematic review**, with a meta-analysis if the studies are similar enough.
- Policy-maker needs an answer in weeks? **Rapid review**, stating clearly which shortcuts you took.
- Building an argument for an essay or introduction? **Narrative review**, being honest that it is selective.

Read next: [Systematic reviews, step by step](#post-systematic-review-steps).
`
}
];
