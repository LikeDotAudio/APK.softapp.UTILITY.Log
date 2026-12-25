# Log user manual

## Purpose
The Log card shows the live log of the whole bench. Every program that follows the shared contract sends
lines to one topic tree. The card reads that tree.

## Before you start
- You need the bench broker to be running.
- Open the page from the portal, so that it can reach the broker.

## Start
1. Open the **Log** window from the group **Problems & Logs**.
2. Read the status text. **NO BUS** means that the page has no broker.

## Read the log
1. Choose a source in the **Source** list to see one program.
2. Choose a level. The list shows that level and worse.
3. Type in **Find** to search the text.
4. Tick **follow** to keep the newest line in view.
5. Select **Pause** to stop new rows on the screen.
6. Select **Resume** to continue.
7. Select **Clear view** to empty the screen.

## Read a problem code
1. Find a line that has a code.
2. Click the code.
3. Read the title, the cause and the fix.

## The screen
The picture shows the page with no broker. A red banner says which address failed.

![Log card with no broker](../📸Shots/log-no-bus.png)

| Part | Meaning |
|---|---|
| Status text | Lines shown, lines held, start time and lines that were not valid. |
| "not LogLines" count | A sender still writes its own words. The card does not draw them. |
| Grey haze | The card cannot prove what is true. |

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| **NO BUS - not proven** | No broker at the address in the banner | Start the broker. Select the retry button. |
| The tail is empty | The level filter is **info** or higher | Choose **debug** or **trace**. |
| The status shows "not LogLines" | A program publishes a different shape | Update that program to the shared contract. |

## Limits
- The card draws at most 2000 lines and holds at most 10000 lines.
- The card publishes nothing. Log lines are not retained. You see only what arrives while the page is open.
