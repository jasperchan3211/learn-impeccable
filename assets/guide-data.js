window.GUIDE_DATA={
 "commands": [
  {
   "id": "impeccable",
   "title": "Build or improve a page",
   "group": "Start here",
   "problem": "I want a new page or a fresh design.",
   "does": "Describe the page, who it is for, and what people should do.",
   "request": "design a cooling blanket product page for Jaserie. It is for Malaysian shoppers on phones. Help them understand the blanket and choose a size. Use our existing brand.",
   "tip": "Tell it who the page is for, not just a colour you like.",
   "next": "shape"
  },
  {
   "id": "critique",
   "title": "Tell me what is wrong",
   "group": "Start here",
   "problem": "It feels wrong, but I do not know why.",
   "does": "Reviews the design and explains what to fix first.",
   "request": "critique the orders page. Give me the top 3 problems in plain English. Do not edit anything yet.",
   "tip": "A report, not a redesign. You decide which fix to make.",
   "next": "layout"
  },
  {
   "id": "layout",
   "title": "Fix messy spacing",
   "group": "Look and feel",
   "problem": "The screen feels cramped or badly arranged.",
   "does": "Groups related things and fixes spacing and alignment.",
   "request": "layout the orders table. Make each row easy to scan. Keep the colours and all order actions.",
   "tip": "Ask for one table or one section, not the whole app.",
   "next": "typeset"
  },
  {
   "id": "typeset",
   "title": "Make text easier to read",
   "group": "Look and feel",
   "problem": "All the text looks the same, or feels hard to read.",
   "does": "Makes headings, sizes and line lengths easier to read.",
   "request": "typeset the product details. Make the headings clear and the text easy to read on phones. Keep the wording.",
   "tip": "This changes how words look. Use clarify to change what they say.",
   "next": "clarify"
  },
  {
   "id": "clarify",
   "title": "Use clearer words",
   "group": "Everyday fixes",
   "problem": "A label or error message makes no sense.",
   "does": "Rewrites the words so people know what happened and what to do.",
   "request": "clarify the PO form errors. Say which field needs fixing and what to enter. Do not change the design.",
   "tip": "Use this for “Error 422”, not for cramped spacing.",
   "next": "harden"
  },
  {
   "id": "adapt",
   "title": "Make it work on phones",
   "group": "Everyday fixes",
   "problem": "Columns run off the screen on a phone.",
   "does": "Adjusts the layout for the screen or device you name.",
   "request": "adapt the stock page for phones. Keep every stock action. Test at 390px wide and show me a screenshot.",
   "tip": "Ask for a real phone screenshot, not just “done”.",
   "next": "audit"
  },
  {
   "id": "bolder",
   "title": "Give it more character",
   "group": "Look and feel",
   "problem": "It looks bland or like every other AI-made page.",
   "does": "Gives an existing design more presence without losing its identity.",
   "request": "bolder the cooling blanket hero. Make the product the focus. Keep Jaserie colours and the buy button clear.",
   "tip": "Better does not always mean louder. Name what should stand out.",
   "next": "quieter"
  },
  {
   "id": "quieter",
   "title": "Calm a loud page",
   "group": "Look and feel",
   "problem": "Too many colours and decorations compete.",
   "does": "Reduces visual noise while keeping the personality.",
   "request": "quieter the sale banner. Keep the offer and buy button obvious; remove competing decorations.",
   "tip": "Do not calm it so much that the main action disappears.",
   "next": "distill"
  },
  {
   "id": "distill",
   "title": "Remove the clutter",
   "group": "Look and feel",
   "problem": "There is too much to take in.",
   "does": "Removes unnecessary complexity so the main task is easier to find.",
   "request": "distill the checkout page. Remove distractions, but keep every required field and payment method.",
   "tip": "Simplify the experience, not the features people need.",
   "next": "clarify"
  },
  {
   "id": "colorize",
   "title": "Use colour with a purpose",
   "group": "Look and feel",
   "problem": "Everything is grey, or important items do not stand out.",
   "does": "Uses colour to make actions and states easier to understand.",
   "request": "colorize the bills list. Make overdue bills easy to spot using a label as well as colour. Keep the Jaserie palette.",
   "tip": "Do not rely on red alone: some people cannot distinguish it.",
   "next": "audit"
  },
  {
   "id": "polish",
   "title": "Do a final tidy",
   "group": "Before launch",
   "problem": "It is nearly finished but still feels rough.",
   "does": "Fixes small inconsistencies in alignment, spacing and details.",
   "request": "polish the orders page. Keep the current look. Check spacing, button alignment and all visible states.",
   "tip": "Not the tool for changing the whole style.",
   "next": "audit"
  },
  {
   "id": "audit",
   "title": "Check before launch",
   "group": "Before launch",
   "problem": "I need to find problems before the team uses it.",
   "does": "Checks things such as readability, phone layout and loading speed.",
   "request": "audit the finance app. Explain the urgent problems first in plain English. Do not edit anything yet.",
   "tip": "It reports problems. Ask for the fixes separately.",
   "next": "harden"
  },
  {
   "id": "harden",
   "title": "Handle messy real data",
   "group": "Everyday fixes",
   "problem": "It breaks with long names, empty lists or errors.",
   "does": "Makes the screen handle awkward situations safely.",
   "request": "harden the supplier list. Test a very long name, no suppliers and a failed request. Keep the current look.",
   "tip": "Ask what was actually tested. A tidy screenshot is not enough.",
   "next": "audit"
  },
  {
   "id": "onboard",
   "title": "Help a first-time user",
   "group": "Everyday fixes",
   "problem": "A new user sees an empty screen and gets stuck.",
   "does": "Shows people how to get started and what to do next.",
   "request": "onboard the empty PO list. Explain what a PO is and add a clear first action to create one.",
   "tip": "Good first-time help leads to an action, not a long tour.",
   "next": "clarify"
  },
  {
   "id": "optimize",
   "title": "Make it load faster",
   "group": "Before launch",
   "problem": "The page is slow to open or respond.",
   "does": "Finds and fixes avoidable loading and rendering work.",
   "request": "optimize the ads dashboard. Measure it before and after. Keep every report and filter working.",
   "tip": "Ask for measured results. A faster-looking animation is not proof.",
   "next": "audit"
  },
  {
   "id": "animate",
   "title": "Show what just happened",
   "group": "Extra touches",
   "problem": "A click gives no clear feedback.",
   "does": "Uses motion to make a change or result understandable.",
   "request": "animate the add-to-cart button so shoppers can tell the item was added. Respect reduced-motion settings.",
   "tip": "Useful feedback first. Movement for its own sake distracts.",
   "next": "delight"
  },
  {
   "id": "delight",
   "title": "Add a friendly touch",
   "group": "Extra touches",
   "problem": "The important moments feel cold or forgettable.",
   "does": "Adds personality where it supports the experience.",
   "request": "delight the thank-you page with a small Jaserie touch. Keep the order details easy to find.",
   "tip": "Do not make people wait through an effect.",
   "next": "polish"
  },
  {
   "id": "overdrive",
   "title": "Try a showcase effect",
   "group": "Extra touches",
   "problem": "I want a deliberately ambitious visual experience.",
   "does": "Pushes the visual idea beyond an ordinary interface.",
   "request": "overdrive a draft of the launch hero. Keep the headline readable, the buy button usable and phone loading fast.",
   "tip": "Try it on a draft. An order table usually needs restraint instead.",
   "next": "quieter"
  },
  {
   "id": "init",
   "title": "Tell it about your app",
   "group": "Set up and plan",
   "problem": "I am starting to use Impeccable on this project.",
   "does": "Asks about users and goals, then saves PRODUCT.md for later work.",
   "request": "init",
   "tip": "Once per project; update the answers when the product changes.",
   "next": "document"
  },
  {
   "id": "document",
   "title": "Save the current style",
   "group": "Set up and plan",
   "problem": "I like the current look and want future pages to match.",
   "does": "Records the existing colours, fonts and patterns in DESIGN.md.",
   "request": "document",
   "tip": "It records what exists. It is not a request for a new style.",
   "next": "extract"
  },
  {
   "id": "shape",
   "title": "Plan before building",
   "group": "Set up and plan",
   "problem": "I have an idea but have not worked out the screen.",
   "does": "Asks questions and turns the idea into a plan to approve.",
   "request": "shape a returns page for the team. Work out the steps with me before writing code.",
   "tip": "Use this before paying for a lot of wrong building work.",
   "next": "impeccable"
  },
  {
   "id": "extract",
   "title": "Reuse the same parts",
   "group": "Set up and plan",
   "problem": "The same buttons and forms keep being rebuilt differently.",
   "does": "Pulls repeated patterns into reusable parts and shared rules.",
   "request": "extract the repeated buttons and form fields into shared parts. Keep their appearance and behaviour.",
   "tip": "Mostly a job for the AI. Your goal is consistent screens.",
   "next": "document"
  },
  {
   "id": "live",
   "title": "Choose in the browser",
   "group": "Try alternatives",
   "problem": "I want to click a part and try different looks.",
   "does": "Lets you select a part on the page, compare options and accept one.",
   "request": "live",
   "tip": "Needs the app open in a supported browser workflow.",
   "next": "generate"
  },
  {
   "id": "generate",
   "title": "Ask for a few options",
   "group": "Try alternatives",
   "problem": "I know which part to change, but want choices.",
   "does": "Makes alternatives of a named part for you to compare.",
   "request": "generate 3 clearer versions of the product size selector",
   "tip": "Compare one part at a time. Keep the winning version.",
   "next": "polish"
  }
 ],
 "cases": [
  {
   "id": "03-italian-restaurant",
   "title": "Family restaurant",
   "brief": "A restaurant for local diners.",
   "before": "A pale page built around a food photo.",
   "after": "A red-and-yellow restaurant sign, with the menu and phone number built into the layout.",
   "lesson": "Notice how the design can feel specific to the business, not just “nicer”.",
   "source": "https://impeccable.style/gallery/#03-italian-restaurant",
   "withoutSource": "https://impeccable.style/gallery/assets/d5459958cb817eb4-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/95e472135260c675.webp"
  },
  {
   "id": "02-kids-reading",
   "title": "Children’s reading app",
   "brief": "A reading app for children and their parents.",
   "before": "A warm bookshop picture and a large headline.",
   "after": "A dark green page showing book pages and reading tools.",
   "lesson": "Showing the actual product can explain more than a decorative picture.",
   "source": "https://impeccable.style/gallery/#02-kids-reading",
   "withoutSource": "https://impeccable.style/gallery/assets/1cae1b1b38935a23-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/c4ecb101f8b3d722.webp"
  },
  {
   "id": "07-vintage-moto-forum",
   "title": "Motorcycle community",
   "brief": "A community for people restoring old motorcycles.",
   "before": "A bold headline above a workshop photo.",
   "after": "A parts diagram beside a list of discussion topics.",
   "lesson": "The page can reflect what visitors actually do: find parts and join discussions.",
   "source": "https://impeccable.style/gallery/#07-vintage-moto-forum",
   "withoutSource": "https://impeccable.style/gallery/assets/93118c88642a0173-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/00a0dc8dda1edbe3.webp"
  },
  {
   "id": "01-observability",
   "title": "Developer tool",
   "brief": "A tool for finding why software slowed down.",
   "before": "A headline above a dashboard.",
   "after": "A branching diagram beside concrete incident details.",
   "lesson": "A diagram can explain a difficult product better than a long paragraph.",
   "source": "https://impeccable.style/gallery/#01-observability",
   "withoutSource": "https://impeccable.style/gallery/assets/46012f4606a4c1f8-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/db5c49a920cda197.webp"
  },
  {
   "id": "09-luxury-hotel",
   "title": "Coastal hotel",
   "brief": "A small, family-run hotel by the sea.",
   "before": "A full-width coastal photo and large headline.",
   "after": "A yellow editorial layout with an inset coastal photo.",
   "lesson": "These are different directions. Decide which fits your visitors; “with” is not automatically your favourite.",
   "source": "https://impeccable.style/gallery/#09-luxury-hotel",
   "withoutSource": "https://impeccable.style/gallery/assets/2ebfbb7b9aea4568-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/eac7aa5710b8a35e.webp"
  },
  {
   "id": "08-perp-dex",
   "title": "Trading screen",
   "brief": "A trading product for experienced users.",
   "before": "A dark page with yellow emphasis and market data.",
   "after": "Another dark trading page with a different arrangement of data and emphasis.",
   "lesson": "Sometimes the change is subtle. You do not need a dramatic makeover if the existing design fits.",
   "source": "https://impeccable.style/gallery/#08-perp-dex",
   "withoutSource": "https://impeccable.style/gallery/assets/626c4262b9498347-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/b5850eeea1c2e703.webp"
  },
  {
   "id": "21-infra-platform",
   "title": "Software platform",
   "brief": "A platform for engineering teams.",
   "before": "A light marketing page with an embedded dark dashboard.",
   "after": "A dark screen with bright green text and a code example.",
   "lesson": "Strong character can work for a particular audience. Do not copy the colours blindly.",
   "source": "https://impeccable.style/gallery/#21-infra-platform",
   "withoutSource": "https://impeccable.style/gallery/assets/078513e4fa67cc83-thumb.webp",
   "withSource": "https://impeccable.style/gallery/assets/3bf3409d33dab1b1.webp"
  }
 ]
};
