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
- **Route** marks the next room in gold and the projected path to the exit in lavender. Select a challenge for its loadout and odds, or a treasure room (◇) or exit for its rewards.
- **Treasure + exit** is the default. It suggests an already reachable side chest when the torch budget covers one extra entry after allowing for the exit path and estimated retries on known challenges. **Exit first** skips side trips. Both modes favor treasure along efficient routes.
- **Simulation** lets you change combat trials, toggle map labels and recalculate after changing gear. Keep **Toolasha sim** selected for automatic estimates.
- **Skips** has a **Calculate skips** button for suggested thresholds. On the game’s **Automation** tab, Pathfinder stays beside the settings as you scroll. Scroll within Pathfinder to see more results. On narrow screens, click Pathfinder again to close the drawer and reach the controls underneath. Pathfinder leaves your game settings alone.

## Plan upgrades

Open **Planner**. Set **Success per try** to your target, such as 30% or 40%. Choose all 20 rooms, combat, skilling or a single room. A room's level is the highest level found at your target in a search from 20 to 320. Combat results vary with sampling. Increase trials under **Simulation** to check close calls.

- **Gear & books** starts from each room’s Automation assignment or equipped gear. **Now** and **Plan** show the estimated room level and deepest modeled floor containing it. For example, 200 (F10) can appear at the end of the Floor 9 range or the start of Floor 10. Select a row to see one recommended loadout, its ability order and the odds. Changed pieces appear in green.
- Leave **Budget** blank to compare each room independently, including items with missing prices. Enter a limit in millions for a shared shopping list. A budget of 10000 makes the full 10 billion available. Zero limits the search to what you own. The planner shares matching purchases across rooms and can leave coins unspent. It never buys anything or changes a loadout.
- **Lab boosts** ranks the next level of each relevant combat or skilling boost by average success gained per 100 tokens. Pathfinder compares your current boosts with one change at a time, one room level above each cutoff where possible. Expand a boost for per-room odds. An asterisk marks a change within estimated sampling noise. A level with zero gain may still help at a different room level or after another upgrade. XP and supply upgrades are outside this comparison.

**Inputs and assumptions** shows a snapshot of the data Toolasha supplied. This includes equipment, inventory, house rooms, combat shrines, achievements, talismans, crates and Labyrinth upgrades. For saved skilling sets on Toolasha 3.42.6, Pathfinder adds applicable slotted talisman stats for the set's belt. The built-in combat fallback can omit talismans. Rerun after changing gear, prices or settings.

The planner screens eligible equipment from the game catalog at available enhancement levels, including refined (★) purchases. It uses equipment stats and cost to build a shortlist of individual changes and mixed sets across the budget, alongside preset builds. Room simulations decide which changes qualify. The **Inputs and assumptions** section includes test counts.

Combat comparisons automatically test ability choices and order on current and shortlisted gear. For example, ranged tests try Invincible with Provoke early or late, and compare other specials and attacks. New bars use default triggers. The planner screens candidates with short simulations, checks finalists with the configured trial count and rechecks combat gains at a common level. It excludes uncertain gains. This search does not cover every combination, priority order or trigger condition.

Prices use Toolasha's cached asks for finished items at the listed enhancement. Missing asks are excluded from a budget unless you enable reference values (≈). Check actual prices and quantities before buying. No credit is given for resale. Book estimates round up from the current ability level and ignore partial XP.

With a budget and **All 20 rooms**, Pathfinder favors combinations that reach more exits across 256 sample runs, then higher room levels and lower cost. Smaller selections prioritize room levels. This is a limited search. The depth estimate assumes evenly distributed room types, fully revealed floors, right/down paths, free treasure rooms, sufficient torches and eventual success for rooms at your target. The Expert shroud allowance defaults to full capacity when selected in Automation and can be edited. Fog, failed attempts, other shroud tiers and actual supplies can change how far you get.

## How the estimates work

Pathfinder starts from all connected cleared rooms. It compares routes by shrouds needed and estimated entry cost. Known challenges use their per-try odds, and hidden rooms carry a floor-based estimate. Ties favor short paths through treasure, fewer unknown steps and more distinct tiles revealed before leaving. An L just inside the edges often reveals more than following the outer wall. The guide recalculates when rooms change.

Treasure and the exit each need one entry. The budget conservatively reserves a torch even for a shrouded step. If the route needs torch preservation, the displayed chance covers the listed entries assuming independent saves and no retries. It is separate from the chance of clearing the challenges. Shroud estimates use the room level and supply tier. Hidden rooms, failed attempts and failed shrouds can change the plan.

Pathfinder uses the simulator behind Toolasha’s **Lab Sim** button. You can leave Lab Sim closed. Toolasha manages Metzli’s combat kernel and its built-in fallback. Select a combat room to see which engine ran. Skilling rooms use Toolasha’s formulas. The optional plan modes use fixed example builds.

Calculations run locally. Pathfinder sends no character data to GitHub and includes no copy of the kernel. Changes to Toolasha’s internal interface or the game can affect estimates.
