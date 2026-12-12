# G's Morning Show

G loves her [Yoto Player](https://yotoplay.com). Podcasts, music, audiobooks and more. It's great.

Yoto has a "Morning Radio" show that they update each day, and we were listening to it the other week and both agreed it was meant for younger kids. That got me thinking about what a replacement could look like.

So I fired up the claude 🤖 and wired up a little project that uses Claude + Elevenlabs + [Yoto's developer APIs](https://yoto.dev/api/) to fire up a "writing room" of agents each night to draft a ~5 min show script that gets generated to audio and uploaded to Yoto. That's attached to a Yoto card so each morning G can listen.

It pulls in details from our school calendar, family calendar and whatever context we give it the night before. Claude gives me a check-in ping where I can brain dump context about the day. If I don't, it still runs the show.

We've added countdowns to big days (winter break, christmas, etc.), it throws in a brainteaser or puzzle and sometimes a joke. Yoto players also have cool pixel screens and so the show app generates customized pixel art for each track too.

There's so many other places we can take this, and it's been super fun building something so personal. To me, it's a very clear example of the power of LLMs to create new _human_ experiences.
