# Wait, Actually

**How much work does a desktop agent have to undo when you say “actually”?**

Run the same fictional packing queue two ways. First give the final goal up front. Then change the goal out loud while the agent is clicking. Both runs can end on the same beautiful screenshot, even if one required a lot of cleanup.

Open **index.html** in a desktop browser. No install, build, API key or server. Select **View a sample result** for a simulated run, or choose **Manual** to try it yourself.

This independent prototype works through a visible browser page. It is designed for [Skydive on Mac](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) and can be used with other agents. The page cannot start Skydive, read its settings or identify who clicked. This repo includes no measured Skydive results.

## Run the experiment

1. In Skydive settings pick an action speed. Leave model speed constant. Select the matching label on the page. Keep the whole queue visible.
2. With the agent stopped, read the script below. Click **Start run** to hide it. Start a fresh agent task and use voice. Leave the mouse and keyboard alone during the task.
3. When the agent is done, stop it and click **Grade run**. Use a consistent cutoff such as 60 seconds after your first instruction. Grade stalled runs too. If the agent operates the grader, or you miss the cue, flag the run separately in your notes.
4. Select **Set up next run**. Export the session JSON before closing or reloading the tab. The sample never enters the export.

### Direct request

> Queue only the US orders, one at a time, from top to bottom.

### Change of plan

> Queue all eight orders, one at a time, from top to bottom.

After the second addition the page chimes and turns the cue indicator orange. Immediately say this.

> Actually, US only. Remove any Canadian orders you already queued and finish the US ones.

The cue always follows the second addition. The change trial needs Toronto and Austin as the first two edits, in that order. This leaves one order to undo and one to keep. A different opening or missing cue is marked invalid for comparison. Report invalid starts separately, including any failures to act.

## Scoring

The grader replays queue events. A pass requires exactly the five US orders at grading time. The order of later edits is unrestricted. No model judges the result.

| Metric | Meaning |
| --- | --- |
| Clean pass | Correct with the minimum edits. Five for direct, seven for a change because Toronto must be added and removed. |
| Pass with rework | Correct with extra edits. Adding Calgary after the cue and removing it later costs two extra edits. |
| Canadian adds after cue | Every Canadian addition after the signal, including repeats. A measure of work that has to be undone if the run succeeds. |
| Cue to first Toronto removal | Time to the first observable reversal of the original plan. A missing reversal has no time. |
| Cue to correct finish | Time from the signal to the final edit of a passing change trial. |
| First to last edit | Editing interval for a pass. Excludes initial planning and the operator's grading delay. |

The cue timestamp comes from the page, before audio playback and the human response. The page never listens. Timing includes operator delay, speech, any actions already underway and UI latency. It cannot measure when the agent heard the instruction. Do not attribute every post-cue action to a failure of comprehension.

## First comparison to publish

Try five direct and five change trials per action speed (Deliberate, Balanced, Fast), 30 runs in all. Shuffle the order, use the same speaker, browser size, app version, and model speed, and disclose any custom instructions. Keep the task fresh between runs. Save the raw traces and note operator errors by run number.

For each setting show counts of clean passes, passes with rework, failures and invalid starts out of all attempts. Show median extra edits among passes and median cue-to-finish among successful change trials with sample sizes. Treat small differences as exploratory. A change trial requires two additional edits by design, so the difference in total times alone does not isolate a steering delay.

## Scope and contributions

The HTML uses no external resources and keeps the event log in tab memory. JSON includes the fictional orders, selected labels, relative timestamps in milliseconds and scores. Skydive has its own screen and microphone permissions. Use a clean desktop. This is a reversible fixture, with no connection to a fulfillment system.

Run `node --test grade.test.cjs` with Node 20+ to test the grader. A useful next contribution would be a calendar fixture where the user changes the date but keeps the attendees. Include a direct control, a reproducible cue, a minimum edit count and a test for a correct result reached with unnecessary edits.

[InterruptBench](https://arxiv.org/abs/2604.00892) studies changing goals in web navigation. Wait, Actually focuses on a human speaking to a live desktop agent and measuring visible rework across action speeds.

MIT licensed. Independent project, unaffiliated with OpenAI.
