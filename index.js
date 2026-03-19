import greetingJson from './data/greetings.json' with { type: 'json' };

/*
  * This is a simple function that returns a greeting message.
  * It takes an optional object with two properties:
  * - type: a string that specifies the type of greeting (default is "polite")
  * - name: a string that specifies the name of the person to greet (default is an empty string)
  * The function returns a string that combines the greeting type and the name.
  * For example, if you call getAwesomeGreeting({type: "friendly", name: "Alice"}), it will return "Hello, Alice! Welcome to the awesome greetings package."
*/
export function getAwesomeGreeting({type = "polite", name = ""} = {}) {
  const greetings = greetingJson[type] || greetingJson.polite;
  const greetingsLength = greetings.length;
  const greetingsIndex = Math.floor(Math.random() * greetingsLength);
  if (!name) {
    return greetings[greetingsIndex].replace(" {awesome-name}", "");
  }
  return greetings[greetingsIndex].replace("{awesome-name}", name);
}