import { corsair } from "../../lib/corsair";

await corsair.keys.gmail.set_topic_id(
  "projects/corsair-499614/topics/gmail-events",
);

// console.log("Topic ID configured.");

// console.log(await corsair.keys.gmail.get_topic_id());
