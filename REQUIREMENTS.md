# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

## Result Display
- **Single recommendation** — show the top personality and its coffee pairing only

## Visual Style
- **Warm & Cozy** (Style 4)
- Earth tones, cream/warm backgrounds, serif headings
- Basecamp Coffee branded feel
- Inspired by style-preview-4.html

## Icons
- No icons on answer options — text only

## Images
- One image per result, saved in `public/`
  - `cozy-classic.jpg` — person wrapped in blanket with coffee
  - `sweet-enthusiast.jpg` — caramel latte
  - `night-owl.jpg` — red eye / espresso
  - `practical-pragmatist.jpg` — casual drip coffee

## Quiz Questions

**Q1. It's Saturday morning. What are you doing?**
- Hiking somewhere new before 8am → Night Owl
- Still in bed, no regrets → Cozy Classic
- Farmers market, then reading → Practical Pragmatist
- Brunch with friends, somewhere with good pastries → Sweet Enthusiast

**Q2. Pick a Netflix genre for tonight:**
- Documentary about something intense → Night Owl
- Comfort rewatch I've seen 10 times → Cozy Classic
- Feel-good travel show → Practical Pragmatist
- Guilty pleasure reality TV → Sweet Enthusiast

**Q3. You have a free afternoon. You:**
- Find a quiet corner and disappear into a book → Cozy Classic
- Try something you've never done before → Night Owl
- Run errands, get stuff done → Practical Pragmatist
- Treat yourself — you deserve it → Sweet Enthusiast

**Q4. Your ideal travel style:**
- Off-grid, no itinerary → Night Owl
- Slow travel, one place, really settle in → Cozy Classic
- Efficient trip, hit the highlights → Practical Pragmatist
- All-inclusive, sun, drinks, zero stress → Sweet Enthusiast

**Q5. If you were a color, you'd be:**
- Deep black — intense and focused → Night Owl
- Warm brown — grounded and comfortable → Cozy Classic
- Grey — reliable and no-nonsense → Practical Pragmatist
- Soft pink — sweet and optimistic → Sweet Enthusiast

## Logic
- Each answer maps to one personality
- At the end, tally which personality was selected most
- Show single result: personality name + tagline + coffee recommendation + image
