# Golden Hour: a 3D portfolio for outdoor photographers

**[Try it live](https://blvckmen.github.io/golden-portfolio/)**, on a phone or a computer.

A free portfolio website that takes place in one day. Your name stands in a field at sunrise. As people scroll, they walk past your photos, printed giant and planted in the grass, while the sun crosses the sky and the light changes on everything.

![Large white letters standing in a field of flowers and grass at sunrise](images/preview.jpg)

![A giant print of two sea rocks standing in a field, with the sun setting beside it](images/preview-dusk.jpg)

- **Real light.** Give each photo a time and the site does the rest: long shadows at dawn, blue sky at noon, gold at the end, then stars.
- **Grass that glows** when the sun is behind it, and bends in the wind.
- **Shadows in the right place.** Every print and letter casts its own, and they move with the sun.
- **Drag the sun.** The arc at the bottom is the whole day, with a dot for each photo.
- **Photos stay true.** The light plays on everything except your pictures. "Full size" shows the original file.
- **One file to edit.** Your words and photos are listed in `content.js`. You don't need to know any 3D.
- **Made for thumbs.** One swipe walks to the next photo, up or sideways. Tap a photo to see it full size.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. People without 3D get the same photos on a well-made ordinary page.
- **No build step, no tracking**, and nothing loaded from other sites.

It suits wedding, travel, landscape and outdoor photography. Bram Solano, the photographer in the example, is made up. The photos are real, and their photographers are listed in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Press **Use this template** at the top of this page, or download the ZIP.
2. Put your photos in the `photos` folder. JPEGs about 1800 pixels on the long side are ideal. Upright ones work too. Eight to sixteen makes a good day.
3. Open `content.js` in any text editor. Change the name and words, and list your photos.
4. Change the marked lines at the top of `index.html`. Search engines and shared links read those. One of them is the picture people see when your link is shared: put your own address there, and your own picture in `images/preview.jpg`.
5. Delete the example photos and `PHOTOS.md`.

**If something's wrong,** a yellow box tells you what: a picture that can't be found, a misspelt word, or a name left over from the example. Only you see it, on your own computer. With Node installed, `node check.js` gives the same list.

### Or let an AI assistant do it

Open the project in any AI assistant that can edit files, and paste this. It has its own guide in `AGENTS.md`.

```
Read AGENTS.md in this project, then help me make this portfolio mine.
Ask me for what you need, a few questions at a time. Use only what I tell you: don't invent clients, numbers, quotes or awards.
When you've finished, run the checker and tell me what's still sample text.
```

### Choosing times

```js
{ file: 'photos/my-photo.jpg', time: '18:35', title: 'Its name', place: 'Where', alt: 'What it shows' },
```

The time sets the light around the photo. It doesn't have to be when you took it. The site puts photos in order by itself.

| Time | Light |
| --- | --- |
| 05:00 to 06:30 | Sunrise, long shadows |
| 07:00 to 17:30 | Daylight |
| 18:30 to 20:20 | Gold, then red |
| 20:30 to 23:00 | Dusk, stars, lamps and fireflies |

Write `alt` for people who can't see the photo. Each photo has its own link, made from its file name: `yoursite.com/#my-photo`.

### See it on your computer

Browsers don't let 3D scenes read photos from a folder, so double-clicking `index.html` shows the ordinary page version. To see the field, run this in the folder and open http://localhost:8000:

```sh
python -m http.server
```

If the page says there's a mistake in `content.js`, undo your last change. It's nearly always a missing comma or quote.

### Letters in your name

Two or three short lines are the easiest to read at sunrise. A long name fits on four lines, but on a phone you may prefer the part people know you by, such as `'Nana Akua|Mensah'`.

The standing letters cover most European alphabets that use Latin letters. If one is missing, the field shows the plain letter, and the rest of the site shows your name correctly.

### Protect your photos

Anything on a website can be copied, whatever the page does to stop it. Upload only sizes you're happy to share.

## Put it online for free

**GitHub Pages:** in your copy, open Settings, then Pages. Under "Deploy from a branch", choose `main` and save. Your address appears there after a minute or two.

**Netlify, Vercel or Cloudflare Pages:** connect your copy. There is no build command, and the folder to publish is the main one.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Everything you write. The only file you need to edit |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `AGENTS.md` | A guide for AI assistants |
| `index.html` | The page, and the text search engines read |
| `style.css` | Words and buttons |
| `day.js` | The controls, links and the page version |
| `field.js` | The field, sky, sun, prints and camera |
| `lib/` | three.js and the letter outlines |

This template asks the most of a graphics card. On slower devices it plants less grass and lowers its own quality. To test one level, add `?quality=0`, `1` or `2` to the address. To see the page version, add `?page`.

## Licence

The code is MIT. Use it for anything, paid work included, and keep the `LICENSE` file with it. You can remove the "Design by" link: set `credit: false` in `content.js`.

The example photos are CC0. It includes [three.js](https://threejs.org), under the MIT licence in `lib/three-LICENSE.txt`, and the [Syne](https://gitlab.com/bonjour-monde/fonderie/syne-typeface) and [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) typefaces, under the SIL Open Font License in `fonts/LICENSE.txt`.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
