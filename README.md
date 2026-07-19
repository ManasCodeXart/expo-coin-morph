# expo-coin-morph

A gesture-free coin-to-fullscreen morph — tap a coin in a scrollable list and it springs into a floating, centered detail view, then squashes back into place on close.

<img width="1280" height="720" alt="km_20260719_1080p_30f_20260719_181357-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/0e20ddf3-7b8a-4141-bb32-2b9ce320601c" />


---

## ✨ Features

- 🪙 **Card-to-fullscreen morph** — tapping a coin's image measures its live on-screen position via a UI-thread-safe `measure()` call, then springs that same image from its exact position and size up to a large, centered floating view — no hardcoded coordinates, correct even mid-scroll in the coin list
- 🎈 **Squash-and-settle close** — closing springs the coin back to its origin, then layers a quick vertical squash-and-rebound once it lands, instead of snapping back flat
- 🪟 **Staggered reveal** — the overlay fades in immediately, the coin springs to its target scale, and your detail content only fades in once the coin has visually settled, so nothing competes for attention at once
- 🔒 **Transition-safe taps** — a coin tap is ignored while a morph is already opening or closing, so rapid double-taps can't desync the animation mid-flight
- 🔢 **Price row driven by `AnimatedCounter`** — a shared-value-backed counter that only re-renders on visible digit changes, with decimal precision that adapts automatically for sub-$1 coins
- 🎨 **Bring your own detail UI** — `renderDetail` is a plain render-prop; the floating-coin animation and your detail content are fully decoupled, so you can drop in a chart, buy/sell buttons, or anything else per coin
- 🧠 **TypeScript-first** — fully typed `Coin`, `CoinOrigin`, and `CoinMorphAnimation` shapes, no `any`

---

## ⚙️ Installation

This isn't published as an npm package yet — copy the source directly into your project.

```bash
git clone https://github.com/ManasCodeXart/expo-coin-morph
```

Copy `src/components/`, `src/constants/`, and `src/hooks/` from the project root into your project (skip `src/constants/mockcoins.ts` — that's demo data only, not part of the component), then install the peer dependencies:

```bash
npx expo install react-native-reanimated react-native-worklets
```

> Reanimated 4.x ships its worklets runtime as the separate `react-native-worklets` package — it's required alongside `react-native-reanimated`, not optional.

> Requires `react-native-reanimated`'s Babel plugin already configured. No `react-native-gesture-handler` needed for this component.

---

## 🚀 Usage

```tsx
import { Text } from 'react-native';
import CoinMorphList from './components/CoinMorphList';
import type { Coin } from './constants/types';

const COINS: Coin[] = [
  { id: '1', name: 'Bitcoin', price: 81006.25, image: require('./assets/images/btc.png') },
  { id: '2', name: 'Ethereum', price: 2302.08, image: require('./assets/images/eth.png') },
];

export function MarketScreen() {
  return (
    <CoinMorphList
      coins={COINS}
      renderDetail={(coin) => (
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 40 }}>
          {coin.name} detail view goes here
        </Text>
      )}
    />
  );
}
```

---

## Preview






https://github.com/user-attachments/assets/8b4a715e-f14b-4e4a-bcb7-33afb9a8b4ca







---

## 🧱 Component Anatomy

```
<CoinMorphList>
  ├─ CoinList            (horizontal scrollable row of coin cards)
  │   └─ CoinListItem    (card: coin image, name, AnimatedCounter price)
  └─ CoinDetailModal     (floating coin morph, overlay, detail content)
```

`useCoinDetailModal` (the hook powering the morph) and `AnimatedCounter` are also exported individually — both are fully self-contained and useful outside this component. `CoinList`, `CoinListItem`, and `CoinDetailModal` aren't, since they're wired together by `CoinMorphList`'s shared animation state.

---

## 🧩 API

### `<CoinMorphList>`

| Prop | Type | Default | Description |
|---|---|---|---|
| `coins` | `readonly Coin[]` | — | **Required.** Coins rendered in the horizontal list. |
| `renderDetail` | `(coin: Coin) => ReactNode` | — | Renders inside the fading detail container once the morph settles. Fully decoupled from the coin animation — put whatever you want here. |
| `overlayColor` | `string` | background color | Background color behind the floating coin and detail content. |

### `<AnimatedCounter>`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | **Required.** Target number to animate to. |
| `prefix` | `string` | — | Prepended to the formatted value (e.g. `'$'`). |
| `suffix` | `string` | — | Appended to the formatted value. |
| `decimals` | `number` | — | Decimal places shown. |
| `duration` | `number` | — | Animation duration in ms. |
| `delay` | `number` | — | Delay before the count-up starts, in ms. |
| `style` | `StyleProp<TextStyle>` | — | Style applied to the underlying `Text`. |

### Types

```ts
interface Coin {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly image: ImageSourcePropType;
}

interface CoinOrigin {
  readonly x: number;
  readonly y: number;
}

interface CoinMorphAnimation {
  readonly overlayOpacity: SharedValue<number>;
  readonly coinScale: SharedValue<number>;
  readonly coinTranslateX: SharedValue<number>;
  readonly coinTranslateY: SharedValue<number>;
  readonly coinSquashY: SharedValue<number>;
  readonly detailOpacity: SharedValue<number>;
}
```

---

## 📄 License

MIT — see [LICENSE](./LICENSE).

---

## 🧱 Stack

[Expo SDK 57](https://expo.dev/changelog) · [React Native 0.86](https://reactnative.dev/) · [Reanimated 4.5](https://docs.swmansion.com/react-native-reanimated/) · [React Native Worklets 0.10](https://docs.swmansion.com/react-native-reanimated/)
