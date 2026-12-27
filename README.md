# Pathfinder

See your chance of clearing each room as the fog lifts in [Milky Way Idle](https://www.milkywayidle.com/). Pathfinder puts the odds on the Labyrinth map and suggests a route to the exit. You choose the rooms and use the supplies.

## Install

1. Enable [Tampermonkey](https://www.tampermonkey.net/) and [Toolasha](https://greasyfork.org/en/scripts/562662-toolasha).
2. **[Install Pathfinder](https://raw.githubusercontent.com/jackbuch/pathfinder/main/Pathfinder.user.js)**. Tampermonkey lists it as **MWI • Labyrinth exit guide** so it can replace older copies. Keep one copy enabled.
3. Reload the game and open **Labyrinth**. Leave **Toolasha sim** and **Map labels** on. You can collapse the panel and the odds will keep updating.

If you installed a local copy through v1.2.0, use the link above once to switch to GitHub updates. With automatic updates enabled, Tampermonkey checks this repository for new versions.

## Read the map

- Each percentage estimates the chance of success on **one attempt**. Green starts at 70%, amber at 30%, and red means below 30%. An ellipsis means the estimate is pending. A dash means it’s unavailable.
- In the panel, gold marks the suggested next room and lavender shows a possible route. Select a room for details. Hidden rooms stay unknown until you reveal them.
- On **Automation**, choose **Calculate skips** for suggested thresholds. Pathfinder leaves your game settings alone.

## How the estimates work

Pathfinder uses the simulator behind Toolasha’s **Lab Sim** button. You can leave Lab Sim closed. Toolasha manages Metzli’s combat kernel and its built-in fallback. Select a combat room to see which engine ran. Skilling rooms use Toolasha’s formulas. The optional plan modes use fixed example builds.

Calculations run locally. Pathfinder sends no character data to GitHub and includes no copy of the kernel. Changes to Toolasha’s internal interface or the game can affect estimates.
