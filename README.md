# Pathfinder

See your chance of clearing each room as the fog lifts in [Milky Way Idle](https://www.milkywayidle.com/). Pathfinder puts the odds on the Labyrinth map and suggests a route to the exit. You choose the rooms and use the supplies.

## Install

1. Enable [Tampermonkey](https://www.tampermonkey.net/) and [Toolasha](https://greasyfork.org/en/scripts/562662-toolasha).
2. **[Install Pathfinder](https://raw.githubusercontent.com/jackbuch/pathfinder/main/Pathfinder.user.js)**. Tampermonkey lists it as **MWI • Labyrinth exit guide** so it can replace older copies. Keep one copy enabled.
3. Reload the game and open **Labyrinth**. Look for **Pathfinder** below the map size controls during a run, or open **Automation** to plan before starting. The guide starts collapsed and labels revealed rooms automatically.

If you installed a local copy through v1.2.0, use the link above once to switch to GitHub updates. With automatic updates enabled, Tampermonkey checks this repository for new versions.

## Use Pathfinder

Click **Pathfinder** to open the panel. Click again or press **Esc** while using it to collapse it. Room labels keep updating either way.

- Each percentage estimates the chance of success on **one attempt**. Green starts at 70%, amber at 30%, and red means below 30%. An ellipsis means the estimate is pending. A dash means it’s unavailable.
- **Route** shows a preview with the next room in gold and the projected path to the exit in lavender. Select a challenge for its loadout and odds, or a treasure room (◇) or exit for its rewards.
- Under **Route → Map outlines**, **Beacon / Shroud** links the suggested room to the matching supply and its **Use** button. If both colors appear on the map, the cyan beacon comes first. Gold marks the fallback shroud room. When the shroud is the next action, its supply lights up gold. **Path** adds a lavender outline to the projected route. These settings work with the panel collapsed and reset on reload.
- **Treasure + exit** is the default. It suggests an already reachable side chest when the torch budget covers one extra entry after allowing for the exit path and estimated retries on known challenges. **Exit first** skips side trips. Both modes favor treasure along efficient routes.
- **When stuck**, check Route before spending a shroud. With enough torches, Pathfinder favors easy rooms that reveal new tiles on the way to the exit. It suggests scouting only before a shroud, when there are alternative approaches to check. Wait for new odds after a reveal.
- **Simulation** lets you change combat trials and toggle map labels. With **Toolasha sim** selected, returning to the map reuses matching odds. New rooms and changes to loadouts, levels or buffs refresh the affected estimates. **Recalculate** forces a fresh check of every visible room.
- **Skips** has a **Calculate skips** button for suggested thresholds. On the game’s **Automation** tab, Pathfinder stays beside the settings as you scroll. Scroll within Pathfinder to see more results. On narrow screens, click Pathfinder again to close the drawer and reach the controls underneath. Pathfinder leaves your game settings alone.

## Review one run

Open **Log → Start log** from Automation before entering or from the map partway through a run. A red dot on Pathfinder indicates recording. **Export JSON** downloads the current observations, even during a run. Use **Stop log** to finish manually. Export before closing the game tab or starting a new log. **Clear** removes the saved log.

Recording is optional and off by default. Pathfinder saves one log in the game tab’s session storage so it survives a same-tab reload. Other scripts on the game origin can access that storage. A local character identifier helps separate runs and is excluded from the download. If storage is unavailable, export before reloading. The log stops at 2,500 updates or 100 floors.

With Toolasha connected, the log listens for Labyrinth updates even while the grid is closed. In map-only mode, keep the map open. Offline play, disconnections and switching to a different tab or device can leave gaps. The file includes observed room entries, clears, supplies, Lab upgrade levels, skip settings and any recorded skip calculation. Map odds and advice are available only when Pathfinder saw the map. A suggested beacon or shroud is not evidence that you used it. A shroud count drop and one matching clear in an update are marked as a possible shroud.

Each floor includes its first observed supplies, the supply snapshot when the exit was first seen cleared, and the last active counts. This separates the cost of reaching the exit from optional clearing afterwards. The log retains observed room levels after clears and records when it first sees a Labyrinth boost level change. The recorded time can lag a purchase.

Route entries include the remaining treasure count when available, avoided rooms, projected unknown rooms and known shrouds. Beacon advice includes the predicted footprint and fallback. The separate `beaconUses` list starts from decreases in beacon stock. When a single use can be matched to a visible reveal, it includes newly observed tiles and, if the footprint has one unique match, an inferred center. Missing map updates or overlapping actions can leave these fields blank.

No automatic upload. The export omits character names and IDs, chat, inventory and loadout names. Share the JSON yourself if you want a review. Keep a separate gear export for upgrade comparisons.

## Plan upgrades

Open **Planner** and set **Success per try** to your minimum chance on one attempt, such as 30% or 40%. Pathfinder searches from level 20 and expands the search until the estimated odds fall below your target. Combat results vary with sampling. Increase trials under **Simulation** to check close calls.

For **Gear & books**, choose an objective.

| Objective | How Pathfinder compares upgrades |
| --- | --- |
| **Optimal** (default) | Favors the highest average total of Labyrinth Tokens earned from all exits in a run. Deeper exits carry more weight. |
| **Target floor** | Favors the highest chance of clearing the chosen exit from Floor 1. You can enter a floor above 15. Average tokens over the full run break ties. |
| **Spread** | Rewards level gains across many room types, with diminishing weight for each extra level on the same room. |
| **Focus** | Maximizes total level gains for one room, a gear group, combat or skilling. The run forecast uses your current loadouts for all other rooms. |

- **Gear & books** starts from each room’s Automation assignment or equipped gear. **Now** and **Plan** show the estimated room level and deepest modeled floor containing it. For example, 200 (F10) can appear at the end of the Floor 9 range or the start of Floor 10. Select a row to see one recommended loadout, its ability order and the odds. Changed pieces appear in green.
- Leave **Budget** blank for an unrestricted search, including items with missing prices. Enter a limit in millions for a shared shopping list. A budget of 10000 makes the full 10 billion available. Zero limits the search to what you own. The planner shares matching purchases across rooms and can leave coins unspent. It never buys anything or changes a loadout.
- Open **Run settings** to change attempts per room and the number and tier of torches, shrouds and beacons. Blank fields use the Route attempt limit and full capacity for the selected supplies. **Auto** uses your game settings. Enter zero to exclude shrouds or beacons.
- **Lab boosts** ranks the next level of each relevant combat or skilling boost by average success gained per 100 tokens. Pathfinder compares your current boosts with one change at a time, one room level above each cutoff where possible. Expand a boost for per-room odds. An asterisk marks a change within estimated sampling noise. A level with zero gain may still help at a different room level or after another upgrade. XP and supply upgrades are outside this comparison.

**Inputs and assumptions** shows a snapshot of the data Toolasha supplied. This includes equipment, inventory, house rooms, combat shrines, achievements, talismans, crates and Labyrinth upgrades. For saved skilling sets on Toolasha 3.42.6, Pathfinder adds applicable slotted talisman stats for the set's belt. The built-in combat fallback can omit talismans. Rerun after changing gear, prices or settings.

### How Planner spends the budget

Pathfinder compares **one shared inventory** across the selected rooms. A change to the inventory can improve several rooms at once. The shopping list charges for each piece once and excludes unused purchases. Only one enhancement of an item can be purchased, either regular or refined (★). For example, it can compare an Anchorbound Plate Body +8 against its refined +7 version. It will not ask you to buy both. You can still use gear you already own.

New equipment purchases start at **item level 85**. Owned items of any tier can stay in a loadout. The search includes Guzzling Pouch and Philosopher’s Necklace, Ring and Earrings, tested individually and in combinations where their stats apply. Book purchases have no item-tier restriction.

Planner tries ability combinations and order at learned levels. New or low-level abilities also get a second comparison on representative bars with affordable training. Planner weighs smaller and larger level increases on promising bars against equipment upgrades. Book quantities are shared across loadouts using the highest required level. The shopping list shows the target ability level beside each book purchase.

Pathfinder can try Salamander’s or Dryad’s ranged gear on Siren even when Siren starts in a nature loadout. It also tests up to 16 Anchorbound and Maelstrom body and leg pairings, including mixed and refined versions. Availability, skill requirements and budget limit the comparisons.

The progress bar and time remaining are estimates. A run uses up to four Toolasha workers and reuses identical results within that run. Short tests narrow the field. Selected combat upgrades get the full level search with your configured combat trial count, then a separate comparison of at least 300 attempts per side. The final forecast uses fresh maps. **Stop** cancels the active run.

Expand **Gear tests by room** to see which refined purchases reached simulation, how many armor pairings were checked and how shared gear performed in screening. **Inputs and assumptions** includes total test counts. Short screens narrow the field before longer checks. This is a limited search, so a remaining balance does not prove every affordable upgrade was ruled out.

Combat comparisons test ability choices and order on current and shortlisted gear. For example, ranged tests try Invincible with Provoke early or late. Pathfinder also compares selected **Invincible** triggers against default timing with the same gear and ability bar. These include missing HP, enemy buffs and, for Mimic, **My Toughness active AND Target enemy’s Frenzy active**. Available abilities, prices and budget can limit which tests run.

Expand **Invincible trigger tests** to see the bar and screening odds for each tested condition at its highest screened level. Pathfinder rechecks a proposed trigger against the default at the recommended level and checks the overall gain against your current loadout. Only changes that pass both checks appear in the recommendation. The search samples ability bars and triggers and can miss useful combinations.

Prices use Toolasha's cached asks for finished items at the listed enhancement. Missing asks are excluded from a budget unless you enable reference values (≈). Check actual prices and quantities before buying. No credit is given for resale. Book estimates round up from the current ability level and ignore partial XP.

### Reading the forecast

For Optimal and Target floor, Pathfinder compares shortlisted plans on the same simulated maps. For all four objectives, **Exit odds and supplies** then compares your current and proposed loadouts on 1,024 fresh runs from Floor 1. Runs continue until they cannot clear the next exit, even past the selected target. The table extends through the first exit neither setup cleared and includes the selected target if it lies farther ahead.

Each row shows the chance of clearing that exit from the start and average shrouds left on arrival among runs that reached the floor. A room labeled **320 (F16)** can appear on Floors 15 and 16. The label tells you where that room can occur. Use the exit table to see whether upgrades save enough retries and shrouds to clear the entire floor more often. A larger budget can improve those odds without changing the deepest exit seen. Small differences can be sampling noise.

The model samples all 20 room types evenly, interpolates odds between tested levels and treats rooms below your minimum as requiring a detour or shroud. It reveals neighbors as it moves, saves beacons for harder floors and can reroute after exhausting retries. Attempts, treasure rooms and exits use torches subject to preservation. A shroud can fail depending on tier and room level. The model assumes shrouds use no entry torch. Only exit tokens count toward the reward estimate. Treasure loot, other drops and run time are excluded. Actual maps, purchases and play choices can change the result.

## How the estimates work

Pathfinder keeps only the latest floor’s visible room estimates in memory. Identical room types at the same level share one result. Switching tabs keeps those results for up to 15 minutes away from the map. Changing floors or reloading the page discards the estimate cache. The optional run log is stored separately.

Pathfinder starts from all connected cleared rooms. It compares routes by shrouds needed and estimated entry cost. Known challenges use their per-try odds, and hidden rooms carry a floor-based estimate. Ties favor short paths through treasure, fewer unknown steps and more distinct tiles revealed before leaving. An L just inside the edges often reveals more than following the outer wall. The guide recalculates when rooms change.

### Choosing a beacon or shroud

You can shroud a visible room ahead of your connected path. Pathfinder counts it as cleared and shows the remaining gaps to the exit. It only recommends a next room reachable from the start. Previously cleared rooms cost no additional torches or shrouds and are omitted from the remaining step count. Your minimum odds still apply to the gaps.

Route prefers paths with the fewest known shrouds. If a fully revealed route fits the torch budget at that minimum, Pathfinder can take it without scouting. Otherwise it compares affordable approaches by the first room’s success chance times the number of new neighbors, divided by the estimated entry cost of the path. This favors easy reveals while accounting for detours. Both clearing modes use the visible map, independently of the game’s automation settings.

When a shroud is next, Pathfinder compares alternatives. It estimates the fraction of your torches and shrouds each route would use, including retries, torch preservation and shroud failures. For example, at 40% per attempt with three tries, a challenge takes an average of 1.96 attempts before success or the limit. The 21.6% chance of failing all three adds the estimated cost of a shroud. Basic and Advanced shrouds lose two percentage points of success per level above 50 and 100 respectively. Expert has no level cap.

The [Labyrinth guide](https://milkywayidle.wiki.gg/wiki/Labyrinth) lists maximum reveals of 5, 9 and 13. Pathfinder models Basic as a cross, Advanced as a 3×3 square and Expert as a diamond extending two tiles from the center. The preview counts only hidden rooms inside the grid.

Pathfinder checks each hidden beacon center against the candidate routes with the fewest known shrouds. It favors placements that reveal a complete route or leave the fewest unknown rooms. Ties favor shorter approaches, more covered paths, and more distinct starting choices. A placement can verify the current route even when the best first move stays the same. Pathfinder saves the beacon when only one shroud target is viable.

The panel reports how many projected paths the beacon can reveal in full at the indicated length, or how many rooms would still be hidden on the best approach. Paths can overlap. Coverage says what you will see, and newly revealed challenges may require additional shrouds. The shroud percentage is the chance that one shroud works. The Planner uses the same beacon shapes with a simpler scouting rule for full runs.

Treasure and the exit each need one entry. The budget conservatively reserves a torch even for a shrouded step. If the route needs torch preservation, the displayed chance covers the listed entries assuming independent saves and no retries. It is separate from the chance of clearing the challenges. Shroud estimates use the room level and supply tier. Hidden rooms, failed attempts and failed shrouds can change the plan.

Pathfinder uses the simulator behind Toolasha’s **Lab Sim** button. You can leave Lab Sim closed. Toolasha manages Metzli’s combat kernel and its built-in fallback. Select a combat room to see which engine ran. Skilling rooms use Toolasha’s formulas. The optional plan modes use fixed example builds.

Calculations run locally. Pathfinder sends no character data to GitHub and includes no copy of the kernel. Changes to Toolasha’s internal interface or the game can affect estimates.
