# CLIENTS.md: one client per session

The clients the lessons use, one per session, each with one question. Hand-edited. `scripts/test-clients.mjs`
recomputes every figure below and fails if a lesson disagrees. All of them are invented: no real client, and nothing
that could point to one (PEDAGOGY 5.0). Until 2026-12-28 one family,
the Coles, ran through every session; no served page names it now.

Tax figures are kept in `facts/FACTS.json`, with their sources, and change each year.

`scripts/build-clients.mjs` places the ten lines, and Session 3's papers and meeting, in the pages of Sessions 2 to 5. Edit
here and rebuild. Session 1's ten lines are typed in its page and compared with these.

## Session 1: Frances Doyle

**Her question:** "What will the tax bill be, and can we shrink it?"

The ten lines on the page, exactly:

- Frances, 74, sold a family company years ago. Divorced since 2005.
- Two adult children, Nora and Paul.
- Stocks and bonds: $28 million.
- Rental buildings: $9 million.
- Home: $2 million. IRA: $1 million.
- Total: $40 million. No debts.
- She has made no large gifts.
- Her will splits everything between Nora and Paul.
- Her IRA form, signed in 2008, names her sister Joan.
- Her state has no estate tax. She asks: "What will the tax bill be, and can we shrink it?"

**The bill, for a death in 2027:** $40,000,000 less the exemption of $15,480,000 is $24,520,000. At 40% that is **$9,808,000**.

**Two usual wrong answers:** $13,200,000, if the old law had come back (exemption rounded to $7,000,000, a stand-in that is
not an IRS figure), and $16,000,000, if all of it were taxed.

**The steps:** section 01 works out the bill and the yearly gifts, 03 sorts what can be looked up from what is a judgment, and
07 answers her in the closing check.

**Yearly gifts:** $20,000 to each of two children for ten years is $400,000, which saves $160,000.

**Told in confidence** (the postcard, section 04): her children do not know that the IRA form names Joan. Paul quietly
borrowed money from her. She has a new diagnosis that she has not shared. And one set of details that names no one and still
points to her: 74, sold the family company, her town, $40 million.

**Papers on the desk** (section 05): meeting notes 2026, will 2015, building appraisals 2025 (nine buildings, $9,000,000), IRA
form 2008, sale agreement 2011, bond statement 2026, divorce decree 2005. The document set in Appendices A2 and A8 is the sale
agreement, nine leases, the will and the IRA form: about 75,000 words, 135,000 tokens at about 1.8 tokens a word.

## Session 2: Anita Rao

**Her question:** "Should I move some to Roth this year?"

The ten lines on the page, exactly:

- Anita was born in 1965 and turns 62 in 2027. Single, no children.
- She retired in December 2026.
- Pension: $30,600 a year. No other income in 2027.
- Traditional IRA: $800,000, all pre-tax.
- Bank savings: $150,000, enough to pay the tax.
- She will wait until 70 for Social Security.
- Her required withdrawals start in 2040.
- From then on she expects to be in the 22% bracket.
- Her old employer covers her health insurance until 65.
- No state income tax. She asks: "Should I move some to Roth this year?"

**The answer, for 2027:** $30,600 less the standard deduction of $16,600 is $14,000 of taxable income. The 12% bracket ends at
$52,025, so $38,025 fits. The tax on that is **$4,563**. Converting $80,000 costs $13,797.50, because part of it is taxed at 22%.

**The table the prompt asks for** (section 02), tax now and what it saves against paying 22% later: $20,000 costs $2,400 and
saves $2,000; $38,025 costs $4,563 and saves $3,802.50; $60,000 costs $9,397.50 and $80,000 costs $13,797.50, and each still
saves $3,802.50. The 10% bracket ends at $12,800, below her $14,000, so no converted dollar is taxed at 10%.

**The slip the builder shows:** forgetting the standard deduction gives $21,425, which is $16,600 too low.

**The steps:** section 01 checks the rules, 02 gets the number, 04 hands over the table and the draft email, 05 checks the
sources, then the three IRS figures behind the table, and answers her. The full answer opens only in section 05.

**What only she can decide:** whether to count on 22% later. At 22% both ways, converting more than $38,025 saves nothing
more. If her later rate is higher, converting more starts to pay.

**The wrong citation** (section 01): an email says her withdrawals begin at 73. The section it cites is real. Age 73 is for people
born from 1951 to 1958. Her first is for 2040, and she may take it as late as 1 April 2041.

**Told in confidence:** she may move in with her sister, who is ill, and has told no one else.

## Session 3: Dana Ruiz

**Her question:** "Which one do I pay off first?"

The ten lines on the page, exactly:

- Dana, 36, is a dental assistant with one child, age 7.
- Take-home pay: $4,300 a month.
- Rent, food, child care and the rest: $3,180.
- Credit card: $9,000. Minimum payment $270.
- Personal loan: $5,000 at 15%. Payment $200.
- Car loan: $8,000 at 7%. Payment $250.
- That leaves $400 a month. Savings: $600.
- A 2024 card letter says 12%. The December 2026 statement says 26%.
- In confidence: her mother, who helps with child care, does not know about the debt.
- She asks: "Which one do I pay off first?"

**The answer:** the card. Every order pays $1,120 a month. Card first takes 23 months and $3,331 of interest; the loan first
24 months and $3,814; the car first, with the card last, 24 months and $4,775. Interest is added monthly, and a cleared debt's payment moves to the
next one.

**What only she can decide:** whether to build a small cash cushion first.

### The ten papers

`D3` is current. `D7` is the letter it replaced. Session 3's search ranks these by the words they share, so changing one word
moves its scores: rebuild, then run `test-clients`, which holds the four results the lesson teaches.

