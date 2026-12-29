# Replay an order offline

From this extracted folder with Kujo 1.11.0 on PATH, run in a POSIX shell

```sh
KUJO_AI_REPLAY=tapes KUJO_AI_REPLAY_MODE=strict kujo run order.kujo
```

You should see 24. The local test endpoint is offline. The runtime finds the saved ai_chat response for the matching request, and your code computes three boxes times eight pens.

1. Replace the multiplication expression with just `order["each"]`. Rerun the command. The result is 8. Only the downstream calculation changed.
2. Restore the multiplication. Change the prompt from 3 boxes to 4 boxes. Rerun. Look for replay_miss. Strict mode returns an error instead of contacting the server. This example prints that error.
3. Restore the original prompt to get 24 again.

## Recording your own

With your own working AI script and provider configured, use `KUJO_AI_RECORD=tapes kujo run your-agent.kujo`. This makes a provider request and can incur charges. Keep the request, model and endpoint consistent for replay. Use strict mode as above to avoid a live fallback.

Review cassettes before sharing. They can include prompts and model responses. Replay controls the AI response, not other effects like file writes, clocks or calls your application makes independently.
