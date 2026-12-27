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
- **Route** marks the suggested next room in gold and a possible route in lavender. Select a preview tile for its loadout and odds. Hidden rooms stay unknown until you reveal them.
- **Simulation** lets you change combat trials, toggle map labels and recalculate after changing gear. Keep **Toolasha sim** selected for automatic estimates.
- **Skips** has a **Calculate skips** button for suggested thresholds. On the game’s **Automation** tab, Pathfinder stays beside the settings as you scroll. Scroll within Pathfinder to see more results. On narrow screens, click Pathfinder again to close the drawer and reach the controls underneath. Pathfinder leaves your game settings alone.

## How the estimates work

Pathfinder uses the simulator behind Toolasha’s **Lab Sim** button. You can leave Lab Sim closed. Toolasha manages Metzli’s combat kernel and its built-in fallback. Select a combat room to see which engine ran. Skilling rooms use Toolasha’s formulas. The optional plan modes use fixed example builds.

Calculations run locally. Pathfinder sends no character data to GitHub and includes no copy of the kernel. Changes to Toolasha’s internal interface or the game can affect estimates.
