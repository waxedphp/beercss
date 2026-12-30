# Beer CSS for WaxedPHP

Material Design 3 for your [WaxedPHP](https://github.com/waxedphp/waxedphp) application, controlled from PHP.

[Beer CSS](https://www.beercss.com/) makes plain HTML look like Material Design. This plugin connects its components to PHP: you set a slider, switch a tab, open a dialog or change the theme from your controller, and get the user's changes back as actions. You don't write any JavaScript.

![Slider, switches, radio buttons, tabs, select, pagination, rating and a form](doc/screenshot.png)

```php
$beer = new \Waxedphp\Beercss\Setter($waxed);

$waxed->pick('main')->inspire([
  'beer'   => $beer->setMode('dark')->setTheme('#ff9800')->value(),
  'volume' => ['value' => 70],
]);
$waxed->flush();
```

## Contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [Widgets](#widgets)
- [Theme and dark mode](#theme-and-dark-mode)
- [Dialogs](#dialogs)
- [Validation messages](#validation-messages)
- [Building for production](#building-for-production)
- [Good to know](#good-to-know)

## Installation

You need a working WaxedPHP application with `waxedphp/waxedphp` 0.3.27 or newer.

```bash
composer require waxedphp/beercss
vendor/bin/wax --install=beercss
```

The second command downloads Beer CSS from npm and prepares the files for development mode. **Run it again whenever Composer updates this package.**

The command comes from [waxedphpdev](https://github.com/waxedphp/waxedphpdev), which you need only for development and building.

## Quick start

**1. Mark the page.** The class turns the plugin on, and the name is used later to change the theme:

```html
<body class="waxed-beer" data-name="beer">
  <main id="main" class="responsive"></main>
</body>
```

**2. Write a template,** `settings.html`. Everything is ordinary Beer CSS, plus a `waxed-beer-…` class and a few `data-` attributes:

```html
<article>
  <h5>Volume</h5>
  <label class="slider waxed-beer-slider"
    data-name="volume" data-url="{{ajax}}" data-action="volume">
    <input type="range" min="0" max="100">
    <span></span>
  </label>
  <p id="status"></p>
</article>
```

**3. Show it:**

```php
$waxed->plugin->uses('base', 'beercss')->inMethod(__CLASS__, __FUNCTION__);

$waxed->pick('main')->display(['volume' => ['value' => 70]], 'settings');
echo $waxed->view('main', 'index');
```

**4. React to the user.** When the slider is released, its action arrives in PHP:

```php
public function __volume(array $data): void {
  $volume = (int) ($data['volume'][0] ?? 0);
  // save it, then answer:
  $this->waxed->pick('status')->display(['volume' => $volume], 'status');
  $this->waxed->flush();
}
```

```html
<!-- status.html -->
Volume is now {{volume}} %.
```

## Widgets

All widgets follow the same pattern:

| Attribute | Meaning |
|---|---|
| `data-name` | Where the widget finds its value in the data from PHP. Dots go deeper: `mixer.volume` |
| `data-action` | The action sent when the user changes something |
| `data-url` | Where to send it, normally `{{ajax}}` |

Leave out `data-action`, and the widget only shows values.

Set the value with `display()`, and change it later with `inspire()`:

| Class | Value from PHP | What arrives in PHP |
|---|---|---|
| `waxed-beer-slider` | `['value' => 70]`, or `['value' => [20, 50]]` for two handles | A list with one item per handle |
| `waxed-beer-switches` | `['value' => 1\|4]` | One number, see [below](#switches) |
| `waxed-beer-radios` | `['value' => 'b']` | The chosen value |
| `waxed-beer-select` | `['value' => 'sk']` | The chosen value |
| `waxed-beer-tabs` | `['value' => 0]`, counted from 0 | The number of the opened tab |
| `waxed-beer-pagination` | `['page' => ['count' => 45, 'limit' => 10, 'offset' => 0]]` | `page`, `limit` and `offset` |
| `waxed-beer-rating` | `['rating' => 4, 'reviews' => 12]` | `rating` from 1 to 5, or `reviews` |

Data from the browser can be changed by anyone. Always check it in PHP, including `limit` and `offset`.

### Switches

One element can hold many switches and buttons. Give each the value 1, 2, 4, 8 and so on, and they travel as a single number:

```html
<div class="waxed-beer-switches"
  data-name="notify" data-url="{{ajax}}" data-action="notify">
  <label class="switch"><input type="checkbox" value="1"><span></span></label>
  <label class="switch"><input type="checkbox" value="2"><span></span></label>
  <button type="button" value="4">Weekly summary</button>
</div>
```

```php
const EMAIL = 1;
const SMS = 2;
const WEEKLY = 4;

$data = ['notify' => ['value' => EMAIL | WEEKLY]];   // set
$sms = ((int) $data['notify'] & SMS) !== 0;          // read, inside the action
```

### Radio buttons

```html
<div class="waxed-beer-radios"
  data-name="plan" data-url="{{ajax}}" data-action="plan">
  <label class="radio"><input type="radio" name="plan" value="free"><span>Free</span></label>
  <label class="radio"><input type="radio" name="plan" value="pro"><span>Pro</span></label>
</div>
```

### Tabs

Tabs and pages belong together by their order:

```html
<div class="waxed-beer-tabs" data-name="tab">
  <div class="tabs">
    <a class="active">Profile</a>
    <a>Security</a>
  </div>
  <div class="page padding active">Your profile</div>
  <div class="page padding">Your password</div>
</div>
```

### Select

```html
<div class="field border label">
  <select class="waxed-beer-select"
    data-name="language" data-url="{{ajax}}" data-action="language">
    <option value="en">English</option>
    <option value="sk">Slovenčina</option>
  </select>
  <label>Language</label>
</div>
```

Add the class `canAddMissingOption` if PHP may send a value that isn't in the list yet.

### Pagination and rating

Both draw themselves, so an empty element is enough:

```html
<div class="waxed-beer-pagination"
  data-name="users" data-url="{{ajax}}" data-action="users"></div>

<div class="waxed-beer-rating"
  data-name="stars" data-url="{{ajax}}" data-action="rate" data-slug="my-article"></div>
```

`data-slug` is sent together with the rating, so PHP knows what was rated.

To show the number of reviews as well, add `data-reviews="0"`. Its label is in Slovak for now.

### Without PHP values

| Class | What it does |
|---|---|
| `waxed-beer-datepicker autosubmit` | On a date input: sends the form when a date is chosen |
| `waxed-beer-progress auto` | On a `<progress>`: fills up, then sends its action. Handy for refreshing a page. `data-interval` is the time of one step in milliseconds, and there are 20 steps |
| `waxed-beer-expansion` | Shows the first paragraph and hides the rest behind an arrow. `data-cnt` changes how many headings and paragraphs stay visible |
| `waxed-beer-list` | Scrolls to the highlighted item, `a.fill` |

## Theme and dark mode

One color is enough. The whole palette is calculated from it:

```php
use Waxedphp\Beercss\Setter as Beer;

$beer = new Beer($waxed);

$waxed->pick('main')->inspire([
  'beer' => $beer->setTheme('#ff9800')->setMode('auto')->value(),
]);
```

`beer` is the `data-name` of the `<body>`. The mode can be `light`, `dark` or `auto`, which follows the visitor's system.

## Dialogs

Put one empty dialog in your page:

```html
<div id="dialogs">
  <dialog class="waxed-beer-dialog" data-name="dialog"></dialog>
</div>
```

Then open any template in it:

```php
use Waxedphp\Beercss\DialogSetter as Dialog;

$dialog = new Dialog($waxed);
$dialog->dialog(['name' => 'Eva'], 'profile', 0, 'right');

$waxed->pick('dialogs')->inspire(['dialog' => $dialog->value()]);
$waxed->flush();
```

The third argument is a delay in milliseconds. The last one sets the look and can combine `left`, `right`, `top`, `bottom`, `max`, `blur`, `overlay` and `modal`.

`$dialog->close()` closes it. More in [doc/Dialog.md](doc/Dialog.md).

## Validation messages

Add `waxed-beer-fieldset` to a form, and `invalidate()` shows each message under its field:

```html
<form id="signup" method="post" action="{{ajax}}">
  <div class="waxed-beer-fieldset">
    <div class="field border label">
      <input type="text" name="email">
      <label>E-mail</label>
    </div>
  </div>
  <input type="hidden" name="action" value="signup">
  <button type="submit">Sign up</button>
</form>
```

```php
$waxed->pick('signup')->invalidate(['email' => 'This address is already used.']);
$waxed->flush();
```

Messages are inserted as text, so HTML in them is never run.

## Building for production

```bash
vendor/bin/wax --development   # building works only in this mode
vendor/bin/wax --list          # what will be built
vendor/bin/wax --compile       # build everything
vendor/bin/wax --production
```

Open each page once in development mode before you build, because that's how it gets on the list. Build again after every update of this package or of `waxedphp`.

## Good to know

**Beer CSS version.** The plugin installs an exact version, so a new release can't change your application by surprise. To try another one:

```bash
BEERCSS_VERSION=latest vendor/bin/wax --install=beercss
```

**CSRF tokens.** Sliders, switches, radios, selects, tabs, pagination and rating send only the fields shown above, not `data-csrf`. If your application requires a token in every request, protect these actions another way, for example with `SameSite` cookies and a check of the `Origin` header.

**Icons in development mode** are loaded from cdn.jsdelivr.net. In production they come from your own server.

**`window.ui is not a function`** in the browser console means that the development files are missing. Run `vendor/bin/wax --install=beercss`.

## License

This plugin, Beer CSS and material-dynamic-colors are all available under the MIT license.
