# The recorded readings

This branch holds the audio that TheLampStand plays when someone taps Listen, and nothing else. It is never merged into `main`.

* `michael/` and `heart/` hold the same readings in two synthetic voices. No person was recorded.
* Each file is named after the exact words that it reads. When those words change, the reading gets a new name.
* A deploy takes the one commit that `scripts/recordings.lock.json` names on `main`. New audio here changes nothing until that file names it.

The voices are Michael and Heart from Kokoro-82M (Apache-2.0, https://huggingface.co/hexgrad/Kokoro-82M). Scripture in the readings is from the World English Bible, which is in the public domain. `scripts/list-readings.mjs` and `scripts/record-readings.py` on `main` make these files. See `NOTICE` on `main` for the terms.
