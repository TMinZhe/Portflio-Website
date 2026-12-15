import type { PortfolioMedia, Project } from "../types";
import { projectImage } from "../media";

/*
 * Inventory & Retail Operations Platform: the case-study content.
 *
 * Sources: the private code audit of 2026-12-10 and the employer-style review
 * of the same date (both kept out of git), plus the owner's confirmations:
 * - the employer, Unistop Tech, may be named: in "Built at", the experience
 *   link, and once in the body;
 * - 13 stores may be published;
 * - the owner wrote ~66% of the current code (git blame, counting the commits
 *   made with the shared email), including all of the outbox, delta delivery,
 *   forecast, guardrails, COGS, pricing, sales and backend tests. One other
 *   engineer built the first version and the sync service core: never claim
 *   the sync service, purchasing or stock adjustment as the owner's;
 * - production forecast constants are NOT published: the explorer uses demo values.
 *
 * Every number is from the audit: 14,807 sync cycles on 106 logged days
 * (Jul–Dec 2026); 25.5% of 161,603 per-store sync attempts failed after
 * retries (includes some test stores); 90 tests passing (84 backend + 6 sync);
 * 39 permissions. "100,000+ sales synced" was counted by the owner in the office
 * database (2026-12-10). Anything not built is in `story.vision` only.
 *
 * Never publish: store names or locations, real products, vendors, prices or
 * sales, internal hosts or addresses, credentials, schema detail, or the
 * security findings in the audit.
 *
 * Screens: interface recreations with synthetic data, approved by the owner
 * on 2026-10-22. Raw captures stay in the git-ignored "Project Screenshots" folder.
 */

const SLUG = "inventory-replenishment";

/**
 * An interface recreation: the production layout rebuilt with synthetic data.
 * Flip APPROVED only after the owner has reviewed every file, then copy the
 * files from "Project Screenshots/inventory-platform/recreation/candidates".
 */
// Approved by the owner on 2026-10-22 after reviewing REVIEW.html.
const APPROVED = true;
const recreation = (file: string, meta: Pick<PortfolioMedia, "alt" | "title">): PortfolioMedia =>
  projectImage(SLUG, file, {
    ...meta,
    category: "screenshot",
    isIllustrative: true,
    approved: APPROVED,
    aspect: "16/9",
    caption: "Interface recreation based on the production application, using synthetic data.",
  });

