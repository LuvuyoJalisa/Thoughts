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
  title: "Ground Truth",
  initials: "GT",
  tagline: "Thinking out loud about society, water, land, settlements and governance, and teaching the research methods behind good evidence.",
  author: "Luvuyo Jalisa",
  authorInitials: "LJ",
  authorBio: "I'm Luvuyo Jalisa, a writer and researcher working on water, land, human settlements and governance. I publish a weekly opinion piece and plain-language guides to research methods, so that more people can read, question and produce evidence.",
  subscribeBlurb: "A Weekly Brief on key developments and a weekly opinion, plus guides on methods, research and systematic reviews. Free, no spam, unsubscribe any time.",
  // Paste a newsletter form link here (Substack, Buttondown, Mailchimp...).
  // Leave empty to show a "coming soon" message when people subscribe.
  subscribeUrl: ""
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
