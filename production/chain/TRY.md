# Kujo Chain of Command

This package includes all 28 agent contracts and a small offline demo.
Role definitions come from kujolang/kujo-agents at 76cf167. See LICENSE-agents.txt.

## Run the shipment exercise

From the extracted directory with Kujo 1.11.0 installed, run
`kujo run --untrusted demo.kujo`. The script prints eight JSON handoffs.
Compare them to proof.json. No providers or external actions are needed.

Handoff 4 shows why a repeat of order A17 appears to be handled correctly.
Handoff 5 shows how grouping by product loses order B24. Handoff 7 retests
both cases with order IDs. The final packet leaves the decision to a human.
The tests are real. The role assignments are scripted for this example.
This in-memory example covers one batch and does not address persistence.

## Use the roles with your coding agent

Give your runner read access to the extracted chain-of-command directory.
Open chain-of-command/00-docs/templates/general-campaign-wrapper.md.
Copy its prompt, fill in the project payload, scope and constraints and
ask the runner to read the four required context files listed there.
For a first exercise, ask it to review demo.kujo and propose a third case
without editing files. Request the evidence and stop condition for each handoff.

The runner must support any delegation you want it to perform. Contracts
define roles and permission ceilings. They do not provision tools or grant access.
