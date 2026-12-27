# Pathfinder

See your chance of clearing each room as the fog lifts in [Milky Way Idle](https://www.milkywayidle.com/). Pathfinder puts the odds on the Labyrinth map and suggests a route to the exit. You choose the rooms and use the supplies.

## Install

1. Enable [Tampermonkey](https://www.tampermonkey.net/) and [Toolasha](https://greasyfork.org/en/scripts/562662-toolasha).
2. **[Install Pathfinder](https://raw.githubusercontent.com/jackbuch/pathfinder/main/Pathfinder.user.js)**. Tampermonkey lists it as **MWI • Labyrinth exit guide** so it can replace older copies. Keep one copy enabled.
3. Reload the game and open an active **Labyrinth** run. Look for **Pathfinder** below the map size controls. The guide starts collapsed and labels revealed rooms automatically.

If you installed a local copy through v1.2.0, use the link above once to switch to GitHub updates. With automatic updates enabled, Tampermonkey checks this repository for new versions.

## Use Pathfinder

Click **Pathfinder** to open the panel. Click again or press **Esc** while using it to collapse it. Room labels keep updating either way.

- Each percentage estimates the chance of success on **one attempt**. Green starts at 70%, amber at 30%, and red means below 30%. An ellipsis means the estimate is pending. A dash means it’s unavailable.
- **Route** marks the next room in gold and the projected path to the exit in lavender. Select a challenge for its loadout and odds, or a treasure room (◇) or exit for its rewards.
- **Treasure + exit** is the default. It suggests an already reachable side chest when the torch budget covers one extra entry after allowing for the exit path and estimated retries on known challenges. **Exit first** skips side trips. Both modes favor treasure along efficient routes.
- **Simulation** lets you change combat trials, toggle map labels and recalculate after changing gear. Keep **Toolasha sim** selected for automatic estimates.
- **Skips** has a **Calculate skips** button for suggested thresholds. On the game’s **Automation** tab, Pathfinder stays beside the settings as you scroll. Scroll within Pathfinder to see more results. On narrow screens, click Pathfinder again to close the drawer and reach the controls underneath. Pathfinder leaves your game settings alone.

## How the estimates work

Pathfinder starts from all connected cleared rooms. It compares routes by shrouds needed and estimated entry cost. Known challenges use their per-try odds, and hidden rooms carry a floor-based estimate. Ties favor short paths through treasure, fewer unknown steps and more distinct tiles revealed before leaving. An L just inside the edges often reveals more than following the outer wall. The guide recalculates when rooms change.

Treasure and the exit each need one entry. The budget conservatively reserves a torch even for a shrouded step. If the route needs torch preservation, the displayed chance covers the listed entries assuming independent saves and no retries. It is separate from the chance of clearing the challenges. Shroud estimates use the room level and supply tier. Hidden rooms, failed attempts and failed shrouds can change the plan.

Pathfinder uses the simulator behind Toolasha’s **Lab Sim** button. You can leave Lab Sim closed. Toolasha manages Metzli’s combat kernel and its built-in fallback. Select a combat room to see which engine ran. Skilling rooms use Toolasha’s formulas. The optional plan modes use fixed example builds.

Calculations run locally. Pathfinder sends no character data to GitHub and includes no copy of the kernel. Changes to Toolasha’s internal interface or the game can affect estimates.
