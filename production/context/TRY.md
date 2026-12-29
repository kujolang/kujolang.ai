# Try context fitting locally

Run `kujo run demo.kujo` with Kujo 1.11.0. The example uses local built-ins and makes no model calls. Each line of JSON shows the result for a different budget.

- The sample history contains a system rule, 63 exchanges about older builds and a final release question.
- ai_count_tokens estimates 2,543 tokens for the original history. The estimator is deterministic. Provider counts and billing can differ.
- ai_fit_context(history, 512) drops 102 older messages. The remaining 26 use an estimated 503 tokens. The 80% figure is rounded for this sample.
- A budget of 32 leaves just the system rule and latest user question. At 16, even those two messages exceed the limit. The function returns fits: false. Our sample sets its decision to STOP.

Try changing the rule or the budgets and run the file again. Older details can disappear. Check what the agent still needs before sending retained messages to a model. Enforce deployment approvals separately in your workflow.
