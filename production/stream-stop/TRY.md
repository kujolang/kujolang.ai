# Catch it midstream

Run `kujo run demo.kujo` from this directory with Kujo 1.11.0.
Keep tapes/ beside the script. Strict replay needs no network or API key.

The first call counts 64 chunks. The second replays the same synthetic
patch with an inspection callback. No individual fragment contains tests/.
The script accumulates the text and recognizes the target header at
chunk 4. Returning false stops further callback delivery.

Try changing only the contains check to look for +++ b/docs/ instead.
All 64 fragments should reach the callback. Leave the prompt and options
alone so the request continues to match the offline recording.

The script prints a preview. It never writes the proposed changes. This
toy substring check illustrates the streaming API. For real edits, validate
the complete patch and apply your project's file permissions separately.