- **D1** Intake notes, first call with Dana Ruiz, 8 December 2026. Dana is 36, a dental assistant, with one child, age 7. She wants to know which debt to pay first. She has 400 dollars a month to put toward it beyond the minimums. She called the credit card the cheap one. Her mother minds the child after school. Next step: Dana sends the papers for all three debts.
- **D2** Monthly budget worksheet, completed by Dana, December 2026. Take-home pay 4,300. Rent 1,450. Food 640. Utilities and phone 310. Fuel, insurance and repairs 340. After-school program 260. Everything else 180. Total living costs 3,180. What is left before any debt payment is 1,120. The worksheet does not list holiday spending or car repairs over 100 dollars.
- **D3** Fernway Visa statement, closing 15 December 2026. New balance 9,000 dollars. Minimum payment due 270 dollars. Annual percentage rate (APR) for purchases: 26 percent. The introductory APR on this account ended in October 2025. Interest billed this period 195 dollars. If you make only the minimum payment you will pay more in interest and take longer to clear the balance.
- **D4** Auto loan agreement, Millrace Credit Union, signed 12 December 2022. Amount financed 16,500 dollars, repaid over 84 months at 250 dollars a month. Fixed at 7 percent for the full term. The vehicle secures the loan, and the lender may repossess it after a missed payment. The borrower may prepay in any amount without penalty.
- **D5** Personal loan note, Tallgrass Lending, June 2025. Borrowed 7,200 dollars for a dental bill and a move, in 48 installments of 200 dollars. Set at 15 percent until paid. Unsecured. Anything extra goes to principal and does not lower the next installment. A late fee of 25 dollars applies after ten days.
- **D6** Pay stub, Birchline Dental, period ending 11 December 2026. Dana Ruiz, dental assistant, 40 hours a week. Net pay for the period 1,984.62 dollars, paid every two weeks. No retirement plan deduction is shown. Health cover for employee and child is deducted before tax. Paid leave remaining: 22 hours.
- **D7** Welcome letter, Fernway Visa card, 3 October 2024. Thank you for opening your card. The interest rate we charge on your card is 12 percent. There is no annual fee. Keep this letter with your records: it sets out the interest rate, the credit limit of 9,500 dollars and how to reach us. We look forward to serving you.
- **D8** Savings account statement, Millrace Credit Union, November 2026. Closing balance 600 dollars. One deposit of 50 dollars and one withdrawal of 210 dollars, marked tires. Twelve-month high 1,140 dollars, in March. The account has no monthly fee and pays no meaningful yield.
- **D9** Apartment lease renewal, signed August 2026. Rent of 1,450 dollars is due on the first of the month through August 2027. The deposit on file is 1,450 dollars. Sixty days of written notice is needed to leave at the end of the term. Water and trash are included; power is not.
- **D10** Email from Dana, 17 December 2026. Papers attached. I could not find anything newer for the Visa than the letter that came with it, but my statement is in there too. I would like to be done with all of this in two years. Please use my personal email, not the work one.

### The meeting

1. **Advisor:** Thanks for sending everything. What has changed since we first spoke?
2. **Dana:** My hours are safe through the summer, so I can count on four hundred extra a month. I had been putting it on the loan from Tallgrass, because the Visa is only twelve percent.
3. **Advisor:** The December statement says twenty-six. The twelve was an opening rate, and it ended last year. I will run the three payoff orders side by side and send them to you.
4. **Dana:** Twenty-six. I had no idea. One thing that stays between us: my mother does not know about any of this, and she has Leo every afternoon. Please do not leave a message at home.
5. **Advisor:** Understood. Could you call Fernway this week and ask what rate they would give you now? Write down who you spoke to.
6. **Dana:** I will call them this week. And should I keep the six hundred in savings, or put that on the card too? The car needs brakes at some point.

## Session 4: Luis Ortega

**His question:** "What would you do?"

The ten lines on the page, exactly:

- Luis, 63, owns the only heating and cooling company in a small town. It has 40 employees.
- It earns about $1.5 million a year. He wants out within a year.
- He needs about $4 million after tax to retire.
- Sofia, his daughter, runs the service team. She can pay $5 million over 10 years, with interest.
- Marco, his son, works elsewhere and wants to be treated fairly.
- Ben, his manager for 20 years, can pay $6 million: $2 million now, the rest over 7 years with interest.
- A private equity firm offers $9 million: $7.5 million now, $1.5 million left invested in the company.
- It wants Luis to stay two years, and may close the local office.
- In confidence: Sofia and Ben do not know about the outside offer.
- He asks: "What would you do?"

**The answer:** none is keyed. Each exit costs him something different, and the lesson never picks one. The prices and terms are
invented to make that trade-off clear.

**What gives him away without his name:** the only heating and cooling company in Bell Harbor, 40 employees, 63.

## Session 5: Ellen and James Park

**Their question:** "Do we have enough?"

The ten lines on the page, exactly:

- Ellen and James turn 67 in 2027 and want to stop working then.
- They spend $84,000 a year, taxes included.
- The house is paid off.
- Social Security at 67: $48,000 a year for the two of them.
- Ellen's part is $30,000. James's part is $18,000.
- Savings and IRAs: $900,000.
- No pension and no debt.
- They want the money to last to 95.
- They would like $11,000 a year more for travel.
- They ask: "Do we have enough?"

**The answer:** yes, with little to spare. $84,000 less $48,000 is $36,000 a year, 4.0% of savings. If savings only match
inflation, they last 25 years, to 92. If they beat it by 2% a year, about 34 years. With travel the first year takes 5.2%, and
the money lasts 19 years. Money comes out at the start of each year.

**What only they can decide:** how much risk is comfortable, and what the travel is for.
