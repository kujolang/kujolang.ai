# Follow every tool call

In the extracted directory run `kujo run demo.kujo` with Kujo 1.11.0.
Keep tapes/ beside the script. Strict replay supplies two synthetic model
responses offline. No provider key, CI service or release system is involved.

Find call_2 in reply.messages. It identifies the approval request and its
pending reply. Kujo carries the history between steps. The script provides
the results by name and computes ready independently. The model never
executes code. The loop is limited to two model steps.

Editing the prompt or request history changes which cassette is needed.
Restore the original example to replay the supplied exchange.
