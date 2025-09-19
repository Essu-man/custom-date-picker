# essun-dp

A beautiful, customizable date picker component for React with Tailwind CSS support. Features a modern gradient design with smooth animations and excellent user experience.

## Features

- 🎨 Beautiful gradient design with modern UI
- 📱 Fully responsive and mobile-friendly
- ⚡ Built with React and TypeScript
- 🎯 Tailwind CSS styling
- 📅 Date-fns integration for robust date handling
- 🎭 Lucide React icons
- ♿ Accessible and keyboard-friendly
- 🎪 Smooth animations and transitions

## Installation

```bash
npm install essun-dp
```

### Peer Dependencies

Make sure you have these peer dependencies installed in your project:

**For React/Next.js:**
```bash
npm install react react-dom date-fns lucide-react
```

**For React Native/Expo:**
```bash
npm install react-native date-fns
# Note: lucide-react is not needed for React Native version
```

## Usage

### Basic Usage

```tsx
import React, { useState } from 'react';
import { CustomDatePicker } from 'essun-dp';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date>();

  return (
    <div className="p-8">
      <CustomDatePicker
        value={selectedDate}
        onChange={setSelectedDate}
        placeholder="Select a date"
      />
    </div>
  );
}
```

### With Next.js

```tsx
'use client';

import React, { useState } from 'react';
import { CustomDatePicker } from 'essun-dp';

export default function MyPage() {
  const [date, setDate] = useState<Date>();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Select a Date</h1>
      <CustomDatePicker
        value={date}
        onChange={setDate}
        placeholder="Choose your date"
        className="max-w-sm"
      />
    </div>
  );
}
```

### With React Native/Expo

```tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CustomDatePickerNative } from 'essun-dp';

export default function MyScreen() {
  const [date, setDate] = useState<Date>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Date</Text>
      <CustomDatePickerNative
        value={date}
        onChange={setDate}
        placeholder="Choose your date"
        style={styles.picker}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  picker: {
    width: '100%',
  },
});
```

## Props

### Web Version (CustomDatePicker)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `Date \| undefined` | `undefined` | The currently selected date |
| `onChange` | `(date: Date \| undefined) => void` | - | Callback function when date changes |
| `placeholder` | `string` | `"Select date"` | Placeholder text for the input |
| `className` | `string` | - | Additional CSS classes |
| `disabled` | `boolean` | `false` | Whether the date picker is disabled |

### React Native Version (CustomDatePickerNative)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `Date \| undefined` | `undefined` | The currently selected date |
| `onChange` | `(date: Date \| undefined) => void` | - | Callback function when date changes |
| `placeholder` | `string` | `"Select date"` | Placeholder text for the input |
| `style` | `ViewStyle` | - | Additional React Native styles |
| `disabled` | `boolean` | `false` | Whether the date picker is disabled |

## Styling

The component uses Tailwind CSS classes and includes a beautiful gradient design. The main colors used are:

- Primary green: `#04A84A`
- Dark green: `#038A3F`
- Various gray shades for text and borders

### Custom Styling

You can override the default styles by passing custom classes:

```tsx
<CustomDatePicker
  value={date}
  onChange={setDate}
  className="w-full max-w-md"
/>
```

## Tailwind CSS Setup

Make sure your project has Tailwind CSS configured. If you're using Next.js, you can install it with:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then add the component to your Tailwind config:

```js
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/essun-dp/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Development

To build the package locally:

```bash
npm run build
```

To watch for changes during development:

```bash
npm run dev
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
