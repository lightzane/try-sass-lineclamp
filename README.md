# Try Sass Line Clamp

Reviewing how to make multiple `.line-clamp-n` with `sass-embedded` and `Vite`.

## Getting Started

```bash
pnpm install
pnpm dev
```

[**`styles.scss`**](public\styles.scss)

```scss
@mixin line-clamp($lines) {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: $lines;
  line-clamp: $lines;
}

@for $i from 1 through 5 {
  .line-clamp-#{$i} {
    @include line-clamp($i);
  }
}
```
