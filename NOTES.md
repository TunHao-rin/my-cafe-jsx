# NOTES

## Ref or state? (E1)

I store the setTimeout ID of the checkout in placeTimeoutRef (a ref) instead of state.

- The ID is never shown on the screen, so changing it does not need a re-render.
  If it were state, every time I save the ID React would render again for nothing.
- I need the ID later, in the Cancel order handler, to call clearTimeout.
  A ref keeps the same value between renders, and I can read the latest value right away.
- A normal variable would not work, because it is created again on every render
  and the ID would be lost before the user clicks Cancel.
