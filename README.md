# Squigdle for CrossPoint

A new doodle on your Xteink's sleep screen every time you put it down.

<img src="cover.jpg" width="420" alt="An Xteink X4 Classic on a fridge, its sleep screen showing yesterday's top 3 Squigdle doodles: Shark Tooth Lizard, Alien kitty and gangster cat">

[Squigdle](https://squigdle.com) is a daily drawing game: everyone gets the same
three squiggles and turns them into a doodle. This plugin shows a random doodle,
yesterday's top 3, your own doodle, or your squad's.

## Install

You need CrossPoint 2.0 or later, on an X4, X4 Classic or X3.

1. Turn on **Settings > Connectivity > Plugins**.
2. In **Home > Plugins**, open Plugin Hub and install **Squigdle**. Or copy
   `squigdle.crosspoint-plugin` to the SD card as `/plugins/squigdle`.
3. Set **Settings > Display > Sleep Screen** to **Custom**.
4. Connect to Wi-Fi once, then put the reader to sleep.

No account needed.

## Options

Open the reader's web page (File Transfer) and go to **Plugins** to:

- pick your reader, if it's an X3
- show yesterday's top 3
- show your own doodle or your squad's, with a code from
  [squigdle.com/build](https://squigdle.com/build)

## Good to know

- It replaces `/sleep.bmp`. Keep a copy if you have a picture there you like.
- The picture is fetched as the reader goes to sleep, not while it's asleep.
- With no Wi-Fi in range, or under 20% battery, the last doodle stays.
- It only talks to squigdle.com. If you add a code, it's kept in the plugin's
  `config.json` on the SD card; turn it off any time at
  [squigdle.com/build](https://squigdle.com/build).

Want doodles on another screen? See [squigdle.com/displays](https://squigdle.com/displays),
or [build something](https://squigdle.com/build).

## License

MIT