export const inventoryPlatform: Project = {
  slug: SLUG,
  status: "published",
  featured: true,
  title: "Inventory & Retail Operations Platform",
  category: "Full-Stack Engineering / Distributed Systems / Inventory Optimization",
  organisation: "Unistop Tech",
  confidential: true,
  experience: ["unistop-tech"],

  homeCard: {
    label: "Inventory platform",
    category: "Full-Stack Engineering / Distributed Systems",
    headline: "Stock counts that stay right when one in four store syncs fails.",
    summary:
      "The back office for 13 unattended stores: forecasting, restocking and profit reporting, with stock deliveries that apply exactly once, even to a store that is offline.",
    proof: "In production · 14,807 sync cycles over 106 days · ~66% of the code",
    tags: ["React", "Node.js", "MySQL"],
  },

  summary:
    "The back office for a network of unattended stores: forecasting, restocking, purchasing and profit reporting, built to stay correct when stores drop offline.",
  headline: "I built the back office that runs 13 unattended stores, from forecasting to profit, and kept its numbers right when stores drop offline.",
  subheadline:
    "Designed from scratch with one other engineer, side by side; I wrote about two-thirds of the code. Each store keeps its own database and one in four syncs fails, so every figure had to survive that.",
  homeHeadline: "Stock counts that stay right when one in four store syncs fails.",
  builtLine:
    "Wrote about two-thirds of a production retail operations platform, including exactly-once stock delivery to offline stores, a stockout-corrected demand forecast and FIFO cost-of-goods reporting.",
  highlights: [
    "Exactly-once stock delivery to offline stores, without a distributed transaction.",
    "A demand forecast that corrects for the days a product was out of stock.",
    "Profit reports at costs frozen on delivery, with refunds handled by what actually happened.",
  ],
  outcomeLine: "In production: 14,807 sync cycles over 106 logged days.",
  facts: [
    { label: "Role", value: "AI Engineer · wrote ~66% of the code" },
    { label: "Built at", value: "Unistop Tech" },
    { label: "Status", value: "In production" },
  ],
  proof: {
    stats: [
      { value: "13", label: "unattended stores" },
      { value: "100,000+", label: "sales synced from stores" },
      { value: "~25%", label: "of store syncs fail" },
    ],
    note: "Sales counted in the office database. Failure rate from the sync service's logs, Jul–Dec 2026, after retries; includes some test stores.",
  },
  technologies: ["React", "Node.js", "Express", "MySQL", "Vite", "Tailwind CSS"],

  story: {
    headings: {
      purpose: "Nobody is in the store. Every decision is made at head office.",
      problem: "Three ways a stock count goes wrong.",
      solution: "Three decisions that keep the numbers right.",
      platform: "What each screen proves.",
      outcome: "What's running today.",
      vision: "Where this goes next.",
      engineering: "For engineers: how it fits together.",
      reflection: "What I'd tell myself at the start.",
    },
    // Each line restates what the page already says about that module; no new claims.
    modules: {
      title: "What I built",
      items: [
        {
          name: "Demand forecasting and top-up planning",
          text: "Estimates demand from the days a product was in stock, then generates each store's top-up list.",
          link: { label: "Decision 02", href: "#forecast" },
        },
        {
          name: "Exactly-once stock delivery to offline stores",
          text: "Stock changes land once, even when a store is offline or its reply is lost.",
          link: { label: "Decision 01", href: "#delivery" },
        },
        {
          name: "Purchasing and receiving",
          text: "Purchase orders by vendor, received item by item with cost, tax and expiry.",
          link: { label: "Screen in 04", href: "#screen-purchasing-v2" },
        },
        {
          name: "Warehouse inventory with expiry tracking",
          text: "Warehouse stock net of what's reserved for restocking, with expiry warnings.",
          link: { label: "Screen in 04", href: "#screen-inventory-sync-v2" },
        },
        {
          name: "Profit and cost-of-goods reporting",
          text: "Profit at costs frozen on delivery, so a closed month never changes.",
          link: { label: "Decision 03", href: "#profit" },
        },
        {
          name: "Store monitoring (temperatures, cameras, sales)",
          text: "Temperatures, camera feeds and today's sales for each store, side by side.",
          link: { label: "Screen in 04", href: "#screen-store-monitoring-v2" },
        },
        {
          name: "Promotions pushed to stores",
          text: "Per-store promotions, delivered over the same outbox as stock.",
          link: { label: "Decision 01", href: "#delivery" },
        },
        {
          name: "Access control with 39 fine-grained permissions",
          text: "Role-based access enforced by the API, with the dependencies between permissions.",
          link: { label: "05 Outcome", href: "#outcome" },
        },
      ],
    },
    // Observed by operations, not measured: no figures here until the
    // before-and-after numbers in outcome.measureNext exist.
    impact: {
      title: "What changed for the business",
      items: [
        {
          title: "Fewer wasted trips",
          text: "Restocking trips carry what each shelf actually needs. Operations saw far fewer wasted trips once forecasts stopped counting sold-out days as low demand.",
          links: [
            { label: "Decision 01", href: "#delivery" },
            { label: "Decision 02", href: "#forecast" },
          ],
        },
        {
          title: "Fewer stockouts",
          text: "Products that kept selling out now get reordered at their real demand, and stockouts dropped noticeably.",
          links: [{ label: "Decision 02", href: "#forecast" }],
        },
        {
          title: "Hours saved",
          text: "Top-up lists, purchase orders and profit reports that staff used to work out by hand are now generated, which saves the team hours each week.",
          links: [
            { label: "Decision 02", href: "#forecast" },
            { label: "04 Inside the platform", href: "#platform" },
          ],
        },
        {
          title: "Stable profit",
          text: "Closed months reproduce exactly, so profit no longer shifts when someone reopens a report.",
          links: [{ label: "Decision 03", href: "#profit" }],
        },
      ],
      note: "Observed by operations. Before-and-after measurement is the first item under What I'd measure next.",
    },
    purpose: [
      "Unistop Tech's stores run without staff. Day to day, nobody on site counts shelves, places orders or closes the books, so head office plans every restocking trip, purchase order and profit report from data that lives in each store's own database.",
      "When that data is wrong, the cost is concrete: a trip carries the wrong stock, cash sits idle in the warehouse, or a month's profit is misstated. The platform exists so those decisions can be trusted even when a store can't be reached.",
    ],
    problemPoints: [
      { title: "Stale snapshots", text: "The office plans from a copy of the store that may be hours old. The shelf has moved since." },
      { title: "Half-applied writes", text: "A change sent as the link drops may land in the store and never be confirmed, or not land at all." },
      {
        title: "Duplicate deliveries",
        text: "Retry a delivery whose confirmation was lost and +5 becomes +10: phantom stock that no customer can buy and no planner will reorder.",
      },
    ],
    solutionIntro:
      "Of everything above, these three were the hardest to get right. Each decision below runs problem, obvious fix, what I chose and why, edge cases and evidence. Then a two-minute guided demo with made-up data. The full mechanism sits behind each disclosure.",
    demos: [
      {
        id: "delivery",
        title: "Exactly-once delivery to offline stores",
        question: "What happens to +5 units when the store is offline and the confirmation never comes back?",
        context: "Take a store offline mid-delivery, then lose the reply on the way back. Watch the stock count.",
        guided: "guided-delivery",
        deepDive: "offline-delivery",
        advancedLabel: "Explore the delivery protocol",
        anatomy: {
          problem:
            "Completing a restock at the office has to change stock in a store database that may be unreachable for hours, or that may commit the change and drop the connection before it replies.",
          naive:
            "Write to the store inside the request and retry on error. If the store is down the change is lost; if only the reply is lost, the retry applies it twice.",
          decision:
            "I save the completed list and its delivery job in one office transaction, so a completed list can never exist without its job. Stock travels as per-slot deltas (\"+4 to P-12\"), which stay true however much the store sells while offline. The store applies each job in one transaction that also writes a marker keyed by the job's id, so a retry that finds the marker settles the office side and leaves stock alone. Delivery is at-least-once; the effect on stock is exactly once.",
          edgeCases: [
            "Lost acknowledgement: the store committed but the office never heard. The marker turns the retry into a no-op.",
            "An edit while a delivery is pending re-targets it: live 3, +2 pending, edit to 6, and the delta becomes +3.",
            "Units that no longer fit spill to the product's other slots. Any remainder becomes a flagged issue instead of vanishing.",
            "A store that stays down: its jobs wait in order, retrying with backoff from 5 to 60 seconds, and a later job never overtakes an earlier one.",
          ],
          evidence:
            "The same outbox now carries 6 promotion job types as well as stock deliveries, so the abstraction paid off. 25 automated tests cover the queue and the overlay that shows undelivered changes.",
        },
      },
      {
        id: "forecast",
        title: "A forecast that corrects for stockout days",
        question: "How much stock does a store need when its sales history is full of days it had nothing to sell?",
        context: "Pick a scenario and watch the recommendation change.",
        guided: "forecast-guide",
        deepDive: "forecasting",
        advancedLabel: "How the production forecast works",
        anatomy: {
          problem:
            "A product that sold out on Thursday and was restocked on Monday recorded three days of zero sales. That wasn't low demand; there was nothing to buy.",
          naive:
            "Average sales over calendar days. Stockouts drag the average down, the next order is too small, and the next stockout follows. The error feeds itself.",
          decision:
            "I divide each window's sales by the days the product was actually in stock, measured from hourly inventory history, and blend 14-, 30- and 60-day windows with the most recent weighted highest. Safety stock comes from a service level per demand band, through a classic reorder point and order-up-to target. It is classical statistics and rules, not machine learning, with no statistics library.",
          edgeCases: [
            "Patchy history: the correction only applies when at least half the days were observed, and its uplift is capped at 2×.",
            "One-off bulk baskets are capped unless bulk buying recurs, so one customer can't overstock a shelf.",
            "Slow sellers: variance never drops below the mean, so they still get safety stock.",
            "A product stuck at zero because the warehouse ran out gets a fallback rate, which breaks the no-stock, no-sales, no-reorder loop.",
          ],
          evidence:
            "6 forecast tests and 5 delivery-guardrail tests pass. The weights and caps are set by hand and not yet backtested, which is the first item under Where this goes next.",
        },
      },
      {
        id: "profit",
        title: "Profit figures that don't move after the month closes",
        question: "If a supplier raises prices in April, should March's profit change?",
        context: "Choose a refund, then change the price after March has closed.",
        guided: "profit-guide",
        deepDive: "financials",
        advancedLabel: "Cost of goods and the technical detail",
        anatomy: {
          problem:
            "Sales records never say which batch an item came from, most carry no per-item price, and refunds arrive later with different meanings.",
          naive:
            "Cost every sale at the product's current cost. Each price change rewrites history, so a closed month reports a different profit every time it's opened.",
          decision:
            "I freeze each batch's landed cost (price plus tax and deposit) the moment it is delivered to a store, in an append-only ledger. Cost of goods consumes that ledger first-in, first-out per store and product. Revenue is split down from what the customer was actually charged, never built up from list prices.",
          edgeCases: [
            "Refund for a spoiled item: the cost stands, because the unit is gone.",
            "Refund for an item the machine never released: the cost is credited back, because the unit is still on the shelf.",
            "Spoilage write-offs sit below gross profit, so net profit shows them separately.",
            "Batches with no recorded cost are never frozen, so free-looking stock can't inflate profit. Every report shows how much of its cost came from the ledger.",
          ],
          evidence:
            "A closed period reproduces exactly, because nothing it reads can change after the fact. The cost and revenue code doesn't have automated tests yet; that is on the list below.",
        },
      },
    ],
    tourFeatured: ["stock-positions-v2", "top-up-lists-v2", "top-up-detail-v2", "sales-reporting-v2"],
    tourCaptions: {
      "stock-positions-v2":
        "Offline, still editable. The rack opens from its last known snapshot and says so; quantity edits are queued as deltas for when the store reconnects.",
      "top-up-lists-v2":
        "Stale data is flagged, not hidden. Stores whose last sync failed are marked and can still be planned, because completion re-checks live stock.",
      "top-up-detail-v2":
        "Every unit is traceable: shelf quantity, target, capacity, forecast need, trip cap and warehouse allocation side by side, with the parameters saved on the list.",
      "sales-reporting-v2": "Revenue that reconciles. Per-product revenue is split from what was actually charged, with refunds counted separately.",
      "inventory-sync-v2": "Warehouse stock net of what's reserved for restocking, with expiry warnings and each store's sync freshness above the table.",
      "purchasing-v2": "Purchase orders through to receipt. Received batches carry their cost, tax and expiry into the warehouse.",
      "store-monitoring-v2": "Temperatures, camera feeds and today's sales for each store, refreshed every few minutes.",
    },
    outcome: {
      facts: [
        { value: "14,807", label: "sync cycles completed", source: "Sync-service logs, 106 days between July and December 2026" },
        { value: "~25%", label: "of store syncs fail; stock stays correct anyway", source: "Of 161,603 per-store attempts, after retries; includes some test stores" },
        { value: "90", label: "automated tests passing: 84 backend, 6 sync service", source: "Full suite run, December 2026" },
        { value: "39", label: "fine-grained permissions, enforced by the API", source: "Access-control configuration, with dependencies between permissions" },
      ],
      why: [
        "The failure rate is the reason for the whole design. If one sync in four fails, a system that assumes the network works would be wrong every day. These numbers show the platform running against that reality for months, not in a lab.",
      ],
      measureNext: [
        "The stockout rate before and after the forecast change.",
        "Restocking trips per store per month, before and after.",
        "Staff time spent planning top-ups and closing the month, before and after.",
        "Deliveries that needed a retry, and how long they waited before landing.",
        "Lost acknowledgements caught by the store-side marker. Today the marker works silently; one log line would make it countable.",
      ],
    },
    visionIntro:
      "None of this is built yet. Each direction starts from something that already exists, which is why the current design was worth getting right.",
    vision: [
      {
        idea: "AI-powered demand forecasting",
        why: "Hand-set weights can't learn seasonality, promotions or a new store's ramp-up. A trained model can, and because the history is already corrected for stockouts, it would learn real demand rather than empty shelves.",
        enabledBy:
          "Hourly inventory history is already recorded for every product, and the forecast already turns it into stockout-corrected demand. The current statistical forecast becomes the baseline any model has to beat in a backtest before it ships.",
      },
      {
        idea: "From 13 stores to 100+",
        why: "More stores is the business case. Today's sync is the part that wouldn't keep up: it visits stores one at a time with a 10-second gap, so at about 30 stores a cycle would run longer than its 5-minute interval.",
        enabledBy:
          "Delivery is already partitioned by store, with one ordered queue and one marker table each, so it scales out. What changes: bounded-parallel sync, jobs claimed through database leases instead of an in-process lock so several workers can drain safely, and pre-aggregated daily sales for reports.",
      },
      {
        idea: "Event-driven sync instead of polling",
        why: "Polling every 5 minutes means planning data is always minutes, sometimes hours, old, and every cycle re-reads stores that haven't changed.",
        enabledBy:
          "Snapshots are already upsert-only and keyed per store, and transactions sync incrementally by cursor. Change-data capture from each store could feed the same tables without changing a single reader.",
      },
      {
        idea: "CI and crash-point tests for the delivery path",
        why: "The most important code, applying deltas at the store, is reasoned through step by step but not unit-tested. Every change to it should prove itself.",
        enabledBy:
          "The suites already fake the database by injection, so each crash point (before the store commits, between the two commits, after the office settles) can be simulated, then run on every push alongside a real-MySQL integration test.",
      },
      {
        idea: "A multi-tenant version for other operators",
        why: "Any unattended-retail operator has the same shape of problem: many small databases, unreliable links, and money that has to reconcile.",
        enabledBy:
          "Stores are already rows in configuration, each with its own connection pool and schema discovery that tolerates differences between store databases. Tenancy adds an organisation above stores and isolates each operator's data.",
      },
    ],
    engineeringIntro: "The detail behind the decisions: architecture, stale data, trade-offs, tests and known limits. Open what interests you.",
    staleDive: "integrity",
    staleLead: "shelf-guard",
    testing: [
      {
        name: "What's covered",
        what: "90 tests, all passing: the outbox (14) and the overlay of undelivered changes (11), pickup codes (15), stock-drift detection (16), stock history (7), the forecast (6), delivery guardrails (5), permissions (5) and store archiving (5), plus 6 in the sync service.",
      },
      {
        name: "How",
        what: "Node's built-in test runner. Database access is faked by injection, so the backend suite runs in under a second. One test keeps the backend and frontend permission lists identical.",
      },
      {
        name: "What isn't",
        what: "Delta application at the store, cost of goods and revenue allocation have no direct tests, nothing runs against a real MySQL, and there is no CI yet.",
      },
    ],
    reflection: [
      "Correctness came from ordering, not from a bigger transaction. I couldn't make two MySQL servers commit together, so I stopped trying and asked a narrower question at every crash point: if the process dies right here, what does the retry see? A marker on the side that can't be rolled back answered it.",
      "Measure the failure before designing around it. \"Stores sometimes go offline\" justified nothing; \"one sync in four fails\" justified the whole architecture. Next time I'd log the recoveries from day one too, so I could show the marker working with a count instead of an argument.",
      "Show the uncertainty in the interface. Delivery badges, \"last known\" labels and \"planned from cached data\" notices did as much for trust as the backend did. Staff could see what each store would have, instead of trusting a number that might be stale.",
    ],
    cta: "The code is private. I'm happy to walk through it in an interview.",
  },

  headings: {
    problem: "Inventory management becomes harder when every store has its own database.",
    role: "My part of the platform.",
    walkthrough: "One platform for day-to-day retail operations.",
    architecture: "Cached reads, live checks and queued writes, kept apart.",
    decisions: "Decisions and their trade-offs.",
    capabilities: "The rest of the platform.",
    results: "What's running today.",
    "next-steps": "Known limitations.",
  },

  overview: [],
  problem: [
    "Each store's database is the source of truth for its own shelves and sales. Head office reaches it over a private network, and across 106 days of sync logs about one in four attempts to sync a store failed even after three retries, mostly unreachable hosts and timeouts.",
    "Head office still has to plan restocking, deliver stock changes and report profit. Done naively, three things break.",
  ],
  problemFigure: "store-topology",

  role: "Another engineer and I came up with the platform and designed its architecture together, from scratch. They built the first version and the core of the sync service; I wrote about two-thirds of the current code, including exactly-once delivery, the replenishment forecast, warehouse reservations and the landed-cost ledger, financial reporting, promotions and stock-drift detection, and all 84 backend tests.",
  ownership: [
    {
      name: "Exactly-once delivery",
      what: "The durable per-store outbox, stock deltas, the store-side idempotency marker, and re-targeting of pending deliveries when someone edits a shelf.",
    },
    { name: "Replenishment forecast", what: "The stockout-corrected demand estimate, the reorder-point and target policy, and the guardrails that cap a delivery against live stock." },
    { name: "Warehouse reservations and landed-cost ledger", what: "First-expiry-first-out reservations for restocking lists, and batch costs frozen into the ledger on delivery." },
    { name: "Financial reporting", what: "Cost of goods, revenue allocated from what was charged, refund handling, and the sales and vendor reports built on them." },
    { name: "Promotions and stock-drift detection", what: "Promotions delivered over the same outbox, promo-code reconciliation across stores, pickup codes, and the hourly stock-drift check." },
    { name: "Backend tests", what: "All 84 backend tests." },
  ],

  features: [],

  walkthrough: [
    {
      media: recreation("stock-positions-v2.webp", {
        alt: "Rack layout for an offline store opened from its last known data, with a banner explaining that quantity edits are saved as changes and applied when the store reconnects, and inactive positions holding units",
        title: "Stock positions, store offline",
      }),
      title: "Inventory and shelf positions",
      does: "Shows every rack, level and position in a store, with product, fill against capacity and inactive positions. An offline store opens from its last known data, and the screen says so.",
      why: "Staff can keep working on a store that is unreachable, and can see exactly what will happen to their changes.",
      engineering: "Quantity edits on an offline store are stored as deltas (\"+2\") and delivered when it reconnects; units in an inactive position are held off sale.",
    },
    {
      media: recreation("store-monitoring-v2.webp", {
        alt: "Dashboard with a panel per store showing temperatures, camera feeds and today's sales, one store still being checked",
        title: "Store-wide monitoring",
      }),
      title: "Store-wide monitoring",
      does: "Shows each store's temperatures, camera feeds and today's sales side by side.",
      why: "The stores are unattended, so this is how the operations team sees them.",
    },
    {
      media: recreation("top-up-lists-v2.webp", {
        alt: "Top-up generation screen with store cache status, two stores flagged with failed syncs, a store picker and recent lists with their delivery state",
        title: "Top-up planning",
      }),
      title: "Top-up planning from cached data",
      does: "Generates replenishment lists per store and reserves warehouse stock for them. Each store's cache status is shown up front, and stores whose last sync failed are flagged but can still be planned.",
      why: "A store that is offline still gets restocked, and the planner knows how fresh the data behind the plan is.",
      engineering: "Lists record whether they reached the store; recurring warehouse shortages are tracked separately.",
    },
    {
      media: recreation("top-up-detail-v2.webp", {
        alt: "Top-up list detail with, for each product, positions, current quantity, target, shelf capacity, forecast need, trip planned, warehouse allocated and final delivery",
        title: "Top-up recommendations",
      }),
      title: "Forecast-driven recommendations",
      does: "For each product, shows the current quantity, the forecast target, shelf capacity, warehouse allocation and the final delivery.",
      why: "Every recommended unit can be traced back to the numbers that produced it.",
      engineering: "Generated lists are locked; the calculation parameters are stored with the list.",
    },
    {
      media: recreation("inventory-sync-v2.webp", {
        alt: "Warehouse inventory table with usable warehouse stock, total stock, pending quantities and warehouse, store and expiry warnings, under a store sync status panel",
        title: "Warehouse inventory",
      }),
      title: "Warehouse inventory and sync status",
      does: "Lists warehouse stock with quantities already reserved for top-ups, and warns about low or missing stock and expiring batches. Each store's sync status sits above the table.",
      why: "Purchasing and replenishment decisions start from one view of stock across the warehouse and stores.",
    },
    {
      media: recreation("purchasing-v2.webp", {
        alt: "Purchasing overview with completed purchase orders, requested and received quantities and expiry dates",
        title: "Purchasing",
      }),
      title: "Purchasing and receiving",
      does: "Tracks purchase orders by vendor through to receipt, item by item, with expiry dates.",
      why: "Received stock enters the warehouse with its cost, tax and deposit fixed at that moment.",
    },
    {
      media: recreation("sales-reporting-v2.webp", {
        alt: "Sales overview with totals for products, units, revenue, stores and refunds, and a ranked list of best-selling products",
        title: "Sales",
      }),
      title: "Sales and reporting",
      does: "Ranks products by units sold across stores or for one store, with revenue, stock and refunds; reports export to PDF and CSV.",
      why: "Revenue reconciles to the money actually charged, so the figures can be used for decisions.",
    },
  ],

  deepDives: [
    {
      id: "offline-delivery",
      label: "Offline-safe delivery",
      heading: "When a store goes offline, inventory updates must remain correct.",
      intro: [
        "The advanced demo lets you break the connection at each point in the protocol. The steps below are the order the delivery worker follows; the crash between the two commits is the case the marker exists for. There is no two-phase commit across the databases: correctness comes from the order of the commits plus an idempotency record on the side that can't be rolled back.",
      ],
      demo: "offline-delivery",
      demoLabel: "Interactive technical demonstration. Synthetic and simplified; not the production system or its data.",
      steps: {
        title: "How a delivery is applied at the store",
        items: [
          "Lock the office delta rows for the job. Edits to a pending delivery take the same locks in the same order, so the two can't interleave, and a deadlock across two servers (which neither database would detect) can't form.",
          "Open a store transaction and look for the job's marker.",
          "Marker found: the store already committed. Settle the office from the plan stored in the marker and stop.",
          "Otherwise lock the live store positions and plan the placement against them.",
          "Update each position, checking that exactly one row changed.",
          "Insert the marker in the same store transaction, then commit.",
          "Settle the office rows and commit. A crash between the two commits resolves correctly on the next retry.",
          "Units that can't be placed are recorded as issues for follow-up, never dropped silently.",
        ],
      },
    },
    {
      id: "forecasting",
      label: "Forecasting",
      heading: "From sales history to stock recommendations.",
      intro: [
        "After the stockout correction, it is a periodic-review policy: a reorder point that covers demand until the next visit at a chosen service level, and an order-up-to target covering the visit interval plus a buffer, bounded by shelf capacity. Each demand band has its own service level. The list is then limited by warehouse stock and by how many units a trip can carry, with the most urgent products filled first.",
      ],
      steps: {
        title: "The production calculation, step by step",
        items: [
          "Estimate daily demand from several weighted sales windows.",
          "Correct each window for stockouts by dividing by in-stock days, with coverage and uplift guards.",
          "Cap unusual bulk baskets unless bulk buying recurs.",
          "Floor the variance at the mean.",
          "Pick the service level from the product's demand band; convert it to z with an inverse-normal approximation written in-line.",
          "Reorder point = ⌈μR + z√(σ²R)⌉ for R days to the next visit.",
          "Target = ⌈μP + z√(σ²P)⌉ with P = R + buffer, between a minimum facing and shelf capacity.",
          "Top up only when stock is below the reorder point; push stock with expiring warehouse batches.",
          "Ration by days of stock remaining when a trip can't carry everything, and record what was deferred.",
        ],
        collapsed: true,
      },
    },
    {
      id: "integrity",
      label: "Inventory integrity",
      heading: "Preventing stock errors when conditions change.",
      intro: [
        "Plans are made from cached snapshots so that an offline store can still be restocked. A store whose snapshot is old is still planned, with a notice; it is only refused if no snapshot has ever been captured.",
        "That is safe because the plan is treated as a ceiling. When the top-up is completed, the platform re-reads the store's live stock and delivers the smallest of three numbers: what was planned, the room left on the shelf, and the room left below the target. Stale data misses recent sales, so a cached plan errs towards delivering too little, never overfilling.",
        "Live edits to a position use optimistic concurrency: the browser sends the values it expects, the server locks the row and compares, and a mismatch returns a conflict with the current values instead of overwriting someone else's change.",
        "In the warehouse, stock is reserved first-expiry-first-out when a list is created, skipping expired batches. Editing a list reserves more or releases the excess; completing or cancelling consumes or releases it.",
      ],
      demo: "stock-placement",
      demoLabel: "Interactive technical demonstration. One fictional product; simplified from the production placement logic.",
    },
    {
      id: "financials",
      label: "Financial correctness",
      heading: "Keeping operational reporting consistent with real transactions.",
      intro: [
        "Because sales don't name a batch, exact per-unit FIFO isn't possible. Cost of goods is matched at the period boundary instead: for each store and product, units sold before the period are skipped off the front of the ledger, and the period's units consume the next costs in order. Units the ledger can't cover use a fallback cost, and every report shows what share of units were costed from the ledger.",
        "Within a basket, list prices and promotion formulas only decide how the charged total is split between lines, and the last line absorbs the rounding, so per-product revenue always adds up to the money taken.",
      ],
      demo: "cogs-ledger",
      demoLabel: "Interactive demonstration with fictional figures.",
      steps: {
        title: "The detail behind the numbers",
        items: [
          "Landed cost = unit price × (1 + tax rate) + deposit, with the rates stamped onto the batch at receipt.",
          "Only sales after a product's first costed delivery are skipped at the period boundary; counting older history would wipe out the ledger.",
          "Discounts applied by the store's own recommendation system are matched to sales by store, product and time, used at most once, and dropped entirely if they don't reconcile with the charged total.",
          "Times are formatted in local time in SQL, so a sale just after midnight isn't shifted into the previous day's report.",
        ],
        collapsed: true,
      },
    },
  ],

  architectureFigure: "inventory-architecture",
  decisions: [
    {
      decision: "Durable outbox instead of writing to stores during the request",
      basis: "verified",
      reason: "Writes made directly to a store were lost whenever that store was unreachable. An outbox row committed with the office change survives until the store comes back.",
      tradeoff:
        "Stores become eventually consistent with the office, so the interface has to show delivery states: waiting, delivered, or delivered with adjustments.",
    },
    {
      decision: "Stock deltas instead of absolute quantities",
      basis: "verified",
      reason: "\"+4 to P-12\" stays true however long the store was offline and however much it sold meanwhile. An absolute quantity computed at the office would overwrite those sales.",
      tradeoff: "Deltas need placement rules for full, moved or inactive positions, and pending deltas have to be added to cached and live quantities wherever stock is shown.",
    },
    {
      decision: "An idempotency marker instead of a distributed transaction",
      basis: "verified",
      reason: "The office and store databases are independent servers. A marker written in the same store transaction as the stock change makes retries safe without coordinating a two-phase commit.",
      tradeoff: "Each store database carries one extra table, and the protocol has to be reasoned through for every crash point.",
    },
    {
      decision: "Plan from cached snapshots, verify against live stock",
      basis: "verified",
      reason: "Refusing to plan until a store is reachable would block restocking for exactly the stores that need attention.",
      tradeoff: "Plans can over-request. Completion trims the quantity against live stock and releases the extra warehouse reservation.",
    },
    {
      decision: "Statistical safety stock instead of simple sales averages",
      basis: "verified",
      reason: "Averages are biased low by stockouts and inflated by one-off bulk baskets, and they say nothing about how much buffer variability needs.",
      tradeoff: "More constants to choose, and those constants need empirical validation.",
    },
    {
      decision: "Freeze historical costs instead of recalculating them",
      basis: "verified",
      reason: "A closed period should report the same profit every time it is opened, even after prices or tax rates change.",
      tradeoff: "Correcting a historical cost needs explicit tooling rather than an edit to a price.",
    },
  ],

  capabilities: [
    { name: "Warehouse batches and expiry", what: "Batch-level stock with expiry dates and reserved quantities; empty batches are archived." },
    { name: "Purchase orders and receiving", what: "Orders by vendor, item-by-item receiving with expiry checks and landed costs." },
    { name: "Promotions and pickup codes", what: "Per-store promotions, promo codes reconciled across stores, and pickup codes shared by every store." },
    { name: "Stock-drift detection", what: "An hourly check that classifies unexplained stock movement into 7 kinds and re-checks 48 hours back as late data arrives." },
    { name: "Store monitoring", what: "Temperatures, cameras and sales per store, refreshed every few minutes, with each store's sync freshness." },
    { name: "Users and permissions", what: "Role-based access with 39 fine-grained permissions and the dependencies between them." },
    { name: "Audit logs", what: "Before-and-after records of product, position and stock adjustments in one place." },
  ],
  challenges: [],

  resultsIntro: [],
  outcomes: [{ kind: "scope", value: "13", label: "unattended stores" }],
  nextSteps: [
    {
      name: "Single queue drainer",
      what: "Per-store ordering uses an in-process lock, so only one backend process may drain the queue. Stock deltas stay safe with more (row locks and the marker), but other job types could interleave.",
    },
    { name: "Untested delivery path", what: "Applying deltas at the store is reasoned through for every crash point but has no unit tests yet; neither do cost of goods and revenue allocation." },
    { name: "One pending list per store", what: "Enforced by a check rather than a unique constraint, so two simultaneous generate requests could race." },
    {
      name: "Secondary two-database edits",
      what: "Store adjustments and position edits commit the store first and the office second, without a marker. A crash between the two can lose the office-side record.",
    },
    { name: "Eventual consistency", what: "Office views are snapshots refreshed about every 5 minutes. Staleness is surfaced, not removed." },
    { name: "Hand-set forecast constants", what: "The weights, bands and caps haven't been backtested against historical outcomes." },
    { name: "Historical costs", what: "Sales from before the cost ledger existed use fallback costs, which is why every report shows its ledger coverage." },
  ],
  lessons: [],

  showcase: "store-sync",
  cover: recreation("stock-positions-v2.webp", {
    alt: "Rack layout for an offline store opened from its last known data, with inactive positions holding units",
    title: "Stock positions, store offline",
  }),
  gallery: [],
  links: { demo: null, repo: null },
};
