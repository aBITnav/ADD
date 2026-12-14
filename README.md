# Animated Drop Downs (ADD)

A lightweight collection of five pure HTML5 & CSS3 animated dropdown menu demos featuring staggered `@keyframes` transitions on hover—no JavaScript required.

## Variants

| Demo | Entry File | Animation Effect | Duration |
| :--- | :--- | :--- | :--- |
| **1. Slide Up** | [`dd1/animated dropdown.htm`](dd1/animated%20dropdown.htm) | Vertical slide (`translateY(60px)` → `0`) + fade | `0.5s` |
| **2. Scale Pop** | [`dd2/dd2.htm`](dd2/dd2.htm) | Zoom-in (`scale(0)` → `scale(1)`) + fade | `0.5s` |
| **3. Slide Left** | [`dd3/dd3.htm`](dd3/dd3.htm) | Horizontal slide (`translateX(70px)` → `0`) + fade | `0.4s` |
| **4. Rotate & Slide** | [`dd4/dd4.htm`](dd4/dd4.htm) | Angled entry (`translateX(40px) rotate(45deg)` → `0`) + fade | `0.6s` |
| **5. Zoom & Slide** | [`dd5/dd5.htm`](dd5/dd5.htm) | Zoom-out (`translateX(10%) scale(3)` → `scale(0.6)`) + fade | `0.5s` |

Each variant staggers its four menu items (`Home`, `About`, `Things`, `Contact Us`) with `animation-delay` intervals of `0s`, `0.3s`, `0.6s`, and `1s`.

## Project Structure

```text
.
├── index.html                  # Hub page linking all 5 dropdown variants
├── assets/
│   └── bg.jpg                  # Shared background image (~285 KB)
├── dd1/
│   ├── animated dropdown.htm
│   └── styles.css
├── dd2/
│   ├── dd2.htm
│   └── styles.css
├── dd3/
│   ├── dd3.htm
│   └── styles.css
├── dd4/
│   ├── dd4.htm
│   └── styles.css
├── dd5/
│   ├── dd5.htm
│   └── styles.css
├── .gitignore
├── LICENSE
└── README.md
```

## Running Locally

Open [`index.html`](index.html) directly in any modern browser, or serve the repository over HTTP:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## License

Licensed under the [MIT License](LICENSE).
