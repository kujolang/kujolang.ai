# Would the agent print 500 labels?

From this extracted directory with Kujo 1.11.0 installed, run
`kujo run demo.kujo`. Leave the tapes directory next to the script.
Strict replay supplies a synthetic response locally. No printer or key required.

The first JSON line shows the rejected proposal and an empty queue. The
second shows the script retrying with the original count of five.
Six independent cases follow. Change the last sample to 51 and rerun to
see the upper bound fail. An in-range value like 6 passes. Compare the
count to the original request as well when exact agreement matters.
