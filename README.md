# awesome-greetings

A small ESM npm package that returns random greetings from different styles.

## Installation

```bash
npm install awesome-greetings
```

## Usage

This package is ESM (`"type": "module"`), so use `import`:

```javascript
import { getAwesomeGreeting } from 'awesome-greetings';

console.log(getAwesomeGreeting());
// Example output: "Hi there, I hope all is well."

console.log(getAwesomeGreeting({ type: 'energetic', name: 'Alice' }));
// Example output: "Yo yo Alice! What's the vibe today?"
```

## API

### getAwesomeGreeting(options?)

Returns one random greeting string.

Options:

- `type` (`string`, default: `"polite"`): greeting style.
- `name` (`string`, default: `""`): name to inject into `{awesome-name}` placeholders.

Supported greeting types:

- `polite`
- `energetic`
- `crazy`

Behavior notes:

- If `type` is invalid, it falls back to `polite`.

## Examples

```javascript
import { getAwesomeGreeting } from 'awesome-greetings';

getAwesomeGreeting({ type: 'polite', name: 'Bob' });
// "Good afternoon Bob, I hope everything is going smoothly."

getAwesomeGreeting({ type: 'crazy' });
// "Yo yo!! Is it me or did the room just get cooler?"
```

## License

MIT
