# Replay ten AI functions

Extract this archive and run `kujo run demo.kujo` from the extracted directory with Kujo 1.11.0. Repeat to compare the results. The example sets strict replay on every model operation. It uses no API key, external image download or live inference. The endpoint strings identify the fixtures.

The message, budget and model calls are independent examples. The token counts are estimates. The chat schema checks the message field. The vector and streamed chunks are fixture values. The tool loop receives a supplied result of "12 passed" for a fictional test tool. It does not execute a test suite.

Chat, stream and embedding responses come from kujolang/kujo tests/fixtures/ai_cassettes at 8cf4158f9b463574ee07e1ceaf2b695e128081fa. Two tool-loop responses were recorded from a local scripted endpoint for this example. See https://github.com/kujolang/kujo/blob/main/docs/AI_RUNTIME.md for runtime behavior.
