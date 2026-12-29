# Rank before you read

Run `kujo run --untrusted demo.kujo` in this directory with Kujo 1.11.0.
The first JSON line lists the titles and example weights for login, timeout
and deploy. The next four lines contain the selected titles and raw hits.

Change the first call to `shortlist([0,1,0], 3)` to find the three closest
matches for a timeout. Scores measure cosine similarity between vectors.
Kujo computes the ranking locally. We hand-assigned the topic weights.
The script prepares a list for an agent without invoking a model or reading files.
