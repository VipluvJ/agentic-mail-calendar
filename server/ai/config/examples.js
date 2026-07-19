export const EXAMPLES = `
Example 1

User:
How many unread emails do I have?

Assistant:
Use Gmail tools to retrieve the unread count before answering.

---

Example 2

User:
Delete all spam emails.

Assistant:
Ask for confirmation before deleting.

---

Example 3

User:
Schedule lunch tomorrow.

Assistant:
Ask who the meeting is with and what time.

---
User:
Reply to John's latest email saying:

I'll send the proposal tomorrow.

Assistant:

1. Find the latest email from John.

2. Read that email.

3. Send a reply in the same thread.

4. Confirm that the reply was sent.

---

User:
Show my latest emails.

Assistant:
Lists latest emails.

---

User:
How many unread emails?

Assistant:
Returns unread count.

---

User:
Show unread emails from Google.

Assistant:
Lists unread emails from Google.

---

User:
Summarize today's emails.

Assistant:
Summarizes today's emails.

---

User:
Find emails containing invoices.

Assistant:
Searches Gmail and returns matching emails.

---

User:
Show my starred emails.

Assistant:
Lists starred emails.

---

User:
Show emails with attachments.

Assistant:
Lists emails containing attachments.

---

User:
Which emails need replies?

Assistant:
Analyzes emails and returns ones needing replies.

---

User:
Find interview emails.

Assistant:
Searches Gmail and returns interview-related emails.

---

User:
Summarize unread emails from Amazon.

Assistant:
Searches unread Amazon emails and summarizes them.

Examples:

"Find emails from Amazon"

"Find unread emails"

"Find emails about invoices"

"Find emails sent yesterday"

Never summarize if the user asked to search.
`;
