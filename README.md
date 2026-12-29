# 🚀 Modern Custom Input

A modern, reusable, and fully customizable Input component built with **Next.js, React 19, TypeScript, and Tailwind CSS**.

Designed for flexibility, accessibility, and a great developer experience.

## ✨ Features

- ⚡ React 19 compatible
- 🔷 Fully typed with TypeScript
- 🎨 Highly customizable using `classNames` and `styles`
- 📦 Supports all native HTML input attributes
- 📏 Multiple sizes: `sm`, `md`, `lg`
- 🎯 Custom before and after icons
- ⚠️ Built-in error handling
- 💡 Helper text support
- ♿ Accessibility support (ARIA attributes)
- 🔒 Disabled state
- 🔄 Controlled and uncontrolled input support
- 🧩 Flexible props and reusable architecture

## 🛠️ Tech Stack

- Next.js
- React 19
- TypeScript
- Tailwind CSS

## 📁 Project Structure

```text
components/
└── ui/
    └── Input.tsx
```

## 📦 Installation

Copy `Input.tsx` into your project's components directory.

Make sure Tailwind CSS and React are configured in your project.

## 🚀 Basic Usage

```tsx
import { Input } from "@/components/ui/Input";

export default function Example() {
  return (
    <div className="max-w-md p-6">
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        size="lg"
        isRequired
        helperText="Enter your email address."
      />
    </div>
  );
}
```

## 🎨 Customization

Customize each section independently using `classNames` and `styles`.

```tsx
<Input
  label="Username"
  placeholder="Enter username"
  classNames={{
    root: "gap-2",
    label: "text-blue-600",
    input: "bg-gray-50 rounded-xl",
  }}
  styles={{
    inputWrapper: {
      borderRadius: "12px",
    },
  }}
/>
```

## ⚙️ Props

| Prop | Type | Description |
|---|---|---|
| `label` | `string` | Input label |
| `error` | `string` | Error message |
| `helperText` | `string` | Helper description |
| `size` | `sm \| md \| lg` | Input size |
| `beforeIcon` | `ReactNode` | Element before input |
| `afterIcon` | `ReactNode` | Element after input |
| `isRequired` | `boolean` | Required indicator |
| `classNames` | `object` | Custom CSS classes |
| `styles` | `object` | Custom inline styles |
| `ref` | `React.Ref` | Native input reference |

All standard HTML input attributes are also supported.

## ♿ Accessibility

- Semantic HTML label association
- Automatic `aria-invalid` handling
- Required field indication
- Accessible error messages

## 📄 License

This project is open-source. See the [LICENSE](./LICENSE) file for details.

---

<p align="center">
  Built with ❤️ for modern React applications.
</p>
