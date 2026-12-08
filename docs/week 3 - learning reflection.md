# Week 3: learning reflection

## What I learned

- CI is part of the test design: a reproducible command, browser installation,
  and uploaded artifacts make a result reviewable by another person.
- AI suggestions are useful starting hypotheses, but locators and assertions
  must be checked against the live application and test artifacts.
- `test.fail()` is useful for controlled RCA demonstrations because it keeps an
  intentionally broken scenario visible without making the normal smoke suite
  appear unhealthy.
- A risk-based matrix makes the relationship between manual findings,
  automation, and release confidence explicit.

## What I changed after checking evidence

The first purchase implementation went from a product listing directly to the
cart. Evidence review identified that it did not prove search and product
details in the same business journey. TC18 now searches for `Blue Top`, opens
its details, checks the price, adds it to the cart, and completes checkout.

The Enter-key search behavior remains a documented regression signal. It was
not weakened or silently removed just to make the suite green.

## Next improvement

The next useful increment is broader CI coverage for the full TC01–TC20 catalog,
with a separate job or scheduled run so the short smoke workflow remains fast.
